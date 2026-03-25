"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import Table from "@/components/ui/Table";
import { Box } from "@/components/ui/DiagramBox";

export default function S36() {
  return (
    <SlideLayout section="8. KMS 운영 & 보안" title="KMS 장애 대응 — 서비스 가용성 99.999%라도">
      <div className="space-y-3">
        <div className="text-sm text-gray-300 leading-relaxed">
          AWS KMS SLA는 <span className="text-green-400 font-bold">99.999% (5 nines)</span>.
          연간 다운타임 약 5분. 하지만 custody 서비스는 장애 시나리오를 반드시 대비해야 한다.
        </div>

        <Table
          headers={["장애 시나리오", "증상", "대응"]}
          highlightCol={0}
          rows={[
            [
              "KMS 일시 장애",
              "Sign → 타임아웃 / 5xx",
              "withRetry(3회, exponential backoff) → FAILED 상태 전환 → 클라이언트 재요청",
            ],
            [
              "키 비활성화 (Disabled)",
              "Sign → DisabledException",
              "즉시 FAILED. 재시도 무의미. 운영팀 알림 → KMS 콘솔에서 EnableKey",
            ],
            [
              "키 삭제 예약 (PendingDeletion)",
              "Sign → KMSInvalidStateException",
              "CancelKeyDeletion으로 복구 (7일 유예 기간 내). 유예 후 → 복구 불가",
            ],
            [
              "리전 장애",
              "모든 KMS API 실패",
              "다른 리전에 동일 키 없음 (HSM 격리). DR: 멀티 리전 키 또는 서비스 페일오버",
            ],
            [
              "ThrottlingException",
              "RPS 초과 (500 RPS)",
              "exponential backoff + jitter. 지속 시 Service Quotas 상향 요청",
            ],
          ]}
        />

        <div className="grid grid-cols-2 gap-3">
          <Box color="red" className="text-xs leading-relaxed">
            <span className="font-bold">키 삭제 = 자산 영구 손실</span>
            <p className="mt-1 text-gray-300">
              KMS 키가 삭제되면 해당 주소의 자산에 영영 접근할 수 없다.
              ScheduleKeyDeletion은 최소 7일 유예가 있지만, 유예 기간 이후 복구 방법은 없다.
              삭제 권한은 반드시 별도 관리자 역할에만 부여.
            </p>
          </Box>
          <Box color="green" className="text-xs leading-relaxed">
            <span className="font-bold">현재 아키텍처의 장점</span>
            <p className="mt-1 text-gray-300">
              비동기 서명 (202 + 폴링) 패턴이라 KMS 일시 장애가 HTTP 타임아웃으로 전파되지 않는다.
              PENDING → SIGNING → FAILED 전환 후 클라이언트가 재요청하면 캐시된 결과 반환 가능.
            </p>
          </Box>
        </div>

        <Box color="amber" className="text-xs leading-relaxed">
          <span className="font-bold">멀티 리전 키 (MRK):</span>{" "}
          AWS KMS는 비대칭 키에도 멀티 리전 복제를 지원한다.
          동일한 키 재료가 여러 리전에 존재하므로 리전 장애 시 다른 리전으로 페일오버 가능.
          단, 추가 비용 발생 (복제본당 $1/월).
        </Box>
      </div>
    </SlideLayout>
  );
}
