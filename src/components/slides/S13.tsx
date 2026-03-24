"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";

export default function S13() {
  return (
    <SlideLayout title="용어 정리" subtitle="1/2 — 곡선, 알고리즘, 인코딩">
      <div className="space-y-3">
        {/* secp256k1 vs Ed25519 */}
        <div className="grid grid-cols-2 gap-3">
          <div className="border border-cyan-500/40 bg-cyan-950/30 rounded-lg px-4 py-3">
            <div className="text-cyan-400 font-bold text-sm mb-1">secp256k1</div>
            <p className="text-gray-300 text-xs leading-relaxed">
              비트코인/이더리움/BEATOZ가 채택한 타원곡선. Koblitz curve라 연산 효율이 높음.
              <span className="text-green-400 font-semibold"> AWS KMS 지원 ✅</span>
            </p>
            <CodeBlock
              lang="text"
              code={`y² = x³ + 7  (a=0, b=7)
키 크기: 256비트 (32바이트)
서명: ECDSA → r(32) + s(32) + v(1) = 65바이트`}
            />
          </div>
          <div className="border border-purple-500/40 bg-purple-950/30 rounded-lg px-4 py-3">
            <div className="text-purple-400 font-bold text-sm mb-1">Ed25519</div>
            <p className="text-gray-300 text-xs leading-relaxed">
              Edwards 곡선 기반. Solana/TON/NEAR/Cardano 채택. 서명 속도 빠르고 구현 실수 적음.
              <span className="text-red-400 font-semibold"> AWS KMS 미지원 ❌</span>
            </p>
            <CodeBlock
              lang="text"
              code={`-x² + y² = 1 + dx²y² (twisted Edwards)
키 크기: 256비트 (32바이트)
서명: EdDSA → r(32) + s(32) = 64바이트 (v 불필요)`}
            />
          </div>
        </div>

        {/* ECDSA, DER, HSM, ARN */}
        <div className="grid grid-cols-2 gap-3">
          <div className="border border-gray-600 bg-gray-800/60 rounded-lg px-4 py-2.5">
            <div className="text-white font-bold text-sm mb-1">ECDSA</div>
            <p className="text-gray-300 text-xs leading-relaxed">
              Elliptic Curve Digital Signature Algorithm.
              타원곡선 위의 점 연산으로 서명을 생성하고 검증하는 알고리즘.
              secp256k1 + ECDSA 조합이 Bitcoin/Ethereum/BEATOZ의 서명 방식.
            </p>
          </div>
          <div className="border border-gray-600 bg-gray-800/60 rounded-lg px-4 py-2.5">
            <div className="text-white font-bold text-sm mb-1">DER (Distinguished Encoding Rules)</div>
            <p className="text-gray-300 text-xs leading-relaxed">
              KMS가 서명/공개키를 반환할 때 쓰는 바이너리 인코딩 포맷.
              TLV(Tag-Length-Value) 구조. 우리 코드가 이걸 파싱해서 r, s를 추출.
            </p>
          </div>
          <div className="border border-gray-600 bg-gray-800/60 rounded-lg px-4 py-2.5">
            <div className="text-white font-bold text-sm mb-1">HSM (Hardware Security Module)</div>
            <p className="text-gray-300 text-xs leading-relaxed">
              키를 하드웨어 칩 안에서 격리 보관. KMS 내부가 HSM 기반.
              FIPS 140-2 Level 3 인증. 물리적으로 분해를 시도하면 내부 데이터가 자동 삭제됨.
            </p>
          </div>
          <div className="border border-gray-600 bg-gray-800/60 rounded-lg px-4 py-2.5">
            <div className="text-white font-bold text-sm mb-1">ARN (Amazon Resource Name)</div>
            <p className="text-gray-300 text-xs leading-relaxed">
              AWS 전역 고유 식별자. DB에 <code className="text-cyan-400">encrypted_key_reference</code>로 저장.
              서명 요청 시 &quot;이 ARN이 가리키는 개인키로 서명해줘&quot;라고 KMS에 전달하는 포인터.
            </p>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
