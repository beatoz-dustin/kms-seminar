"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";

export default function S15() {
  return (
    <SlideLayout section="5. KMS 서명 과정" title="ECDSA 서명 구조 — r, s, v">
      <div className="space-y-3">
        {/* Intro text */}
        <div className="text-sm text-gray-300 leading-relaxed">
          ECDSA 서명은 총 <span className="text-cyan-400 font-bold">65바이트</span>로 구성된다.
          이 65바이트 안에 &quot;이 트랜잭션은 내가 보낸 게 맞다&quot;는 수학적 증거가 담겨 있다.
          체인은 이 값만으로 개인키 없이도 서명자를 검증할 수 있다.
        </div>

        {/* 65-byte signature visual */}
        <div className="rounded-lg border border-gray-700 overflow-hidden font-mono text-xs">
          <div className="flex">
            <div className="flex-1 bg-cyan-950/50 border-r border-gray-700 px-4 py-3 text-center">
              <div className="text-cyan-400 font-bold text-sm mb-1">r (32바이트)</div>
              <div className="text-gray-400">랜덤 포인트의</div>
              <div className="text-gray-400">x좌표</div>
            </div>
            <div className="flex-1 bg-green-950/50 border-r border-gray-700 px-4 py-3 text-center">
              <div className="text-green-400 font-bold text-sm mb-1">s (32바이트)</div>
              <div className="text-gray-400">개인키가 섞인</div>
              <div className="text-gray-400">서명 증거</div>
            </div>
            <div className="w-28 bg-amber-950/50 px-4 py-3 text-center">
              <div className="text-amber-400 font-bold text-sm mb-1">v (1바이트)</div>
              <div className="text-gray-400">recid</div>
              <div className="text-gray-400">(공개키 복구)</div>
            </div>
          </div>
          <div className="bg-gray-900/80 px-4 py-2 text-gray-400 text-center">
            최종 Hex: <span className="text-white">0x</span>
            <span className="text-cyan-400">{"{r 64자리}"}</span>
            <span className="text-green-400">{"{s 64자리}"}</span>
            <span className="text-amber-400">{"{v 2자리}"}</span>
            <span className="text-gray-500 ml-4">예: 0xabc123...def456...1b</span>
          </div>
        </div>

        {/* Signing operation 4 steps */}
        <div className="grid grid-cols-2 gap-3">
          <CodeBlock
            title="준비물"
            lang="text"
            code={`messageHash  = 트랜잭션 해시 (32바이트)
개인키 k     = 그냥 정수 (HSM 안에 있음)
G            = secp256k1 기준점 (고정값)
곡선위수 N   = 하드코딩된 큰 정수 (고정값)`}
          />
          <CodeBlock
            title="서명 연산 4단계"
            lang="text"
            code={`① m = 랜덤 정수 (매 서명마다 새로 뽑음)
② R = m × G  (G를 m번 점 덧셈 → 곡선 위의 점)
③ r = R.x    (R의 x좌표. 이게 r의 전부)
④ s = m⁻¹ × (messageHash + r × k)  mod N
         ↑ 개인키 k가 여기서 섞임`}
          />
        </div>

        {/* Why nonce m is needed */}
        <div className="grid grid-cols-2 gap-3">
          <div className="border border-red-500/40 bg-red-950/30 rounded-lg px-3 py-2.5">
            <div className="text-red-400 font-bold text-xs mb-1">만약 임시값 m이 없다면?</div>
            <p className="text-gray-300 text-xs leading-relaxed font-mono">
              s = (messageHash + r × k)<br />
              r, s, messageHash 다 공개값이니까:<br />
              <span className="text-red-400">k = (s - messageHash) / r ← 개인키 노출!</span>
            </p>
          </div>
          <div className="border border-green-500/40 bg-green-950/30 rounded-lg px-3 py-2.5">
            <div className="text-green-400 font-bold text-xs mb-1">m이 들어가면?</div>
            <p className="text-gray-300 text-xs leading-relaxed font-mono">
              s = m⁻¹ × (messageHash + r × k)<br />
              m을 모르면 k를 역산하는 게 <span className="text-green-400">불가능</span>.<br />
              <span className="text-gray-400">m은 서명할 때만 쓰고 버리는 일회용 값.</span>
            </p>
          </div>
        </div>

        {/* Component summary */}
        <div className="grid grid-cols-3 gap-3">
          <div className="border border-cyan-500/40 bg-cyan-950/30 rounded-lg px-3 py-2.5">
            <div className="text-cyan-400 font-bold text-xs mb-1">r — 임시값 m으로만 생성</div>
            <p className="text-gray-300 text-xs leading-relaxed">
              개인키를 사용하지 않습니다. 같은 TX를 두 번 서명해도 m이 매번 달라지므로 r도 매번 다릅니다. 둘 다 유효한 서명입니다.
            </p>
          </div>
          <div className="border border-green-500/40 bg-green-950/30 rounded-lg px-3 py-2.5">
            <div className="text-green-400 font-bold text-xs mb-1">s — messageHash + 개인키 + m 전부 혼합</div>
            <p className="text-gray-300 text-xs leading-relaxed">
              개인키 없이는 만들 수 없지만, s에서 개인키를 역산하는 것은 수학적으로 불가능합니다.
            </p>
          </div>
          <div className="border border-amber-500/40 bg-amber-950/30 rounded-lg px-3 py-2.5">
            <div className="text-amber-400 font-bold text-xs mb-1">v — y좌표 선택 인덱스</div>
            <p className="text-gray-300 text-xs leading-relaxed">
              r(x좌표)에 대응하는 y가 2개 존재합니다. v는 둘 중 어느 쪽인지 가리키는 값이며, KMS는 v를 반환하지 않으므로 brute-force로 찾습니다.
            </p>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
