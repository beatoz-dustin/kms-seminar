"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import Table from "@/components/ui/Table";
import CodeBlock from "@/components/ui/CodeBlock";

export default function S10() {
  return (
    <SlideLayout section="A. 부록" title="부록 — AWS KMS 비용 (2026년 기준)">
      <div className="space-y-3">
        {/* Intro */}
        <div className="text-sm text-gray-300 leading-relaxed">
          개발하면서 비용 절감은 중요하다. KMS 비용 구조를 미리 이해해야 대규모 서비스에서 놀라지 않는다.
          <span className="text-amber-400 font-semibold"> 핵심: 키 보관료가 압도적으로 비싸고, API 호출 비용은 무시할 수준이다.</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {/* Key storage cost */}
          <div className="space-y-3">
            <Table
              headers={["키 보관 비용", "금액"]}
              highlightCol={1}
              rows={[
                ["CMK 1개당 월 보관료", "$1.00 / 월"],
                ["적용 대상", "대칭/비대칭/HMAC 모두 동일"],
                ["과금 방식", "시간 단위 비례 (월 중간 생성도 OK)"],
              ]}
            />
            <Table
              headers={["API 요청 비용", "금액"]}
              highlightCol={1}
              rows={[
                ["비대칭 키 작업 (Sign, GetPublicKey 등)", "$0.15 / 10,000건"],
                ["대칭 키 작업 (Encrypt, Decrypt 등)", "$0.03 / 10,000건"],
                ["건당 비용 (우리가 쓰는 비대칭)", "$0.000015 / 건"],
              ]}
            />
            <div className="border border-red-500/40 bg-red-950/30 rounded-lg px-4 py-2 text-xs text-red-300">
              <span className="font-bold">프리 티어 주의:</span> 무료 월 20,000건은 대칭 키 작업만 해당.
              우리 ECC(비대칭) 키는 <span className="text-white font-semibold">첫 번째 요청부터 과금</span>된다.
            </div>
          </div>

          {/* Cost example */}
          <div className="space-y-3">
            <CodeBlock
              title="비용 예시 — 지갑 100개, 월 서명 10,000건"
              lang="text"
              code={`키 보관료:
  100개 × $1.00           = $100.00 / 월

서명 요청 (SignCommand):
  10,000건 × $0.000015    =   $0.15 / 월

공개키 조회 (GetPublicKey):
  10,000건 × $0.000015    =   $0.15 / 월
─────────────────────────────────────
합계:                        $100.30 / 월

→ 키 보관료가 99.7%를 차지!`}
            />
            <div className="border border-amber-500/60 bg-amber-950/40 rounded-lg px-4 py-2.5 text-xs text-amber-300 leading-relaxed">
              <span className="font-bold text-amber-200">비용 절감 포인트</span>
              <p className="mt-1">
                API 호출은 사실상 무료 수준이다. 비용의 대부분은 키 보관료이므로
                <span className="text-white font-semibold"> 지갑 수 관리가 핵심</span>이다.
                지갑 1,000개면 월 $1,000, 10,000개면 월 $10,000.
                불필요한 키는 비활성화(ScheduleKeyDeletion)해서 비용을 줄여야 한다.
              </p>
            </div>
            <div className="border border-gray-600 bg-gray-800/60 rounded-lg px-4 py-2.5 text-xs text-gray-300 leading-relaxed">
              <span className="text-white font-bold">지갑 1개 = KMS 키 1개 = 월 $1.00</span>
              <p className="mt-1">
                이 공식만 기억하면 된다. 서명 횟수는 비용에 거의 영향 없다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
