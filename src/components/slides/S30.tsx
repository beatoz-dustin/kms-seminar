"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import Table from "@/components/ui/Table";
import DiagramBox, { Box, Arrow } from "@/components/ui/DiagramBox";

export default function S30() {
  return (
    <SlideLayout section="7. 체인별 지원 & 대안" title="MPC / TSS — Ed25519 체인의 대안">
      <div className="space-y-4">
        {/* Comparison diagram */}
        <div className="grid grid-cols-2 gap-3">
          <DiagramBox className="text-xs leading-relaxed">
            <div className="text-red-400 font-bold mb-1">일반 키 관리</div>
            <div className="text-gray-300">
              개인키 전체 → 1곳에 보관 → <span className="text-red-400">단일 실패점 (Single Point of Failure)</span>
            </div>
          </DiagramBox>
          <DiagramBox className="text-xs leading-relaxed">
            <div className="text-green-400 font-bold mb-1">MPC (Multi-Party Computation)</div>
            <div className="text-gray-300">
              개인키를 수학적으로 분할 → 여러 곳에 분산 → <span className="text-green-400">전체 키 재조합 없이 서명 완성</span>
            </div>
          </DiagramBox>
        </div>

        <Box color="purple" className="text-xs leading-relaxed">
          <span className="font-bold">TSS (Threshold Signature Scheme):</span> (t, n) 구조 — n명 중 t+1명 이상 동의해야 서명 가능. 예: (2, 3) — 3명 중 2명 이상
        </Box>

        {/* MPC vs Multi-Sig */}
        <Table
          headers={["항목", "Multi-Sig", "TSS/MPC"]}
          rows={[
            ["온체인 서명 수", "N개 (노출)", "1개 (단일 서명)"],
            ["가스비", "더 비쌈", "일반 서명과 동일"],
            ["프라이버시", "서명 구조 노출", "외부 구분 불가"],
            ["체인 의존성", "체인이 지원해야 함", "곡선만 맞으면 됨"],
          ]}
          highlightCol={2}
        />

        {/* Major services */}
        <Table
          headers={["서비스", "방식", "Solana"]}
          rows={[
            ["Fireblocks", "MPC-CMP", "✅"],
            ["BitGo", "MPC+Multi-Sig", "✅"],
            ["Anchorage", "MPC+TEE", "✅"],
            ["우리", "AWS KMS (secp256k1)", "❌"],
          ]}
        />

        <Box color="amber" className="text-xs leading-relaxed">
          <span className="font-bold">단기 대안:</span> HashiCorp Vault Transit Engine (Ed25519 지원, 오픈소스).{" "}
          <span className="font-bold">장기:</span> MPC/TSS 아키텍처 전환.
        </Box>
      </div>
    </SlideLayout>
  );
}
