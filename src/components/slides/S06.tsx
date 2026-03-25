"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";
import { Box } from "@/components/ui/DiagramBox";

export default function S06() {
  return (
    <SlideLayout section="1. 왜 KMS를 쓰는가" title="왜 KMS를 쓰는가">
      {/* Problem statement */}
      <Box color="red" className="text-sm mb-5 leading-relaxed">
        <span className="font-bold">문제:</span> 수탁 서비스는 고객의 개인키를
        대신 보관. 단 한 번이라도 평문 노출 → 모든 자산 탈취 가능.
      </Box>

      {/* Three danger approaches */}
      <div className="grid grid-cols-3 gap-4 mb-5">
        <Box color="red" className="text-xs leading-relaxed">
          <div className="font-bold mb-1">❌ DB 암호화 저장</div>
          암호화 키도 어딘가에 있어야 함
          <div className="text-red-400/70 mt-1">(키의 키 문제)</div>
        </Box>
        <Box color="red" className="text-xs leading-relaxed">
          <div className="font-bold mb-1">❌ 서버 메모리 로드</div>
          메모리 덤프 공격에 취약
          <div className="text-red-400/70 mt-1">(cold boot, /proc/mem)</div>
        </Box>
        <Box color="red" className="text-xs leading-relaxed">
          <div className="font-bold mb-1">❌ 파일 시스템 저장</div>
          서버 침해 시 즉시 노출
          <div className="text-red-400/70 mt-1">(SSH 탈취 → 키 파일 복사)</div>
        </Box>
      </div>

      {/* KMS solution */}
      <Box color="green" className="text-sm mb-5 font-bold text-center">
        ✅ KMS: 개인키가 절대 외부로 나오지 않는 환경
      </Box>

      {/* Comparison */}
      <CodeBlock
        lang="text"
        title="서명 방식 비교"
        code={`일반 서명 방식:
  서버 → 개인키 로드 → 서명 → 개인키 메모리에서 제거
  ⚠️  로드 순간 탈취 가능

KMS 방식:
  서버 → KMS에 "이 데이터 서명해줘" 요청 → KMS가 내부에서 서명 → 서명값만 반환
  ✅  개인키는 KMS 외부로 절대 나오지 않음`}
      />

      {/* Why not build it ourselves */}
      <div className="grid grid-cols-2 gap-3 mt-4">
        <Box color="amber" className="text-xs leading-relaxed">
          <span className="font-bold">직접 구축하면 안 되나?</span>
          <p className="mt-1 text-gray-300">
            HSM 장비 직접 구매/운영도 가능하지만: 장비 비용(수천만원), 이중화, 펌웨어 업데이트,
            물리 보안, 인증 갱신 모두 직접 해야 합니다.
            AWS는 이 모든 것을 $1/키/월로 제공합니다.
          </p>
        </Box>
        <Box color="green" className="text-xs leading-relaxed">
          <span className="font-bold">AWS KMS를 쓰는 진짜 이유</span>
          <div className="mt-1 text-gray-300 space-y-0.5">
            <p>• <span className="text-white font-semibold">FIPS 140-2 Level 3</span> — 미국 연방 정부의 암호화 모듈 보안 표준.
              Level 3은 물리적 침투 시도(드릴, 분해 등)를 감지하면 내부 키를 자동 삭제하는 등급입니다.
              Level 1(소프트웨어만), Level 2(봉인 씰) 대비 가장 높은 물리 보안 수준입니다.</p>
            <p>• <span className="text-white font-semibold">CloudTrail 감사</span> — 모든 API 호출 자동 기록. 누가, 언제, 어떤 키로 서명했는지 100% 추적</p>
            <p>• <span className="text-white font-semibold">규제 대응</span> — ISMS, 금융 감사 시 감사 로그가 핵심 증거</p>
            <p>• <span className="text-white font-semibold">SLA 99.999%</span> — 연간 다운타임 약 5분
              <span className="text-gray-500 ml-1">(99.9%=8시간46분 / 99.99%=52분 / 99.999%=5분)</span></p>
          </div>
        </Box>
      </div>
    </SlideLayout>
  );
}
