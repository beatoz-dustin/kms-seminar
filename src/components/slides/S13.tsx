"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";

export default function S13() {
  return (
    <SlideLayout section="3. 핵심 용어" title="핵심 용어 정리">
      <div className="space-y-3">
        {/* secp256k1 vs Ed25519 */}
        <div className="grid grid-cols-2 gap-3">
          <div className="border border-cyan-500/40 bg-cyan-950/30 rounded-lg px-4 py-2.5">
            <div className="text-cyan-400 font-bold text-sm mb-1">secp256k1</div>
            <p className="text-gray-300 text-xs leading-relaxed">
              Bitcoin/Ethereum/BEATOZ가 채택한 타원곡선.{" "}
              <span className="text-green-400 font-semibold">AWS KMS 지원 ✅</span>
            </p>
            <code className="text-[11px] text-gray-400 font-mono">y² = x³ + 7 | 키: 256비트 | 서명: 65바이트</code>
          </div>
          <div className="border border-purple-500/40 bg-purple-950/30 rounded-lg px-4 py-2.5">
            <div className="text-purple-400 font-bold text-sm mb-1">Ed25519</div>
            <p className="text-gray-300 text-xs leading-relaxed">
              Solana/TON/NEAR/Cardano 채택. 서명 속도 빠르고 구현 실수 적음.{" "}
              <span className="text-red-400 font-semibold">AWS KMS 미지원 ❌</span>
            </p>
          </div>
        </div>

        {/* Core terms - 6 grid */}
        <div className="grid grid-cols-3 gap-2">
          <div className="border border-gray-600 bg-gray-800/60 rounded-lg px-3 py-2">
            <div className="text-white font-bold text-xs mb-1">ECDSA</div>
            <p className="text-gray-300 text-[11px] leading-relaxed">
              타원곡선 디지털 서명 알고리즘. secp256k1 곡선 위에서 서명을 생성하고 검증합니다.
            </p>
          </div>
          <div className="border border-gray-600 bg-gray-800/60 rounded-lg px-3 py-2">
            <div className="text-white font-bold text-xs mb-1">DER</div>
            <p className="text-gray-300 text-[11px] leading-relaxed">
              KMS가 서명/공개키를 반환할 때 쓰는 바이너리 포맷. TLV(Tag-Length-Value) 구조입니다.
            </p>
          </div>
          <div className="border border-gray-600 bg-gray-800/60 rounded-lg px-3 py-2">
            <div className="text-white font-bold text-xs mb-1">HSM</div>
            <p className="text-gray-300 text-[11px] leading-relaxed">
              Hardware Security Module. KMS 내부의 하드웨어 칩. FIPS 140-2 Level 3 인증.
            </p>
          </div>
          <div className="border border-gray-600 bg-gray-800/60 rounded-lg px-3 py-2">
            <div className="text-white font-bold text-xs mb-1">ARN</div>
            <p className="text-gray-300 text-[11px] leading-relaxed">
              AWS 전역 고유 식별자. DB에 저장하고 서명 요청 시 KMS에 전달하는 키 포인터입니다.
            </p>
          </div>
          <div className="border border-gray-600 bg-gray-800/60 rounded-lg px-3 py-2">
            <div className="text-white font-bold text-xs mb-1">CMK</div>
            <p className="text-gray-300 text-[11px] leading-relaxed">
              Customer Managed Key. 지갑 1개당 KMS 키 1개. 월 $1/키 비용입니다.
            </p>
          </div>
          <div className="border border-gray-600 bg-gray-800/60 rounded-lg px-3 py-2">
            <div className="text-white font-bold text-xs mb-1">recid / v</div>
            <p className="text-gray-300 text-[11px] leading-relaxed">
              서명에서 공개키 복원 시 2개 후보 중 어느 쪽인지 지정하는 값 (0 또는 1).
            </p>
          </div>
        </div>

        {/* What's explained where */}
        <div className="border border-gray-600 bg-gray-800/60 rounded-lg px-4 py-2.5 text-xs text-gray-400 leading-relaxed">
          <span className="text-white font-bold">이후 슬라이드에서 등장하는 용어:</span>{" "}
          JWK, KeyObject → 지갑 생성 코드 |{" "}
          N, s 정규화 → ECDSA 서명 이론 |{" "}
          RLP, Protobuf → ETH vs BEATOZ 비교 |{" "}
          비압축/압축 공개키 → 지갑 생성 플로우
        </div>
      </div>
    </SlideLayout>
  );
}
