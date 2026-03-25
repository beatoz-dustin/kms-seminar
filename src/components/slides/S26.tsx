"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";
import { Box } from "@/components/ui/DiagramBox";

export default function S26() {
  return (
    <SlideLayout section="5. KMS 서명 과정" title="KMS 서명 → 체인 제출 — 전체 흐름 코드">
      <div className="space-y-3">
        <CodeBlock
          title="signWithKms() — 서명 요청부터 최종 조립까지"
          lang="typescript"
          code={`// 1. KMS 서명 요청 (DIGEST: 이미 해시된 32바이트 전달)
const { Signature } = await kms.send(new SignCommand({
  KeyId: keyReference,                        // ARN
  Message: messageHash,                       // 32바이트 Buffer
  MessageType: MessageType.DIGEST,            // 추가 해싱 없음
  SigningAlgorithm: SigningAlgorithmSpec.ECDSA_SHA_256,
}));

// 2. DER 파싱 → r, s 추출
//    KMS 응답은 DER 바이너리 (0x30 0x... 0x02 r 0x02 s)
const { r, s } = this.parseDerSignature(Buffer.from(Signature!));

// 3. s 정규화 — KMS는 ~50% 확률로 high-s 반환
//    secp256k1 곡선의 차수 N. s > N/2 이면 체인이 거부함
const N = BigInt(
  '0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141'
);
const normalizedS = s > N / 2n ? N - s : s;

// 4. v 복원 — 공개키 → 주소 비교로 brute-force
//    ECDSA에서 r 하나에 가능한 공개키가 2개 → 27, 28 둘 다 시도
const pubKey = await this.getPublicKey(keyReference);
const expectedAddr = ethers.computeAddress(pubKey);

for (const v of [27, 28]) {
  const rHex = '0x' + r.toString(16).padStart(64, '0');
  const sHex = '0x' + normalizedS.toString(16).padStart(64, '0');
  const recovered = ethers.recoverAddress(msgHashHex,
    { r: rHex, s: sHex, v });
  if (recovered.toLowerCase() === expectedAddr.toLowerCase()) {
    // 5. 최종 서명 조립: r(32B) + s(32B) + v(1B) = 65바이트
    return \`0x\${r.toString(16).padStart(64,'0')}\${
      normalizedS.toString(16).padStart(64,'0')}\${v.toString(16)}\`;
  }
}
throw new Error('V recovery failed');`}
        />

        <Box color="green" className="text-xs leading-relaxed">
          <span className="font-bold">한 눈에 보는 파이프라인:</span>{" "}
          <span className="font-mono">KMS Sign → DER 파싱(r,s) → s 정규화 → v brute-force → 0x&#123;r&#125;&#123;s&#125;&#123;v&#125; 65바이트 조립</span>
        </Box>
        <Box color="red" className="text-xs leading-relaxed">
          <span className="font-bold">지갑 생성 DER vs 서명 DER:</span>{" "}
          지갑 생성 때 KMS는 공개키 DER(SPKI)을 주고 → KeyObject → JWK로 x, y를 추출했다.
          서명 때는 서명값 DER(ECDSA)이라 r, s 정수만 들어 있어서 직접 파싱으로 끝. 같은 DER 포맷이지만 내용물이 다르다.
        </Box>
      </div>
    </SlideLayout>
  );
}
