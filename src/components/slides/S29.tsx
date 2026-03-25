"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import Table from "@/components/ui/Table";
import CodeBlock from "@/components/ui/CodeBlock";

export default function S29() {
  return (
    <SlideLayout section="7. 체인별 지원 & 대안" title="체인별 KMS 지원 여부">
      <div className="space-y-3">
        {/* secp256k1 supported */}
        <div className="text-sm text-green-400 font-bold">secp256k1 체인 — AWS KMS 지원 ✅</div>
        <Table
          headers={["체인", "서명 곡선", "현재 아키텍처 지원", "비고"]}
          rows={[
            ["Ethereum / EVM 계열", "secp256k1", "✅ 그대로 사용", "Polygon, BSC, Arbitrum 등 전부 동일"],
            ["BEATOZ", "secp256k1", "✅ 그대로 사용", "Tendermint 기반. prefix + SHA256만 다름"],
            ["Bitcoin", "secp256k1", "✅ Adapter 추가", "주소 파생(Base58Check)만 다름"],
            ["Cosmos / ATOM", "secp256k1", "✅ Adapter 추가", "주소 포맷: Bech32"],
            ["Tron", "secp256k1", "✅ Adapter 추가", "주소 파생: Base58(keccak256)"],
            ["XRP", "secp256k1 / Ed25519", "⚠️ secp256k1 모드만", "XRP는 두 곡선 모두 지원"],
          ]}
          highlightCol={2}
        />

        {/* Ed25519 not supported */}
        <div className="text-sm text-red-400 font-bold">Ed25519 체인 — AWS KMS 미지원 ❌</div>
        <Table
          headers={["체인", "서명 곡선", "AWS KMS", "대안"]}
          rows={[
            ["Solana", "Ed25519", "❌", "Vault / MPC"],
            ["TON", "Ed25519", "❌", "Vault / MPC"],
            ["NEAR", "Ed25519", "❌", "Vault / MPC"],
            ["Cardano", "Ed25519", "❌", "Vault / MPC"],
            ["Polkadot", "sr25519 / Ed25519", "❌", "sr25519는 범용 미지원"],
          ]}
          highlightCol={2}
        />

        {/* Why and alternatives */}
        <div className="grid grid-cols-2 gap-3">
          <CodeBlock
            title="AWS KMS가 지원하는 곡선"
            lang="text"
            code={`ECC:
  ECC_SECG_P256K1  ← secp256k1 (우리가 사용)
  ECC_NIST_P256    ← P-256
  ECC_NIST_P384    ← P-384
  ECC_NIST_P521    ← P-521

Ed25519: 지원하지 않음
sr25519: 지원하지 않음`}
          />
          <div className="space-y-2">
            <div className="border border-cyan-500/60 bg-cyan-950/40 rounded-lg px-4 py-2 text-xs text-cyan-300">
              <span className="font-bold">secp256k1 체인 확장:</span> 현재 아키텍처에서 Adapter만 추가하면 됨.
              DER 파싱, s 정규화, v 복구 로직은 동일. 체인별 차이는 주소 파생과 직렬화 포맷뿐.
            </div>
            <div className="border border-amber-500/60 bg-amber-950/40 rounded-lg px-4 py-2 text-xs text-amber-300">
              <span className="font-bold">Ed25519 체인:</span> 별도 키 관리 솔루션 필요.
              단기: HashiCorp Vault Transit Engine (Ed25519 지원, 오픈소스).
              장기: MPC/TSS 아키텍처 전환 (곡선 무관).
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
