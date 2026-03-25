"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";

export default function S20() {
  return (
    <SlideLayout section="5. KMS 서명 과정" title="DER 인코딩 — 실제 바이트로 따라가기">
      <div className="space-y-3">
        <div className="text-sm text-gray-300 leading-relaxed">
          KMS가 반환하는 서명은 아래와 같은 바이트 덩어리입니다. 코드는 이것을{" "}
          <span className="text-cyan-400 font-bold">왼쪽에서 오른쪽으로</span> 하나씩 읽어나갑니다.{" "}
          <span className="text-amber-400 font-bold">offset</span>은 현재 읽고 있는 위치를 가리키는 커서입니다.
        </div>

        {/* Byte map */}
        <CodeBlock
          title="실제 DER 바이트 맵"
          lang="text"
          code={`30 45 02 20 81 b2 c3 d4 ...{r 32bytes}  02 21 00 d4 e5 f6 ...{s 32bytes}
↑  ↑  ↑  ↑  ↑─────────────────────────  ↑  ↑  ↑  ↑─────────────────────
①  ②  ③  ④  ⑤ r 값                      ③  ④  패딩 ⑤ s 값`}
        />

        <div className="grid grid-cols-2 gap-3">
          {/* Left: steps 1-2 */}
          <div className="space-y-2">
            <div className="border border-cyan-500/40 bg-cyan-950/30 rounded-lg px-3 py-2.5 text-xs text-gray-300 leading-relaxed">
              <span className="text-cyan-400 font-bold">① 0x30 — SEQUENCE 확인</span>
              <pre className="mt-1 font-mono text-[11px] text-gray-400 leading-relaxed">{`버퍼: [30] 45 02 20 81 b2 ...
       ↑
       offset=0 → 0x30 맞음 → 통과
       offset → 1`}</pre>
              <p className="mt-1 text-gray-400">&quot;구조체가 시작된다&quot;는 표시. 아니면 KMS 응답이 깨진 것입니다.</p>
            </div>

            <div className="border border-cyan-500/40 bg-cyan-950/30 rounded-lg px-3 py-2.5 text-xs text-gray-300 leading-relaxed">
              <span className="text-cyan-400 font-bold">② lenByte — 전체 길이</span>
              <pre className="mt-1 font-mono text-[11px] text-gray-400 leading-relaxed">{`버퍼: 30 [45] 02 20 81 b2 ...
          ↑
          offset=1 → 0x45 = 69(십진수)
          offset → 2`}</pre>
              <p className="mt-1 text-gray-400">
                0x45 &lt; 0x80 → 짧은 형식. &quot;뒤에 69바이트가 온다.&quot;<br />
                만약 0x81이면? → 긴 형식 → 뒤 1바이트가 실제 길이.<br />
                <span className="text-amber-400">ECDSA 서명은 70~72바이트라 거의 항상 짧은 형식입니다.</span>
              </p>
            </div>
          </div>

          {/* Right: steps 3-4-5 */}
          <div className="space-y-2">
            <div className="border border-green-500/40 bg-green-950/30 rounded-lg px-3 py-2.5 text-xs text-gray-300 leading-relaxed">
              <span className="text-green-400 font-bold">③④ r 추출 — 태그 + 길이 + 값</span>
              <pre className="mt-1 font-mono text-[11px] text-gray-400 leading-relaxed">{`버퍼: 30 45 [02] [20] [81 b2 c3 ...32B]
             ↑    ↑    ↑
           태그  길이   값

02 → INTEGER(정수) 확인
20 → 0x20 = 32 → "r은 32바이트"
slice(4, 36) → r 값 추출
offset → 36`}</pre>
            </div>

            <div className="border border-green-500/40 bg-green-950/30 rounded-lg px-3 py-2.5 text-xs text-gray-300 leading-relaxed">
              <span className="text-green-400 font-bold">③④ s 추출 — 똑같이 반복</span>
              <pre className="mt-1 font-mono text-[11px] text-gray-400 leading-relaxed">{`버퍼: ... [02] [21] [00 d4 e5 f6 ...33B]
            ↑    ↑    ↑
          태그  길이  00 패딩 포함!

21 → 0x21 = 33 → "s는 33바이트"
           (00 패딩 때문에 +1)`}</pre>
            </div>

            <div className="border border-amber-500/40 bg-amber-950/30 rounded-lg px-3 py-2.5 text-xs text-gray-300 leading-relaxed">
              <span className="text-amber-400 font-bold">⑤ 0x00 패딩 — 왜 붙는가?</span>
              <pre className="mt-1 font-mono text-[11px] text-gray-400 leading-relaxed">{`s 첫 바이트 = 0xd4 = 1101 0100
                      ↑
            최상위 비트 1 → DER이 음수로 오해
            → 앞에 00 붙여서 양수 명시`}</pre>
              <p className="mt-1 text-gray-400">파싱할 때 이 00을 제거해야 정확히 32바이트가 됩니다.</p>
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
