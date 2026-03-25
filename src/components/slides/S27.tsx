"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import Table from "@/components/ui/Table";
import CodeBlock from "@/components/ui/CodeBlock";

export default function S27() {
  return (
    <SlideLayout section="6. ETH vs BEATOZ" title="Ethereum vs BEATOZ 비교">
      <div className="space-y-3">
        {/* Main comparison table */}
        <Table
          headers={["항목", "Ethereum", "BEATOZ"]}
          highlightCol={0}
          rows={[
            ["직렬화 포맷", "RLP", "Protobuf"],
            ["해시 알고리즘", "keccak256", "SHA256"],
            [
              "서명 전처리",
              "EIP-155: RLP([..., chainId, 0, 0])",
              'prefix: "\\x19BEATOZ({chainId})..."',
            ],
            [
              "v값 의미",
              "chainId × 2 + 35 + recid",
              "recid 그대로 (0 또는 1)",
            ],
            ["서명 포맷", "r+s+v → RLP 필드에 각각 저장", "r+s+recid → proto.sig에 65바이트 연결"],
            [
              "RPC 방식",
              "eth_sendRawTransaction(hex)",
              "broadcast_tx_commit(base64)",
            ],
            ["RPC 프로토콜", "Ethereum JSON-RPC", "Tendermint RPC"],
          ]}
        />

        {/* Side by side signing flows */}
        <div className="grid grid-cols-2 gap-3">
          <CodeBlock
            title="Ethereum 서명 조립"
            lang="text"
            code={`1. messageHash = keccak256(
     RLP([nonce, gasPrice, gasLimit,
          to, value, data, chainId, 0, 0])
   )
2. KMS.sign(messageHash) → DER → r, s
3. v = chainId × 2 + 35 + recid
4. 최종 TX = RLP([...tx, v, r, s])
5. hex 인코딩 → eth_sendRawTransaction`}
          />
          <CodeBlock
            title="BEATOZ 서명 조립"
            lang="text"
            code={`1. messageHash = SHA256(
     "\\x19BEATOZ(chainId) Signed Message:\\n"
     + len + RLP(trxProto)
   )
2. KMS.sign(messageHash) → DER → r, s
3. recid = v - 27  (0 또는 1)
4. trxProto.sig = r + s + recid (65B)
5. base64 인코딩 → broadcast_tx_commit`}
          />
        </div>

        {/* Common ground + key difference */}
        <div className="grid grid-cols-2 gap-3">
          <div className="border border-green-500/60 bg-green-950/40 rounded-lg px-4 py-2.5 text-sm text-green-300">
            <span className="font-bold">공통점</span>
            <ul className="text-xs mt-1 space-y-0.5 list-disc list-inside text-gray-300">
              <li>secp256k1 + ECDSA (동일한 곡선, 동일한 알고리즘)</li>
              <li>KMS에서 DER로 받아서 r, s 파싱하는 과정 동일</li>
              <li>v 복구 알고리즘(recoverV) 동일 — brute force 27/28</li>
              <li>s 정규화 로직 동일 — high-s → low-s</li>
            </ul>
          </div>
          <div className="border border-amber-500/60 bg-amber-950/40 rounded-lg px-4 py-2.5 text-sm text-amber-300">
            <span className="font-bold">핵심 차이: Replay Attack 방지 방식</span>
            <ul className="text-xs mt-1 space-y-0.5 list-disc list-inside text-gray-300">
              <li>Ethereum: chainId를 서명 대상 RLP에 임시값으로 삽입 (EIP-155)</li>
              <li>BEATOZ: chainId를 prefix 문자열에 포함 → 해시 대상에 자연스럽게 반영</li>
              <li>목적은 동일: &quot;이 서명은 이 체인 전용&quot;임을 보장</li>
            </ul>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
