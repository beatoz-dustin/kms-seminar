"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";

export default function S37() {
  return (
    <SlideLayout
      section="5. KMS 서명 과정"
      title="왜 r, s, v가 전부 있어야 공개키를 복원할 수 있는가"
    >
      <div className="space-y-3">
        {/* Core formula */}
        <div className="border border-cyan-500/40 bg-cyan-950/20 rounded-lg px-5 py-3">
          <div className="text-cyan-400 font-bold text-sm mb-2">
            공개키 복원 공식
          </div>
          <div className="font-mono text-base text-white text-center py-1">
            Q = r<sup>-1</sup> × (s ·{" "}
            <span className="text-amber-400 font-bold">R</span> - e · G)
          </div>
          <div className="text-center text-xs text-gray-400 mt-1">
            Q = 공개키, e = 메시지 해시, G = 생성자 점 (고정값)
          </div>
        </div>

        {/* R needs to be a full point */}
        <div className="border border-amber-500/40 bg-amber-950/20 rounded-lg px-5 py-3">
          <div className="text-amber-400 font-bold text-sm mb-2">
            R은 &quot;점(Point)&quot;이다 — (x, y) 둘 다 필요
          </div>
          <div className="text-sm text-gray-300 leading-relaxed">
            공식에서 <code className="text-amber-400">s · R</code>은{" "}
            <span className="text-white font-semibold">
              타원곡선 위의 점 R을 s번 점 덧셈
            </span>
            하는 연산이다. 점 덧셈은 (x, y) 좌표가 모두 있어야 계산이 가능하다.
            x좌표만으로는 점 덧셈 자체가 성립하지 않는다.
          </div>
        </div>

        {/* 3 columns: what each provides */}
        <div className="grid grid-cols-3 gap-3">
          <div className="border border-cyan-500/40 bg-cyan-950/30 rounded-lg px-4 py-3">
            <div className="text-cyan-400 font-bold text-sm mb-2">
              r → R의 x좌표
            </div>
            <CodeBlock
              lang="text"
              code={`r = R.x

x좌표만으로는 R이 불완전.
곡선 위에 같은 x를 가진
점이 2개 존재하기 때문.

  · (r, y1) ← 짝수
  · (r, y2) ← 홀수

어느 점인지 모름 → ❌`}
            />
          </div>
          <div className="border border-amber-500/40 bg-amber-950/30 rounded-lg px-4 py-3">
            <div className="text-amber-400 font-bold text-sm mb-2">
              v → R의 y좌표 특정
            </div>
            <CodeBlock
              lang="text"
              code={`v = 0 → y가 짝수인 점
v = 1 → y가 홀수인 점

r + v = R 확정!
  (x좌표 + y선택)
  → 완전한 점 (x, y)

이제 s·R 연산 가능 → ✅`}
            />
          </div>
          <div className="border border-green-500/40 bg-green-950/30 rounded-lg px-4 py-3">
            <div className="text-green-400 font-bold text-sm mb-2">
              s → 서명 증거값
            </div>
            <CodeBlock
              lang="text"
              code={`s = m⁻¹(hash + r·k)

R을 알아도 s가 없으면
공식 자체가 미완성.

s는 개인키(k)가 섞인
유일한 값이므로
이것 없이는 Q 계산 불가.`}
            />
          </div>
        </div>

        {/* Summary: what happens if one is missing */}
        <div className="rounded-lg border border-gray-700 overflow-hidden text-xs">
          <div className="grid grid-cols-3 divide-x divide-gray-700">
            <div className="bg-red-950/30 px-4 py-2.5 text-center">
              <div className="text-red-400 font-bold mb-1">r 없으면</div>
              <div className="text-gray-300">
                R의 위치 자체를 모름
              </div>
              <div className="text-gray-500">→ 공식 적용 불가</div>
            </div>
            <div className="bg-red-950/30 px-4 py-2.5 text-center">
              <div className="text-red-400 font-bold mb-1">v 없으면</div>
              <div className="text-gray-300">
                R 후보가 2개 → Q도 2개
              </div>
              <div className="text-gray-500">→ 어느 공개키가 진짜인지 모름</div>
            </div>
            <div className="bg-red-950/30 px-4 py-2.5 text-center">
              <div className="text-red-400 font-bold mb-1">s 없으면</div>
              <div className="text-gray-300">
                개인키 증거가 없음
              </div>
              <div className="text-gray-500">→ Q 계산식이 미완성</div>
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
