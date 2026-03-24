"use client";

import SlideLayout from "@/components/ui/SlideLayout";

export default function S09() {
  return (
    <SlideLayout title="AWS KMS 내부 아키텍처">
      <div className="space-y-3">
        {/* Intro */}
        <div className="text-sm text-gray-300 leading-relaxed">
          KMS가 내부적으로 어떻게 동작하는지 이해해야 왜 개인키가 안전한지 알 수 있다.
          아래는 AWS 공식 문서의 아키텍처 다이어그램이다.
          핵심은 <span className="text-cyan-400 font-bold">HSM(Hardware Security Module)</span> — 개인키는 이 하드웨어 칩 안에서만 존재하고, 칩 밖으로 절대 나오지 않는다.
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* KMS Architecture Image */}
          <div className="space-y-2">
            <div className="rounded-lg border border-gray-700 overflow-hidden bg-white p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://docs.aws.amazon.com/images/kms/latest/cryptographic-details/images/KMS-Architecture.png"
                alt="AWS KMS Architecture - KMS hosts와 HSM 계층 구조"
                className="w-full h-auto"
              />
            </div>
            <div className="text-xs text-gray-500 text-center">
              출처: AWS KMS Cryptographic Details — 전체 아키텍처
            </div>
          </div>

          {/* Key Hierarchy Image */}
          <div className="space-y-2">
            <div className="rounded-lg border border-gray-700 overflow-hidden bg-white p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://docs.aws.amazon.com/images/kms/latest/cryptographic-details/images/CMK-Hierarchy.png"
                alt="AWS KMS Key Hierarchy - HSM 내부 키 계층"
                className="w-full h-auto"
              />
            </div>
            <div className="text-xs text-gray-500 text-center">
              출처: AWS KMS Cryptographic Details — 키 계층 구조
            </div>
          </div>
        </div>

        {/* Explanation boxes */}
        <div className="grid grid-cols-3 gap-3">
          <div className="border border-cyan-500/40 bg-cyan-950/30 rounded-lg px-4 py-2.5 text-xs text-gray-300 leading-relaxed">
            <span className="text-cyan-400 font-bold">HSM — 하드웨어 격리</span>
            <p className="mt-1">
              개인키는 HSM 칩 안에서 생성되고 칩 밖으로 절대 나오지 않는다.
              서명 연산도 칩 내부에서 수행. FIPS 140-2 Level 3 인증.
              물리적 분해 시도 시 내부 데이터 자동 삭제 (tamper-evident).
            </p>
          </div>
          <div className="border border-amber-500/40 bg-amber-950/30 rounded-lg px-4 py-2.5 text-xs text-gray-300 leading-relaxed">
            <span className="text-amber-400 font-bold">Key Policy — 접근 제어</span>
            <p className="mt-1">
              IAM 기반으로 누가 어떤 작업을 할 수 있는지 제어한다.
              우리 서비스에는 <code className="text-cyan-400">kms:Sign</code>,
              <code className="text-cyan-400"> kms:GetPublicKey</code>만 허용.
              키 삭제는 별도 관리자 권한 필요.
            </p>
          </div>
          <div className="border border-green-500/40 bg-green-950/30 rounded-lg px-4 py-2.5 text-xs text-gray-300 leading-relaxed">
            <span className="text-green-400 font-bold">CloudTrail — 감사 추적</span>
            <p className="mt-1">
              모든 KMS API 호출이 자동으로 CloudTrail에 기록된다.
              누가, 언제, 어떤 키로 서명을 요청했는지 100% 추적 가능.
              규제 대응(ISMS, 금융 감사)의 핵심 근거.
            </p>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
