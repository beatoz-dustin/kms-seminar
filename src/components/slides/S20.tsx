"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";

export default function S20() {
  return (
    <SlideLayout title="DER 인코딩 구조">
      <div className="space-y-3">
        {/* Intro narrative */}
        <div className="text-sm text-gray-300 leading-relaxed">
          KMS는 서명을 <span className="text-cyan-400 font-bold">DER 포맷(바이너리)</span>으로 반환한다.
          그런데 체인이 요구하는 서명 포맷은 <span className="text-amber-400 font-bold">0x{"{r}{s}{v}"}</span> 형태의 65바이트 hex다.
          이 변환을 우리 코드(<code className="text-cyan-400">KmsKeySignerAdapter</code>)가 담당한다.
          DER이 뭔지, 왜 이런 구조인지 이해해야 파싱 코드를 이해할 수 있다.
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-3">
            {/* TLV explanation */}
            <div className="border border-gray-600 bg-gray-800/60 rounded-lg px-4 py-3 text-sm text-gray-300 leading-relaxed">
              <span className="text-white font-bold">TLV (Tag-Length-Value) 구조</span>
              <p className="mt-1">
                DER은 모든 데이터를 <span className="text-cyan-400">태그(T) + 길이(L) + 값(V)</span> 세 가지로 표현한다.
                택배 상자에 라벨(태그)과 크기(길이)를 붙이고 안에 물건(값)을 넣는 것과 같다.
              </p>
              <div className="mt-2 font-mono text-xs text-gray-400">
                0x30 = SEQUENCE (여러 값을 묶는 상자)<br />
                0x02 = INTEGER (정수 하나)
              </div>
            </div>

            {/* Full DER structure */}
            <CodeBlock
              title="DER 서명 전체 구조"
              lang="text"
              code={`30  45              ← SEQUENCE, 길이 69바이트
  02  20            ← INTEGER, r 길이 32바이트
    81 b2 c3 ...   ← r 값 (32바이트)
  02  21            ← INTEGER, s 길이 33바이트
    00 d4 e5 ...   ← s 값 (00 패딩+32바이트)

읽는 법:
30 = "여기서부터 묶음이다"
  02 = "첫 번째 정수(r)다"
    20 = "32바이트 길이다" → 32바이트 읽기
  02 = "두 번째 정수(s)다"
    21 = "33바이트 길이다" → 33바이트 읽기`}
            />
          </div>

          <div className="space-y-3">
            {/* 0x00 padding narrative */}
            <div className="border border-amber-500/40 bg-amber-950/20 rounded-lg px-4 py-3 text-sm text-gray-300 leading-relaxed">
              <span className="text-amber-400 font-bold">0x00 패딩 — 왜 붙는가?</span>
              <p className="mt-1">
                DER은 원래 범용 인코딩이라 양수/음수를 구분해야 한다.
                규칙이 <span className="text-white">&quot;값의 첫 번째 비트가 1이면 음수&quot;</span>다.
              </p>
              <p className="mt-1">
                그런데 r이나 s의 첫 바이트가 0x80 이상이면 (예: 0x81 = 이진수 <span className="text-cyan-400">1</span>0000001)
                첫 비트가 1이라 DER이 음수로 오해한다.
                그래서 값 앞에 0x00을 붙여서 &quot;이건 양수야&quot;라고 알려주는 것이다.
              </p>
              <p className="mt-1 text-amber-300 font-semibold text-xs">
                우리는 r, s가 항상 양수인 걸 아니까, 파싱할 때 이 0x00을 떼어내면 된다.
              </p>
            </div>

            <CodeBlock
              title="0x00 패딩 전/후 비교"
              lang="text"
              code={`패딩 없을 때 (첫 바이트 0x81):
  02  20  81 b2 c3 ...
          ↑ 최상위 비트=1 → 음수로 오해 ❌

패딩 후:
  02  21  00 81 b2 c3 ...
          ↑ 0x00 추가 → 양수 표시 ✅
          길이 32 → 33으로 증가`}
            />

            {/* Conversion flow */}
            <CodeBlock
              title="KMS DER → 최종 서명 변환"
              lang="text"
              code={`KMS DER (71바이트):
  3045022100{r}022046{s}

변환:
  r 추출 → 00 패딩 제거 → 32바이트
  s 추출 → 00 패딩 제거 → 32바이트
  v 계산 → recoverV → 1바이트

최종 서명 (65바이트):
  0x{r 64자리}{s 64자리}{v 2자리}`}
            />
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
