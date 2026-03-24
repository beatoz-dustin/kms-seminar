"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";
import { Box } from "@/components/ui/DiagramBox";

export default function S35() {
  return (
    <SlideLayout title="KMS 보안 정책 — IAM 최소 권한 & Key Rotation">
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          {/* IAM Policy */}
          <div className="space-y-2">
            <CodeBlock
              title="Custody 서비스 IAM 정책 (최소 권한)"
              lang="json"
              code={`{
  "Effect": "Allow",
  "Action": [
    "kms:Sign",           // 서명
    "kms:GetPublicKey",   // 공개키 조회
    "kms:CreateKey",      // 지갑 생성
    "kms:CreateAlias",    // 키 별칭
    "kms:DescribeKey"     // 상태 확인
  ],
  "Resource": "arn:aws:kms:ap-northeast-2:
    061051252914:key/*",
  "Condition": {
    "StringEquals": {
      "kms:KeySpec": "ECC_SECG_P256K1"
    }
  }
}`}
            />
            <Box color="red" className="text-xs leading-relaxed">
              <span className="font-bold">절대 금지:</span>{" "}
              <span className="font-mono">kms:*</span> 와일드카드.{" "}
              <span className="font-mono">kms:ScheduleKeyDeletion</span>은 별도 관리자 역할에만 부여.
              키 삭제 = 자산 영구 손실.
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
              <span className="font-bold">대안:</span>{" "}
              키 자체는 로테이션하지 않고, Alias로 논리적 매핑만 관리.
              비활성 지갑은 <span className="font-mono">ScheduleKeyDeletion</span>(7일 유예)으로 정리.
              키 삭제 전 잔액 0 확인 필수.
            </Box>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
