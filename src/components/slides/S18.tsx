"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";

export default function S18() {
  return (
    <SlideLayout section="5. KMS 서명 과정" title="s 정규화(Normalization) — low-s로 통일하기">
      <div className="space-y-3">
        {/* What is normalization */}
        <div className="border border-gray-600 bg-gray-800/60 rounded-lg px-4 py-3 text-sm text-gray-300 leading-relaxed">
          <span className="font-bold text-white text-base">정규화란?</span>
          <p className="mt-1">
            여러 표현 중 <span className="text-cyan-400 font-semibold">하나의 표준 형태로 통일</span>하는 것이다.
            특별한 수학 용어가 아니라 프로그래밍에서 흔히 쓰는 개념이다.
            문자열 정규화에서 &quot;Hello&quot;와 &quot;HELLO&quot;를 둘 다 &quot;hello&quot;로 통일하는 것과 같다.
          </p>
          <p className="mt-1">
            ECDSA 서명에서는 <span className="text-cyan-400">(r, s)와 (r, N-s)가 수학적으로 동일한 서명</span>이다.
            하나의 서명에 두 가지 표현이 존재하는 것인데, 이 중 <span className="text-amber-400 font-semibold">항상 작은 쪽(low-s)만 쓰자</span>고 통일하는 게 s 정규화다.
          </p>
        </div>

        {/* Intuitive explanation with N=100 */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-3">
            <CodeBlock
              title="숫자로 보면 바로 이해된다 (N = 100)"
              lang="text"
              code={`N = 100, 기준선 N/2 = 50

low-s 구간:   1 ~ 50    ← 이 안에 있으면 OK
high-s 구간:  51 ~ 99   ← ethers가 거부

KMS가 s = 73을 반환했다면:
  73 > 50 이니까 high-s → 거부됨!

  N - s = 100 - 73 = 27
  27 ≤ 50 → low-s ✅ 통과!

더 많은 예시:
  s = 51 → N-s = 49  ✅
  s = 70 → N-s = 30  ✅
  s = 99 → N-s = 1   ✅
  s = 30 → 이미 low-s, 그대로 사용 ✅`}
            />
            <div className="border border-gray-600 bg-gray-800/60 rounded-lg px-4 py-2.5 text-xs text-gray-300 leading-relaxed">
              <span className="text-white font-bold">왜 N-s는 항상 low-s가 되는가?</span>
              <p className="mt-1">그냥 산수다. s가 high-s라는 건 s &gt; N/2라는 뜻이다.
              N에서 s를 빼면 N - s &lt; N/2가 <span className="text-cyan-400">항상 보장</span>된다.
              큰 쪽이면 N에서 빼서 작은 쪽으로 뒤집는 것. 예외 없음.</p>
            </div>
          </div>

          <div className="space-y-3">
            {/* s range visualization */}
            <CodeBlock
              title="s의 범위 시각화"
              lang="text"
              code={`1 ──────────── N/2 ──────────── N-1
│   low-s 구간   │   high-s 구간   │
│  (canonical)✅  │ (non-canonical)❌ │

KMS 반환값:  1~N-1 어디든 (50:50)
정규화 후:   1~N/2로 강제

※ r은 정규화하지 않는다. s만.`}
            />

            {/* The actual code */}
            <CodeBlock
              title="정규화 코드 (1줄)"
              code={`const normalizedS = s > N / 2n ? N - s : s;
//                  ─────────    ───    ─
//                  high-s?    → N-s   : 그대로`}
            />

            <div className="border border-green-500/60 bg-green-950/40 rounded-lg px-4 py-2.5 text-xs text-green-300 leading-relaxed">
              <span className="font-bold text-green-200">검증도 통과하는 이유</span>
              <p className="mt-1">
                (r, s)와 (r, N-s)는 수학적으로 동일한 서명이다.
                타원곡선 연산이 mod N으로 동작하는데, s와 N-s는 곡선의 대칭성 때문에 같은 의미를 가진다.
                시계로 비유하면 &quot;3시간 뒤&quot;와 &quot;9시간 전&quot;이 같은 위치를 가리키는 것과 같다.
                s를 N-s로 바꿔도 서명의 의미가 변하지 않으므로 체인의 검증 로직을 그대로 통과한다.
              </p>
            </div>

            <div className="border border-amber-500/60 bg-amber-950/40 rounded-lg px-4 py-2.5 text-xs text-amber-300 leading-relaxed">
              <span className="font-bold text-amber-200">왜 KMS만 이 문제가 있나?</span>
              <p className="mt-1">
                일반 지갑(ethers, web3, MetaMask 등)은 서명할 때 자동으로 low-s로 정규화해서 반환한다.
                KMS는 ECDSA 원시 결과를 그대로 반환하기 때문에 약 50% 확률로 high-s가 나온다.
                우리 코드에서 직접 정규화해야 한다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
