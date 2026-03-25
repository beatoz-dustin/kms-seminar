"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";
import { Box } from "@/components/ui/DiagramBox";

export default function S35() {
  return (
    <SlideLayout section="8. KMS 운영 & 보안" title="KMS 보안 정책 — IAM 최소 권한 & Key Rotation">
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          {/* IAM Policy — per service */}
          <div className="space-y-2">
            <CodeBlock
              title="MSA 서비스별 IAM Role 분리"
              lang="text"
              code={`signing-service (ECS Task Role):
  ✅ kms:Sign, kms:GetPublicKey
  ❌ kms:CreateKey (지갑 못 만듦)
  ❌ kms:ScheduleKeyDeletion

wallet-service (ECS Task Role):
  ✅ kms:CreateKey, kms:CreateAlias
  ✅ kms:GetPublicKey, kms:DescribeKey
  ❌ kms:Sign (서명 못 함)

admin (운영팀 전용 Role):
  ✅ kms:ScheduleKeyDeletion
  ✅ kms:DescribeKey
  ❌ kms:Sign (서명 못 함)`}
            />
            <Box color="gray" className="text-xs leading-relaxed">
              <span className="font-bold">어떻게 통제?</span>{" "}
              코드가 아니라 <span className="text-white font-bold">인프라 레벨</span>.
              ECS Task Definition마다 다른 <span className="font-mono">taskRoleArn</span>을 지정.
              코드는 똑같이 AWS SDK를 쓰지만, 어떤 컨테이너에서 실행되느냐에 따라 AWS가 권한을 다르게 적용.
              권한 없는 API 호출 시 → <span className="font-mono">AccessDeniedException</span>.
            </Box>
            <Box color="red" className="text-xs leading-relaxed">
              <span className="font-bold">핵심:</span>{" "}
              signing 서버 뚫려도 키 삭제 불가. wallet 서버 뚫려도 서명 불가.
              <span className="font-mono"> kms:*</span> 와일드카드 절대 금지.
            </Box>
          </div>

          {/* Key Rotation */}
          <div className="space-y-2">
            <Box color="amber" className="text-xs leading-relaxed">
              <span className="font-bold text-base block mb-1">Key Rotation 불가능 문제</span>
              <p>
                일반 KMS 베스트 프랙티스: 대칭 키는 자동 로테이션 권장.
              </p>
              <p className="mt-1">
                <span className="text-red-400 font-bold">하지만 비대칭 키는 자동 로테이션이 지원되지 않는다.</span>{" "}
                AWS 공식 제약사항.
              </p>
            </Box>

            <CodeBlock
              title="블록체인에서 키 로테이션이 불가능한 이유"
              lang="text"
              code={`개인키 → 공개키 → 주소

키를 바꾸면:
  새 개인키 → 새 공개키 → 새 주소
                          ↑
                   기존 주소와 다름!

→ 기존 주소의 자산에 접근 불가
→ 키 로테이션 = 새 지갑 생성과 동일
→ 자산을 옮기려면 기존 키로 전송 필요`}
            />

            <Box color="cyan" className="text-xs leading-relaxed">
              <span className="font-bold">결론:</span>{" "}
              블록체인 지갑의 KMS 키는 로테이션하지 않는다. 키 = 주소 = 자산이라 바꿀 수 없음.
              비활성 지갑은 잔액 0 확인 후 <span className="font-mono">ScheduleKeyDeletion</span>(7일 유예)으로 정리.
              Alias는 키에 사람이 읽기 쉬운 별칭을 붙이는 용도 (<span className="font-mono">alias/custody/user-123</span>).
            </Box>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
