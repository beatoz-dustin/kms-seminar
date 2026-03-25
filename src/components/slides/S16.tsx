"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";
import Table from "@/components/ui/Table";

export default function S16() {
  return (
    <SlideLayout section="5. KMS 서명 과정" title="recid(v) — 왜 2개의 후보가 나오는가">
      <div className="space-y-3">
        {/* Intro narrative */}
        <div className="text-sm text-gray-300 leading-relaxed">
          서명에서 r은 <span className="text-cyan-400">x좌표 하나</span>다. 그런데 타원곡선은 x축 대칭이라서,
          하나의 x좌표에 대해 <span className="text-amber-400">y좌표가 2개</span> 존재한다.
          v는 그 두 y 중 어느 쪽인지 알려주는 값이다. <span className="text-white font-semibold">x는 하나, y가 둘. v는 y 선택자.</span>
        </div>

        {/* Curve symmetry */}
        <div className="grid grid-cols-2 gap-3">
          <CodeBlock
            title="타원곡선은 x축 대칭이다"
            lang="text"
            code={`타원곡선 방정식: y² = x³ + 7  (secp256k1)

y²이므로 하나의 x에 대해 y가 2개:
  y1 = +√(x³ + 7)    ← 짝수 (위쪽)
  y2 = -√(x³ + 7)    ← 홀수 (아래쪽)

  y
  │      · P1 = (r, y1)    ← 위쪽 점
  │
  ├─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─  x축 (대칭축)
  │
  │      · P2 = (r, y2)    ← 아래쪽 점
  └──────────────────────── x
           r

x좌표 r은 하나인데, 그 r에 해당하는
점이 곡선 위에 P1, P2 두 개 존재한다.`}
          />
          <div className="space-y-3">
            <div className="border border-gray-600 bg-gray-800/60 rounded-lg px-4 py-3 text-sm text-gray-300 leading-relaxed">
              <span className="text-white font-bold">서명 검증 시 왜 문제가 되나?</span>
              <p className="mt-1">
                서명값 (r, s)로 공개키를 복원해야 하는데, r로 곡선 위의 점을 찾으면 후보가 2개(P1, P2)다.
                어느 점이 진짜 서명에 사용된 점인지 모르면 공개키도 2개가 나와버린다.
              </p>
              <p className="mt-1">
                <span className="text-amber-400 font-semibold">recid가 바로 이 선택자다.</span> recid=0이면 P1(위쪽), recid=1이면 P2(아래쪽).
                KMS는 이 값을 반환하지 않기 때문에, 우리 코드에서 두 가지를 다 시도해보고 정답을 찾는다.
              </p>
            </div>

            {/* Recovery formula */}
            <CodeBlock
              title="공개키 복원 공식"
              lang="text"
              code={`K = r⁻¹ × (s × R - hash × G)

R 후보가 2개이므로:
  R1 넣기 → K1 → 주소 A
  R2 넣기 → K2 → 주소 B

from 주소와 일치하는 쪽이 진짜:
  주소 A == from → v=0 (R1이 정답)
  주소 B == from → v=1 (R2가 정답)`}
            />
          </div>
        </div>

        {/* Recovery code with narrative */}
        <div className="grid grid-cols-2 gap-3">
          <CodeBlock
            title="v 복원 코드 — ethers가 내부적으로 위 공식을 수행"
            code={`for (const v of [27, 28]) {
  // v=27 → R1(y 짝수), v=28 → R2(y 홀수)
  // 내부: R 선택 → 공식으로 K 계산 → 주소 도출
  const recovered = ethers.recoverAddress(
    messageHash, { r, s, v }
  );
  if (recovered.toLowerCase() === expected.toLowerCase())
    return v;  // ✅ from 주소 일치 → 이 v가 정답
}
throw new Error('V recovery failed');`}
          />
          <div className="space-y-3">
            <div className="border border-gray-600 bg-gray-800/60 rounded-lg px-4 py-2.5 text-xs text-gray-300 leading-relaxed">
              <span className="text-white font-bold">비유: v는 배열 인덱스</span>
              <p className="mt-1 font-mono text-[11px] leading-relaxed">
                후보 = [(r, y1), (r, y2)]<br />
                <span className="text-amber-400">recid = 0</span> → 후보[0] → (r, y1) 짝수<br />
                <span className="text-amber-400">recid = 1</span> → 후보[1] → (r, y2) 홀수
              </p>
              <p className="mt-1 text-gray-400">
                y좌표 두 개 자체가 아니라, 둘 중 하나를 가리키는 인덱스가 v(recid).
              </p>
            </div>
            <div className="border border-gray-600 bg-gray-800/60 rounded-lg px-4 py-2.5 text-xs text-gray-300 leading-relaxed">
              <span className="text-white font-bold">왜 27, 28인가?</span>
              <p className="mt-1">
                원래 recid는 0 또는 1이다. Ethereum 초창기에 비트코인에서 물려받은 관례로 27을 더했다.
                특별한 수학적 의미는 없고 &quot;ECDSA 서명이다&quot;라는 식별자 역할.
                BEATOZ는 이 관례를 쓰지 않고 0/1을 그대로 사용한다.
              </p>
            </div>
            <Table
              headers={["체인", "v 값", "설명"]}
              highlightCol={0}
              rows={[
                ["레거시 ETH", "27 / 28", "recid + 27"],
                ["EIP-155 ETH", "chainId×2+35+recid", "chainId=1 → v=37"],
                ["BEATOZ", "0 / 1", "recid 그대로"],
              ]}
            />
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
