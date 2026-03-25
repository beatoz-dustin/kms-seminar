"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";
import { Box } from "@/components/ui/DiagramBox";

export default function S23() {
  return (
    <SlideLayout section="4. 지갑 생성" title="지갑 생성 — 핵심 코드">
      <div className="space-y-4">
        <CodeBlock
          title="KmsKeyGeneratorAdapter.generateKey()"
          lang="typescript"
          code={`// 1. KMS에서 공개키 조회 (개인키는 반환 API 자체가 없음)
const { PublicKey } = await kms.send(
  new GetPublicKeyCommand({ KeyId: arn })
);

// 2. DER → KeyObject (Node.js가 "이게 공개키구나" 인식)
const keyObj = crypto.createPublicKey({
  key: Buffer.from(PublicKey!),
  format: "der",    // KMS 응답이 DER 바이너리
  type: "spki",     // Subject Public Key Info
});

// 3. KeyObject → JWK (x, y 좌표를 꺼내는 가장 간단한 방법)
const { x, y } = keyObj.export({ format: "jwk" });

// 4. 비압축 공개키 조립 (65바이트)
//    04 = "비압축이다" 표시 prefix (관례값, 데이터 아님)
const pubKey = "0x04" + base64urlToHex(x!) + base64urlToHex(y!);

// 5. EVM 주소 파생
//    내부: 04 제거 → keccak256(x+y 64바이트) → 마지막 20바이트
const address = ethers.computeAddress(pubKey);
// → "0x52308c9599648BF6f6fED2c6d632811645A7B0c1"`}
        />

        <div className="space-y-2">
          <Box color="cyan" className="text-xs leading-relaxed">
            <span className="font-bold">1. GetPublicKeyCommand:</span> 공개키(DER 바이너리)만 반환. 개인키 반환 API 자체가 없음
          </Box>
          <Box color="gray" className="text-xs leading-relaxed">
            <span className="font-bold">2. createPublicKey:</span> DER은 날 것의 바이트 덩어리 → Node.js가 파싱해서 &quot;공개키 객체&quot;로 인식
          </Box>
          <Box color="gray" className="text-xs leading-relaxed">
            <span className="font-bold">3. JWK export:</span> x, y를 꺼내는 가장 간단한 방법. JWK는 base64url로 좌표를 JSON 표현
          </Box>
          <Box color="amber" className="text-xs leading-relaxed">
            <span className="font-bold">4. 04 prefix:</span> 비압축 공개키 관례값. ethers.computeAddress가 내부에서 04를 떼고 처리
          </Box>
          <Box color="green" className="text-xs leading-relaxed">
            <span className="font-bold">5. computeAddress:</span> keccak256(x+y) → 마지막 20바이트 → 체크섬 주소
          </Box>
          <Box color="red" className="text-xs leading-relaxed">
            <span className="font-bold">왜 DER → KeyObject → JWK?</span>{" "}
            KMS가 주는 DER(SPKI)은 공개키 구조체라서 x, y 좌표를 꺼내려면 파싱이 필요.
            Node.js의 <span className="font-mono">createPublicKey</span> → <span className="font-mono">export(jwk)</span>가 가장 간단한 경로.
            서명 때는 DER 안에 r, s 정수만 있어서 직접 파싱하면 됨 — 같은 DER이지만 내용물이 다르다.
          </Box>
        </div>
      </div>
    </SlideLayout>
  );
}
