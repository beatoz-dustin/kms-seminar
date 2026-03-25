"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import DiagramBox, { Box } from "@/components/ui/DiagramBox";

export default function S24() {
  return (
    <SlideLayout section="5. KMS 서명 과정" title="ETH 서명 플로우 — Custody 내부 처리">
      <div className="space-y-4">
        <DiagramBox className="text-[11px] leading-relaxed whitespace-pre">
{`Client: POST /api/v1/signing-requests
{ walletId, rawTransaction: { messageHash, chainId }, ... }
    ▼
SigningService.createRequest()
    │
    ├─ 1. walletReader.findById()  → 지갑 검증 (ACTIVE, MANAGED, keyReference 존재)
    ├─ 2. SigningRequest.create()  → 상태: PENDING
    ├─ 3. signingRepository.save() → DB 저장
    ├─ 4. HTTP 202 응답 반환 ←── 여기까지 동기 처리
    │
    └─ 5. setImmediate(() => processSign())  ← 비동기
              │
              ├─ startSigning()  → PENDING → SIGNING
              ├─ KMS.sign(keyRef, messageHash)  ← DIGEST 모드
              │     ├─ DER 파싱 → r, s
              │     ├─ s 정규화 (high-s → low-s)
              │     └─ v 복원 (recoverV)
              ├─ complete(signature)  → SIGNING → SIGNED
              └─ DB 업데이트

Client: GET /api/v1/signing-requests/:id (폴링)
→ 상태: PENDING | SIGNING | SIGNED | FAILED`}
        </DiagramBox>

        <Box color="amber" className="text-xs leading-relaxed">
          <div className="font-bold mb-1">EIP-155 서명 전 임시값</div>
          <pre className="font-mono text-[11px] whitespace-pre leading-relaxed">
{`Ethereum 서명 대상:
  RLP([nonce, gasPrice, gasLimit, to, value, data, chainId, 0, 0])
                                                    ↑        ↑  ↑
                                               v 자리에    r=0  s=0
                                               chainId 넣음
→ keccak256() → messageHash

서명 후: 임시값(chainId, 0, 0)을 실제 v, r, s로 교체`}
          </pre>
        </Box>

        <div className="grid grid-cols-2 gap-3">
          <Box color="cyan" className="text-xs leading-relaxed">
            <span className="font-bold">messageHash</span> — 서명 대상. chainId 포함 RLP의 keccak256. KMS에 전달하는 값
          </Box>
          <Box color="purple" className="text-xs leading-relaxed">
            <span className="font-bold">txHash</span> — TX 식별자. v/r/s 포함 최종 RLP의 keccak256. 체인에서 TX를 찾는 값
          </Box>
        </div>
      </div>
    </SlideLayout>
  );
}
