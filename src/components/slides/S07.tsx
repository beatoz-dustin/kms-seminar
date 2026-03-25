"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";
import DiagramBox, { Box } from "@/components/ui/DiagramBox";

export default function S07() {
  return (
    <SlideLayout section="2. KMS 아키텍처" title="KMS 내부 키 계층 구조">
      {/* CMK explanation */}
      <Box color="gray" className="text-xs leading-relaxed mb-3">
        <span className="font-bold text-white">CMK(Customer Managed Key)</span>는 KMS에서 관리하는 키 단위입니다.
        지갑 1개당 CMK 1개를 생성하며, 이 안에 <span className="text-cyan-400 font-semibold">개인키</span>(HSM 안에만 존재)와{" "}
        <span className="text-green-400 font-semibold">공개키</span>(GetPublicKey로 조회 가능), 그리고 메타데이터(ARN, Alias, 상태 등)와
        접근 정책이 포함되어 있습니다. 우리 코드는 CMK의 ARN을 통해 서명을 요청합니다.
      </Box>

      {/* CMK Structure */}
      <CodeBlock
        lang="text"
        title="CMK 구조 — 지갑 1개당 1개 생성"
        code={`CMK (Customer Managed Key)
│
├─ [실제 키]
│   ├── 개인키      ← HSM 안에만 존재 (절대 외부 반출 불가)
│   └── 공개키      ← GetPublicKey API로 조회 가능
│
└─ [메타데이터]
    ├── KeyId:    "e060e909-...-62fbc1f8ef9a"
    ├── ARN:      "arn:aws:kms:ap-northeast-2:...:key/e060e909-..."
    ├── KeySpec:  ECC_SECG_P256K1   ← secp256k1 곡선
    ├── KeyUsage: SIGN_VERIFY       ← 서명/검증 전용
    └── Alias:    "alias/custody/my-wallet-label"`}
      />

      {/* KeyId vs ARN */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        <Box color="gray" className="text-xs leading-relaxed">
          <div className="font-bold text-white mb-1">KeyId — 사원번호</div>
          KMS 내부에서만 통하는 짧은 UUID. 리전/계정 정보가 없어서 KMS 밖에서는 이것만으로 키를 특정할 수 없습니다.
          <div className="font-mono text-gray-500 mt-1 text-[11px]">
            e060e909-09a8-4857-9e17-62fbc1f8ef9a
          </div>
        </Box>
        <Box color="cyan" className="text-xs leading-relaxed">
          <div className="font-bold text-white mb-1">ARN — 풀 주소 (우리 코드가 사용)</div>
          AWS 전체에서 &quot;어떤 리전, 어떤 계정, 어떤 키&quot;인지 식별하는 포인터.
          DB의 <span className="font-mono">encrypted_key_reference</span> 컬럼에 저장하고, 서명 시 이 값을 KMS에 전달합니다.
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
