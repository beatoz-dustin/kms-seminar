"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";
import Table from "@/components/ui/Table";
import { Box } from "@/components/ui/DiagramBox";

export default function S19() {
  return (
    <SlideLayout section="5. KMS 서명 과정" title="high-s 정규화 — 실무 버그 사례">
      <div className="space-y-4">
        {/* Problem statement */}
        <Box color="red" className="text-xs leading-relaxed">
          <span className="font-bold">문제:</span> KMS는 s를 정규화하지 않는다 → 약
          50% 확률로 high-s 반환 → ethers v6가 &quot;non-canonical signature&quot;
          예외를 던짐
        </Box>

        {/* Before/After flow side by side */}
        <div className="grid grid-cols-2 gap-4">
          <CodeBlock
            title="수정 전 — 50% 확률로 실패"
            lang="text"
            code={`KMS → high-s 반환 (50% 확률)
  │
  ▼
ethers.Signature.from({ r, s, v=27 })
  → non-canonical s 예외! 💥
  → catch로 조용히 삼켜짐
  │
  ▼
ethers.Signature.from({ r, s, v=28 })
  → 동일하게 예외! 💥
  → catch로 삼켜짐
  │
  ▼
throw "V recovery failed"
  │
  ▼
withRetry → KMS 재호출 (최대 3회)
→ 운 좋으면 low-s 나올 때까지 반복`}
          />
          <CodeBlock
            title="수정 후 — 항상 첫 시도에 성공"
            lang="text"
            code={`KMS → s 반환 (high-s든 low-s든)
  │
  ▼
s > N/2n ? N - s : s   ← 1줄 추가
  → normalizedS (항상 low-s 보장)
  │
  ▼
ethers.Signature.from({ r, normalizedS, v=27 })
  → 성공 ✅ (low-s이므로 예외 없음)
  │
  ▼
v 결정 완료
  │
  ▼
0x{r}{normalizedS}{v} 반환`}
          />
        </div>

        {/* The actual fix code */}
        <CodeBlock
          title="수정 코드"
          code={`// secp256k1 곡선의 위수 (점의 총 개수)
const N = BigInt(
  '0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141'
);

// s 정규화: high-s면 N-s로 변환 → 항상 low-s
const normalizedS = s > N / 2n ? N - s : s;`}
        />

        {/* Before/After table */}
        <Table
          headers={["", "수정 전", "수정 후"]}
          rows={[
            [
              "high-s 처리",
              "KMS 재시도 (최대 3회, 운에 의존)",
              "첫 시도에 100% 성공",
            ],
            ["에러 로그", "배포마다 ~50% 확률로 발생", "없음"],
            ["KMS 호출 수", "1~3회 (평균 1.5회)", "항상 1회"],
            ["레이턴시", "재시도 시 2~3배 증가", "일정"],
            ["서명 포맷", "동일", "동일 (0x{r}{s}{v})"],
          ]}
        />
      </div>
    </SlideLayout>
  );
}
