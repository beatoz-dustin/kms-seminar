"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";

export default function S21() {
  return (
    <SlideLayout section="5. KMS 서명 과정" title="DER 파싱 — 코드와 바이트 매핑">
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          {/* Left: code with byte annotations */}
          <CodeBlock
            title="parseDerSignature — offset 커서로 순서대로 읽기"
            code={`private parseDerSignature(der: Buffer) {
  let offset = 0;

  // ① offset=0: [30] 읽음 → SEQUENCE 확인
  if (der[offset++] !== 0x30)
    throw new Error('SEQUENCE 아님');

  // ② offset=1: [45] 읽음 → 전체 69바이트
  const lenByte = der[offset++];
  if (lenByte & 0x80)       // 0x80 이상이면 긴 형식
    offset += lenByte & 0x7f; // 길이 바이트만큼 건너뜀

  // ③ offset=2: [02] 읽음 → r의 INTEGER 태그
  if (der[offset++] !== 0x02)
    throw new Error('INTEGER 아님');
  // ④ offset=3: [20] 읽음 → r은 32바이트
  const rLen = der[offset++];
  // offset=4~35: r 값 32바이트 추출
  const rBytes = der.slice(offset, offset + rLen);
  offset += rLen;  // offset → 36

  // ③ offset=36: [02] 읽음 → s의 INTEGER 태그
  if (der[offset++] !== 0x02)
    throw new Error('INTEGER 아님');
  // ④ offset=37: [21] 읽음 → s는 33바이트
  const sLen = der[offset++];
  // offset=38~70: s 값 33바이트 추출
  const sBytes = der.slice(offset, offset + sLen);

  // ⑤ 00 패딩 제거 → 33바이트 → 32바이트
  const strip = (buf: Buffer) => {
    let i = 0;
    while (i < buf.length - 1 && buf[i] === 0)
      i++;           // 앞쪽 0x00 건너뜀
    return buf.slice(i);
  };

  return {
    r: BigInt('0x' + strip(rBytes).toString('hex')),
    s: BigInt('0x' + strip(sBytes).toString('hex')),
  };
}`}
          />

          {/* Right: byte trace + strip example */}
          <div className="space-y-2">
            <CodeBlock
              title="전체 흐름을 바이트로 따라가기"
              lang="text"
              code={`입력 DER:
30 45 02 20 81b2c3d4..{r} 02 21 00d4e5f6..{s}

offset= 0: 30 → SEQUENCE 확인 ✅
offset= 1: 45 → 전체 길이 69바이트
offset= 2: 02 → r의 INTEGER 태그
offset= 3: 20 → r 길이 = 32
offset= 4~35:   r 값 32바이트 추출
offset=36: 02 → s의 INTEGER 태그
offset=37: 21 → s 길이 = 33 (패딩 포함)
offset=38~70:   s 값 33바이트 추출`}
            />

            <CodeBlock
              title="strip이 하는 일"
              lang="text"
              code={`입력: [00 d4 e5 f6 ...] (33바이트)
       ↑
       i=0, buf[0]=0x00 → 건너뜀
       i=1, buf[1]=0xd4 → 0 아님 → 멈춤

출력: [d4 e5 f6 ...] (32바이트)

※ buf.length - 1 조건:
  모든 바이트가 0인 극단 케이스에
  빈 버퍼가 되는 걸 방지`}
            />

            <div className="border border-green-500/40 bg-green-950/30 rounded-lg px-3 py-2.5 text-xs leading-relaxed">
              <span className="text-green-400 font-bold">한 줄 요약</span>
              <div className="mt-1 text-gray-300 space-y-1">
                <p>DER = <span className="text-cyan-400">[태그][길이][값]</span> 구조가 중첩된 것</p>
                <p>offset 커서로 <span className="text-cyan-400">왼쪽 → 오른쪽</span> 순서대로 읽어나감</p>
                <p>0x00 패딩은 DER 규칙상 붙은 것이므로 <span className="text-amber-400">제거해야 정확히 32바이트</span>가 됩니다</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
