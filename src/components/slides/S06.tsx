"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";
import { Box } from "@/components/ui/DiagramBox";

export default function S06() {
  return (
    <SlideLayout title="왜 KMS를 쓰는가">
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

      <div className="mt-4 text-xs text-gray-400 leading-relaxed">
        <span className="text-amber-400 font-semibold">HSM 기반:</span> KMS
        내부는 HSM(Hardware Security Module) — 물리적으로 변조 불가능한 하드웨어
        칩. FIPS 140-2 Level 3 인증.
      </div>
    </SlideLayout>
  );
}
