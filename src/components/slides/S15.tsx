"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";

export default function S15() {
  return (
    <SlideLayout title="ECDSA 서명 구조 — r, s, v">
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
        <CodeBlock
          title="서명 연산 4단계"
          lang="text"
          code={`① 랜덤 숫자 k 생성 (매번 다른 값 — KMS 내부에서 자동 생성)
② k × G 계산 → 타원곡선 위의 점 (x, y) 하나가 나옴
③ r = 그 점의 x좌표 (x좌표 하나. y는 2개지만 r은 1개)
④ s = k⁻¹ × (messageHash + r × 개인키) mod N
              ↑ 여기서 개인키가 수학적으로 섞임`}
        />

        {/* Component explanations - narrative style */}
        <div className="grid grid-cols-3 gap-3">
          <div className="border border-cyan-500/40 bg-cyan-950/30 rounded-lg px-3 py-2.5">
            <div className="text-cyan-400 font-bold text-xs mb-1">r — 랜덤 포인트의 x좌표</div>
            <p className="text-gray-300 text-xs leading-relaxed">
              서명할 때마다 랜덤 숫자 k가 새로 생성된다. k가 다르면 곡선 위의 점도 달라지고,
              따라서 r도 달라진다. 같은 데이터를 두 번 서명해도 r은 매번 다른 값이 나온다.
              이게 ECDSA의 보안을 지켜주는 핵심이다.
            </p>
          </div>
          <div className="border border-green-500/40 bg-green-950/30 rounded-lg px-3 py-2.5">
            <div className="text-green-400 font-bold text-xs mb-1">s — 개인키가 섞인 서명 증거</div>
            <p className="text-gray-300 text-xs leading-relaxed">
              s를 계산하는 공식에 개인키가 들어간다. 그래서 개인키를 모르면 이 값을 만들 수 없다.
              반대로 s가 유효하다면 &quot;개인키를 가진 사람이 서명했다&quot;는 증거가 된다.
              하지만 s에서 개인키를 역산하는 건 수학적으로 불가능하다.
            </p>
          </div>
          <div className="border border-amber-500/40 bg-amber-950/30 rounded-lg px-3 py-2.5">
            <div className="text-amber-400 font-bold text-xs mb-1">v — 공개키 복구용 힌트</div>
            <p className="text-gray-300 text-xs leading-relaxed">
              r(x좌표)에 대응하는 y좌표가 곡선 위에 2개 존재한다. v는 그 중 어느 쪽인지 알려주는 값이다.
              KMS는 v를 반환하지 않기 때문에 우리 코드에서 2개를 다 시도해보고 찾는다.
              다음 슬라이드에서 상세히 다룬다.
            </p>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
