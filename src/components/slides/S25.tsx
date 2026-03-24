"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";
import { Box } from "@/components/ui/DiagramBox";

export default function S25() {
  return (
    <SlideLayout title="서명 — 핵심 코드">
      <div className="space-y-4">
        <CodeBlock
          title="KmsKeySignerAdapter.sign()"
          lang="typescript"
          code={`// 1. KMS 서명 요청 (DIGEST: 이미 해시된 32바이트 전달)
const { Signature } = await kms.send(new SignCommand({
  KeyId: keyReference,                        // ARN
  Message: messageHash,                       // 32바이트 Buffer
  MessageType: MessageType.DIGEST,            // 추가 해싱 없음
  SigningAlgorithm: SigningAlgorithmSpec.ECDSA_SHA_256,
}));

// 2. DER 파싱 → r, s 추출
const { r, s } = this.parseDerSignature(Buffer.from(Signature!));

// 3. s 정규화 — KMS는 ~50% 확률로 high-s 반환
const N = BigInt(
  '0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141'
);
const normalizedS = s > N / 2n ? N - s : s;

// 4. v 복원 — 공개키 조회 후 주소 비교
const pubKey = await this.getPublicKey(keyReference);
const expectedAddr = ethers.computeAddress(pubKey);

for (const v of [27, 28]) {
  const rHex = '0x' + r.toString(16).padStart(64, '0');
  const sHex = '0x' + normalizedS.toString(16).padStart(64, '0');
  const recovered = ethers.recoverAddress(msgHashHex, { r: rHex, s: sHex, v });
  if (recovered.toLowerCase() === expectedAddr.toLowerCase()) {
    return \`0x\${r.toString(16).padStart(64,'0')}\${normalizedS.toString(16).padStart(64,'0')}\${v.toString(16)}\`;
  }
}
throw new Error('V recovery failed');`}
        />

        <div className="grid grid-cols-2 gap-2">
          <Box color="cyan" className="text-xs leading-relaxed">
            <span className="font-bold">1. DIGEST 모드:</span> 체인마다 해시가 다름 (keccak256 vs SHA256). KMS가 추가 해싱하지 않도록 DIGEST 지정
          </Box>
          <Box color="amber" className="text-xs leading-relaxed">
            <span className="font-bold">2. s 정규화:</span> ethers v6는 non-canonical(high-s) 거부. KMS는 raw 반환하므로 직접 정규화
          </Box>
          <Box color="gray" className="text-xs leading-relaxed">
            <span className="font-bold">3. getPublicKey:</span> GetPublicKeyCommand로 공개키를 조회해 기대 주소를 계산
          </Box>
          <Box color="green" className="text-xs leading-relaxed">
            <span className="font-bold">4. v brute force:</span> 27, 28 두 가지 시도 → recoverAddress 결과가 기대 주소와 일치하는 값 채택
          </Box>
        </div>
      </div>
    </SlideLayout>
  );
}
