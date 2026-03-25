"use client";

import SlideLayout from "@/components/ui/SlideLayout";

export default function S32() {
  return (
    <SlideLayout section="6. ETH vs BEATOZ" title="실제 전송 결과 — KMS 지갑으로 BEATOZ 전송 성공">
      <div className="space-y-3">
        {/* Intro */}
        <div className="text-sm text-gray-300 leading-relaxed">
          지금까지 설명한 모든 과정 — KMS 키 생성, 공개키 → 주소 파생, prefix + SHA256 해싱,
          KMS 서명, DER 파싱, s 정규화, v 복구, recid 변환, Protobuf 인코딩, broadcast —
          이 전부가 실제로 동작해서 <span className="text-green-400 font-bold">BEATOZ 체인에 트랜잭션이 성공적으로 기록</span>된 결과다.
        </div>

        {/* Screenshot */}
        <div className="rounded-lg border border-gray-700 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/beatoz-tx-success.png"
            alt="BEATOZ Scan - KMS 지갑으로 전송 성공한 트랜잭션"
            className="w-full h-auto"
          />
        </div>

        {/* Key details */}
        <div className="grid grid-cols-4 gap-3">
          <div className="border border-cyan-500/40 bg-cyan-950/30 rounded-lg px-3 py-2 text-xs text-gray-300">
            <span className="text-cyan-400 font-bold block mb-1">From (KMS 지갑)</span>
            <code className="text-[10px] text-cyan-300 break-all">52308c9599648bf6f6fed2c6d632811645a7b0c1</code>
            <p className="mt-1 text-gray-400">KMS로 생성한 지갑 주소. 개인키는 HSM 안에만 존재.</p>
          </div>
          <div className="border border-green-500/40 bg-green-950/30 rounded-lg px-3 py-2 text-xs text-gray-300">
            <span className="text-green-400 font-bold block mb-1">Status</span>
            <span className="text-green-400 font-bold text-sm">Success ✅</span>
            <p className="mt-1 text-gray-400">체인이 서명을 검증하고 트랜잭션을 승인했다.</p>
          </div>
          <div className="border border-amber-500/40 bg-amber-950/30 rounded-lg px-3 py-2 text-xs text-gray-300">
            <span className="text-amber-400 font-bold block mb-1">Chain ID</span>
            <code className="text-amber-300">0xbea700</code>
            <p className="mt-1 text-gray-400">prefix에 포함되는 chainId. Replay Attack 방지.</p>
          </div>
          <div className="border border-gray-600 bg-gray-800/60 rounded-lg px-3 py-2 text-xs text-gray-300">
            <span className="text-white font-bold block mb-1">Value</span>
            <span className="text-white font-bold">0.30 BTZ</span>
            <p className="mt-1 text-gray-400">KMS 서명으로 전송한 실제 금액.</p>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
