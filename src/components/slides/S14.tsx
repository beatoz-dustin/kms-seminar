"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";

export default function S14() {
  return (
    <SlideLayout title="용어 정리" subtitle="2/2 — 키 포맷, 인코딩, 직렬화">
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          {/* CMK */}
          <div className="border border-gray-600 bg-gray-800/60 rounded-lg px-4 py-2.5">
            <div className="text-white font-bold text-sm mb-1">CMK (Customer Managed Key)</div>
            <p className="text-gray-300 text-xs leading-relaxed">
              우리가 직접 생성하고 관리하는 KMS 키. 지갑 1개당 KMS 키 1개.
              월 $1/키 비용. KeySpec: ECC_SECG_P256K1.
            </p>
          </div>

          {/* recid / v */}
          <div className="border border-gray-600 bg-gray-800/60 rounded-lg px-4 py-2.5">
            <div className="text-white font-bold text-sm mb-1">recid / v (Recovery ID)</div>
            <p className="text-gray-300 text-xs leading-relaxed">
              서명에서 공개키를 복원할 때 2개 후보 중 어느 쪽인지 지정하는 값 (0 또는 1).
              KMS는 이 값을 반환하지 않아서 우리 코드가 brute force로 직접 계산.
            </p>
          </div>
        </div>

        {/* Public key formats */}
        <div className="border border-cyan-500/40 bg-cyan-950/20 rounded-lg px-4 py-3">
          <div className="text-cyan-400 font-bold text-sm mb-2">압축 / 비압축 공개키</div>
          <div className="grid grid-cols-2 gap-3">
            <CodeBlock
              lang="text"
              code={`비압축 (65바이트):
  04 | x (32바이트) | y (32바이트)
  ↑
  "비압축이다" prefix
  x, y 좌표 전부 저장
  → 계산 없이 바로 사용 가능

압축 (33바이트):
  02 | x (32바이트)  ← y가 짝수일 때
  03 | x (32바이트)  ← y가 홀수일 때
  ↑
  02 = "y는 짝수야"
  03 = "y는 홀수야"
  → y는 y² = x³+7 로 복원 가능`}
            />
            <div className="space-y-2">
              <CodeBlock
                title="왜 KMS는 비압축으로 주는가"
                lang="text"
                code={`KMS가 따르는 DER/SPKI 표준이
비압축 형식을 기본으로 사용.
우리가 선택할 수 없고 KMS 스펙이 그럼.

KMS 응답 (DER 바이너리)
  → 비압축 공개키 (65바이트)
     ↓  04 제거
  → x + y (64바이트)
     ↓  keccak256
  → 해시 결과 (32바이트)
     ↓  뒤 20바이트
  → EVM 주소`}
              />
              <div className="border border-gray-600 bg-gray-800/60 rounded-lg px-3 py-2 text-xs text-gray-300">
                <span className="text-white font-bold">비압축 vs 압축 트레이드오프:</span> 비압축은 y가 바로 있어 계산 없이 사용 가능(빠름). 압축은 용량이 절반이지만 y를 쓸 때마다 곡선 방정식으로 계산해야 함.
              </div>
            </div>
          </div>
        </div>

        {/* JWK + KeyObject */}
        <div className="grid grid-cols-2 gap-3">
          <div className="border border-gray-600 bg-gray-800/60 rounded-lg px-4 py-2.5">
            <div className="text-white font-bold text-sm mb-1">JWK (JSON Web Key)</div>
            <p className="text-gray-300 text-xs leading-relaxed mb-1">
              키를 JSON으로 표현하는 표준. DER → JWK 변환하면 x, y 좌표를 쉽게 꺼낼 수 있음.
            </p>
            <code className="text-xs text-cyan-400 font-mono">
              {`{ kty:"EC", crv:"secp256k1", x:"base64url", y:"base64url" }`}
            </code>
          </div>
          <div className="border border-gray-600 bg-gray-800/60 rounded-lg px-4 py-2.5">
            <div className="text-white font-bold text-sm mb-1">KeyObject</div>
            <p className="text-gray-300 text-xs leading-relaxed">
              Node.js <code className="text-cyan-400">crypto</code> 모듈이 DER 바이너리를 파싱해서
              &quot;이게 공개키구나&quot; 하고 인식한 객체. 이 객체로 변환해야 JWK export 등 후속 처리 가능.
            </p>
          </div>
        </div>

        {/* Serialization formats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="border border-amber-500/40 bg-amber-950/20 rounded-lg px-4 py-2.5">
            <div className="text-amber-400 font-bold text-sm mb-1">RLP (Recursive Length Prefix)</div>
            <p className="text-gray-300 text-xs leading-relaxed">
              이더리움의 직렬화 포맷. 트랜잭션, 블록 등을 바이너리로 인코딩.
              서명 대상 해시 = keccak256(RLP(tx)). 중첩 배열 구조를 재귀적으로 인코딩.
            </p>
          </div>
          <div className="border border-amber-500/40 bg-amber-950/20 rounded-lg px-4 py-2.5">
            <div className="text-amber-400 font-bold text-sm mb-1">Protobuf (Protocol Buffers)</div>
            <p className="text-gray-300 text-xs leading-relaxed">
              BEATOZ의 직렬화 포맷 (Google 개발). 스키마 기반 바이너리 인코딩.
              최종 TX 전송 = base64(Protobuf(trxProto)). 단, 서명 대상은 RLP로 인코딩.
            </p>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
