"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";
import DiagramBox, { Box } from "@/components/ui/DiagramBox";

export default function S07() {
  return (
    <SlideLayout title="KMS 내부 키 계층 구조">
      {/* CMK Structure */}
      <CodeBlock
        lang="text"
        title="CMK (Customer Managed Key) — 지갑 1개당 1개 생성"
        code={`CMK (Customer Managed Key)
├── KeyId:    "e060e909-09a8-4857-9e17-62fbc1f8ef9a"
├── ARN:      "arn:aws:kms:ap-northeast-2:061051252914:key/e060e909-..."
├── KeySpec:  ECC_SECG_P256K1   ← secp256k1 곡선 (이더리움 호환)
├── KeyUsage: SIGN_VERIFY       ← 서명/검증 전용
└── Alias:    "alias/custody/my-wallet-label"`}
      />

      {/* KeyId vs ARN */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        <Box color="gray" className="text-xs leading-relaxed">
          <div className="font-bold text-white mb-1">KeyId</div>
          KMS 내부용 짧은 UUID. 리전/계정 정보 없음.
          <div className="font-mono text-gray-500 mt-1 text-[11px]">
            e060e909-09a8-4857-9e17-62fbc1f8ef9a
          </div>
        </Box>
        <Box color="cyan" className="text-xs leading-relaxed">
          <div className="font-bold text-white mb-1">ARN (우리 코드가 사용)</div>
          AWS 전역 고유 주소. DB의{" "}
          <span className="font-mono">encrypted_key_reference</span> 컬럼에 저장.
          서명 시 이 값을 KMS에 전달.
        </Box>
      </div>

      {/* ARN breakdown */}
      <div className="mt-4">
        <CodeBlock
          lang="text"
          title="ARN 구조 분해"
          code={`arn  :  aws  :  kms  :  ap-northeast-2  :  061051252914  :  key/e060e909-...
 │       │       │           │                  │                    │
접두사  클라우드  서비스      리전            AWS 계정 ID        리소스타입/KeyId`}
        />
      </div>

      {/* Alias + Policy + HSM */}
      <div className="grid grid-cols-3 gap-4 mt-4">
        <Box color="cyan" className="text-xs leading-relaxed">
          <div className="font-bold mb-1">Alias</div>
          키 교체(rotation) 시 Alias가 가리키는 대상만 바꾸면 코드 변경 없이 새 키로 전환 가능
        </Box>
        <Box color="amber" className="text-xs leading-relaxed">
          <div className="font-bold mb-1">Key Policy</div>
          <span className="font-mono">kms:Sign</span>만 허용, 나머지 Deny.
          GetPrivateKey 같은 API는 존재하지 않음.
        </Box>
        <Box color="green" className="text-xs leading-relaxed">
          <div className="font-bold mb-1">HSM</div>
          FIPS 140-2 Level 3. 물리적 분해 시 데이터 자동 삭제.
        </Box>
      </div>
    </SlideLayout>
  );
}
