"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";
import { Box } from "@/components/ui/DiagramBox";

export default function S12() {
  return (
    <SlideLayout section="2. KMS 아키텍처" title="KMS API 요청 / 응답">
      <div className="space-y-4">
        <CodeBlock
          title="1. CreateKeyCommand — 키 생성"
          code={`new CreateKeyCommand({
  Description: \`Beatoz Custody Key: \${label}\`,
  KeySpec: KeySpec.ECC_SECG_P256K1,      // secp256k1 곡선
  KeyUsage: KeyUsageType.SIGN_VERIFY,     // 서명/검증 전용
  Tags: [
    { TagKey: 'Service', TagValue: 'beatoz-custody' },
    { TagKey: 'Label',   TagValue: label },
  ],
})
// 응답: { KeyId, Arn, KeySpec, KeyUsage, ... }`}
        />

        <CodeBlock
          title="2. GetPublicKeyCommand — 공개키 조회"
          code={`new GetPublicKeyCommand({ KeyId: arn })
// 응답: { PublicKey: Uint8Array (DER 바이너리) }`}
        />

        <CodeBlock
          title="3. SignCommand — 서명"
          code={`new SignCommand({
  KeyId: keyReference,             // ARN
  Message: messageHash,            // 32바이트 Buffer
  MessageType: MessageType.DIGEST, // 이미 해시된 값
  SigningAlgorithm: SigningAlgorithmSpec.ECDSA_SHA_256,
})
// 응답: { Signature: Uint8Array (DER 바이너리) }`}
        />

        <Box color="red" className="text-xs leading-relaxed">
          <span className="font-bold">개인키를 반환하는 API는 존재하지 않는다.</span>{" "}
          공개키는 꺼낼 수 있지만, 개인키는 어떤 API를 써도 외부로 노출되지 않는다.
        </Box>

        <Box color="amber" className="text-xs leading-relaxed">
          <span className="font-bold">DIGEST 모드:</span> 체인마다 해시 방법이 다름
          (EVM: keccak256, BEATOZ: SHA256). 이미 해시된 값을 전달하므로 KMS가 추가
          해싱하지 않음.
        </Box>
      </div>
    </SlideLayout>
  );
}
