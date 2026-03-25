"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";

export default function S17() {
  return (
    <SlideLayout section="5. KMS 서명 과정" title="N이란 무엇인가 — secp256k1 곡선의 위수(order)">
      <div className="space-y-3">
        {/* Intro narrative */}
        <div className="text-sm text-gray-300 leading-relaxed">
          s 정규화를 이해하려면 먼저 N이 뭔지 알아야 한다.
          N은 <span className="text-cyan-400 font-bold">&quot;최대값&quot;이 아니라 &quot;곡선 위 점의 총 개수&quot;</span>다.
          타원곡선 위의 점을 G부터 계속 더해 나가면, N번째에서 다시 처음으로 돌아온다.
          시계가 12시간이 지나면 다시 1시로 돌아오는 것과 같은 원리다.
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-3">
            <CodeBlock
              title="N = 곡선 위 점의 총 개수"
              lang="text"
              code={`N = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFF
      FFFFFFFEBAAEDCE6AF48A03B
      BFD25E8CD0364141

  ≈ 1.158 × 10⁷⁷ 개의 점

G부터 계속 더하면:
  G, 2G, 3G, ... (N-1)G, NG = ∞

N번째에서 원점으로 순환한다.`}
            />
            <CodeBlock
              title="시계 비유 — mod 연산"
              lang="text"
              code={`시계 = mod 12
  13시 → 1시  (13 mod 12 = 1)

secp256k1 = mod N
  모든 연산 결과가 0 ~ N-1 범위
  N을 넘으면 자동으로 순환됨

  N + 5 → 5  (mod N)
  2N    → 0  (mod N)`}
            />
          </div>
          <div className="space-y-3">
            <div className="border border-gray-600 bg-gray-800/60 rounded-lg px-4 py-3 text-sm text-gray-300 leading-relaxed">
              <span className="text-white font-bold">N은 &quot;최대값&quot;이 아니라 &quot;모듈러스&quot;</span>
              <p className="mt-1">
                N은 나눗셈의 나누는 수다. 타원곡선에서 모든 연산 결과는 N으로 나눈 나머지가 된다.
                r과 s도 이 규칙을 따르기 때문에 값의 범위가 1 ~ N-1이 되는 것이다.
                0은 무효 서명이므로 실질적으로 1부터 시작한다.
              </p>
            </div>

            <CodeBlock
              title="r, s의 값 범위"
              lang="text"
              code={`r: 랜덤 포인트의 x좌표 → 1 ~ N-1
s: k⁻¹×(hash+r×key) mod N → 1 ~ N-1

N 이상의 값은 mod N으로 순환되어
절대 나올 수 없다.`}
            />

            <div className="border border-purple-500/60 bg-purple-950/40 rounded-lg px-4 py-3 text-sm text-purple-300 leading-relaxed">
              <span className="font-bold text-purple-200">핵심: (r, s)와 (r, N-s)는 동일한 서명</span>
              <p className="mt-1 text-xs">
                s와 N-s는 타원곡선의 대칭성 때문에 수학적으로 같은 의미다.
                하나의 서명에 두 가지 표현이 존재하는 것이다.
                이게 왜 문제인지는 아래에서 설명한다.
              </p>
            </div>
            <div className="border border-red-500/60 bg-red-950/40 rounded-lg px-4 py-2.5 text-red-300 leading-relaxed">
              <span className="font-bold text-red-200 text-sm">왜 위험한가 — Transaction Malleability</span>
              <pre className="mt-1 text-[10px] font-mono text-gray-300 leading-relaxed whitespace-pre-wrap">{`① 해커: 거래소에 "내 지갑으로 1 BTC 출금해줘" 요청
② 거래소: TX 전송 (txHash = abc123)
③ 해커: 네트워크에서 가로채 s → N-s 변조 (txHash = def456)
④ 해커: 1 BTC 정상 수령 (def456으로 도착. from/to/amount 동일)
⑤ 해커: "abc123 확인했는데 없어요, 출금 안 됐어요"
⑥ 거래소: abc123 조회 → 없음 → "다시 보내드리겠습니다"
⑦ 해커: 또 1 BTC 수령 → 이중 출금 (실제 Mt.Gox 사건, 2014)`}</pre>
              <p className="mt-1 text-[11px] text-gray-400">
                서명이 바뀌면 txHash도 바뀌지만 TX 내용(from, to, amount)은 동일합니다.
                그래서 Bitcoin(BIP-62), Ethereum, ethers v6 모두 <span className="text-white font-semibold">low-s만 허용</span>하도록 강제합니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
