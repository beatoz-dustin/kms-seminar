"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";

export default function S21() {
  return (
    <SlideLayout title="DER 파싱 — parseDerSignature 구현">
      <div className="space-y-3">
        {/* Intro narrative */}
        <div className="text-sm text-gray-300 leading-relaxed">
          이 함수가 KMS 응답(DER 바이너리)을 받아서 r, s를 추출하는 핵심 코드다.
          앞에서 설명한 TLV 구조를 그대로 따라가면서 바이트를 하나씩 읽는다.
          <span className="text-amber-400"> 0x00 패딩 제거가 빠지면 r이나 s가 33바이트가 되어 서명이 깨진다.</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <CodeBlock
            title="parseDerSignature 전체 코드"
            code={`private parseDerSignature(
  der: Buffer
): { r: bigint; s: bigint } {
  let offset = 0;

  // ① SEQUENCE 태그 확인 (0x30)
  if (der[offset++] !== 0x30)
    throw new Error('SEQUENCE 아님');

  // ② 길이 필드 (127 초과 시 긴 형식)
  const lenByte = der[offset++];
  if (lenByte & 0x80)
    offset += lenByte & 0x7f;

  // ③ r 값 추출
  if (der[offset++] !== 0x02)
    throw new Error('INTEGER 아님');
  const rLen = der[offset++];
  const rBytes = der.slice(offset, offset + rLen);
  offset += rLen;

  // ④ s 값 추출
  if (der[offset++] !== 0x02)
    throw new Error('INTEGER 아님');
  const sLen = der[offset++];
  const sBytes = der.slice(offset, offset + sLen);

  // ⑤ 앞의 0x00 패딩 제거
  const strip = (buf: Buffer) => {
    let i = 0;
    while (i < buf.length - 1 && buf[i] === 0)
      i++;
    return buf.slice(i);
  };

  return {
    r: BigInt('0x' + strip(rBytes).toString('hex')),
    s: BigInt('0x' + strip(sBytes).toString('hex')),
  };
}`}
          />
          <div className="space-y-3">
            {/* Step by step narrative */}
            <div className="border border-cyan-500/40 bg-cyan-950/30 rounded-lg px-4 py-2.5 text-xs text-gray-300 leading-relaxed">
              <span className="text-cyan-400 font-bold">① 0x30 — SEQUENCE 확인</span>
              <p className="mt-1">
                DER 데이터의 첫 바이트는 반드시 0x30(SEQUENCE)이어야 한다.
                &quot;여기서부터 r과 s가 묶여 있다&quot;는 뜻이다.
                아니면 KMS 응답이 깨진 것이므로 즉시 에러를 던진다.
              </p>
            </div>
            <div className="border border-amber-500/40 bg-amber-950/30 rounded-lg px-4 py-2.5 text-xs text-gray-300 leading-relaxed">
              <span className="text-amber-400 font-bold">② lenByte & 0x80 — 긴 길이 처리</span>
              <p className="mt-1">
                길이가 127바이트 이하면 1바이트로 표현한다 (예: 0x45 = 69).
                초과하면 &quot;길이의 길이&quot;를 나타내는 긴 형식을 사용한다.
                ECDSA 서명은 보통 70~72바이트라서 대부분 짧은 형식이지만, 예외를 처리하는 코드다.
              </p>
            </div>
            <div className="border border-green-500/40 bg-green-950/30 rounded-lg px-4 py-2.5 text-xs text-gray-300 leading-relaxed">
              <span className="text-green-400 font-bold">③④ 0x02 — INTEGER 태그</span>
              <p className="mt-1">
                r과 s 각각의 시작을 나타낸다. 태그(0x02) 다음에 길이(rLen, sLen)가 오고,
                그 뒤에 실제 값이 온다. 길이가 33이면 0x00 패딩이 붙어 있다는 뜻이다.
              </p>
            </div>
            <div className="border border-purple-500/40 bg-purple-950/30 rounded-lg px-4 py-2.5 text-xs text-gray-300 leading-relaxed">
              <span className="text-purple-400 font-bold">⑤ strip — 0x00 패딩 제거</span>
              <p className="mt-1">
                DER이 음수 방지용으로 붙인 0x00을 떼어낸다. 이걸 안 하면 r이나 s가
                33바이트가 되어 서명 포맷이 깨진다. <code className="text-cyan-400">while (buf[i] === 0)</code>으로
                앞쪽 0들을 건너뛰고 의미 있는 바이트부터 자른다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
