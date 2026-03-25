"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";

export default function S33() {
  return (
    <SlideLayout section="5. KMS 서명 과정" title="DER 기초 — 왜 0x00 패딩이 붙는가">
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          {/* Left: bit basics */}
          <div className="space-y-2">
            <div className="border border-gray-600 bg-gray-800/60 rounded-lg px-3 py-2.5 text-xs text-gray-300 leading-relaxed">
              <span className="text-white font-bold">1바이트 = 8비트</span>
              <pre className="mt-1 font-mono text-[11px] text-gray-400">{`0x81 = 1000 0001
       ↑↑↑↑ ↑↑↑↑
       8개의 비트`}</pre>
            </div>

            <div className="border border-cyan-500/40 bg-cyan-950/30 rounded-lg px-3 py-2.5 text-xs text-gray-300 leading-relaxed">
              <span className="text-cyan-400 font-bold">최상위 비트 = 맨 왼쪽 비트 = 부호 비트</span>
              <pre className="mt-1 font-mono text-[11px] text-gray-400">{`0000 0001 = +1   (최상위 비트 0 → 양수)
1000 0001 = -127 (최상위 비트 1 → 음수)`}</pre>
              <p className="mt-1 text-gray-400">
                컴퓨터가 음수를 표현하는 방식: 최상위 비트가 1이면 음수, 0이면 양수.
                DER도 이 약속을 따릅니다.
              </p>
            </div>

            <div className="border border-amber-500/40 bg-amber-950/30 rounded-lg px-3 py-2.5 text-xs text-gray-300 leading-relaxed">
              <span className="text-amber-400 font-bold">0x80 이상 = 최상위 비트가 무조건 1</span>
              <pre className="mt-1 font-mono text-[11px] text-gray-400">{`0x80 = 1000 0000  ← 비트 1
0x81 = 1000 0001  ← 비트 1
0xFF = 1111 1111  ← 비트 1
─────────────────────────
0x7F = 0111 1111  ← 비트 0
0x41 = 0100 0001  ← 비트 0
0x01 = 0000 0001  ← 비트 0`}</pre>
              <p className="mt-1 text-gray-400">
                16진수 첫 자리가 <span className="text-green-400">0~7이면 양수</span>,{" "}
                <span className="text-red-400">8~F이면 음수</span>로 해석됩니다.
              </p>
            </div>
          </div>

          {/* Right: DER application */}
          <div className="space-y-2">
            <div className="border border-red-500/40 bg-red-950/30 rounded-lg px-3 py-2.5 text-xs text-gray-300 leading-relaxed">
              <span className="text-red-400 font-bold">문제: r, s는 양수인데 음수로 오해</span>
              <pre className="mt-1 font-mono text-[11px] text-gray-400">{`r = 81 b2 c3 d4 ...
     ↑
     첫 바이트 0x81
     최상위 비트 1 → DER이 음수로 해석
     → 잘못된 값이 됩니다`}</pre>
            </div>

            <div className="border border-green-500/40 bg-green-950/30 rounded-lg px-3 py-2.5 text-xs text-gray-300 leading-relaxed">
              <span className="text-green-400 font-bold">해결: 앞에 0x00을 붙입니다</span>
              <pre className="mt-1 font-mono text-[11px] text-gray-400">{`패딩 전:
  81 b2 c3 d4 ...     (32바이트)
  ↑ 첫 바이트 0x81 → 음수 오해 ❌

패딩 후:
  00 81 b2 c3 d4 ...  (33바이트)
  ↑ 첫 바이트 0x00 → 양수 인식 ✅`}</pre>
              <p className="mt-1 text-gray-400">
                DER은 <span className="text-white">첫 번째 바이트의 최상위 비트만</span> 확인합니다.
                00을 앞에 붙이면 첫 바이트가 0x00이 되어 양수로 인식됩니다.
              </p>
            </div>

            <div className="border border-amber-500/40 bg-amber-950/30 rounded-lg px-3 py-2.5 text-xs text-gray-300 leading-relaxed">
              <span className="text-amber-400 font-bold">그래서 strip이 필요한 이유</span>
              <pre className="mt-1 font-mono text-[11px] text-gray-400">{`DER이 붙인 00은 값의 일부가 아님
→ 파싱할 때 제거해야 정확히 32바이트

strip([00 81 b2 c3 ...])
  → [81 b2 c3 ...]  (33B → 32B)`}</pre>
            </div>

            <CodeBlock
              title="한 줄 요약"
              lang="text"
              code={`최상위 비트 = 부호 비트 (0: 양수, 1: 음수)
0x80 이상 = 최상위 비트 1 = DER이 음수로 해석
→ 00 패딩으로 양수임을 명시
→ 파싱 시 strip으로 제거`}
            />
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
