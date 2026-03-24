"use client";

import { Box } from "@/components/ui/DiagramBox";

export default function S31() {
  return (
    <div className="slide-container w-full h-full flex flex-col items-center justify-center px-16 py-12 bg-gray-950">
      <h1 className="text-4xl font-bold text-white tracking-tight mb-10">
        정리
      </h1>

      <div className="grid grid-cols-2 gap-4 w-full max-w-3xl mb-8">
        <Box color="green" className="text-sm leading-relaxed">
          <span className="font-bold block mb-1">키 비노출 보장</span>
          개인키가 HSM 밖으로 절대 나오지 않음
        </Box>
        <Box color="green" className="text-sm leading-relaxed">
          <span className="font-bold block mb-1">완전한 감사 추적</span>
          AWS CloudTrail로 모든 서명 요청 기록
        </Box>
        <Box color="green" className="text-sm leading-relaxed">
          <span className="font-bold block mb-1">규제 대응 근거</span>
          FIPS 140-2 Level 3 인증 하드웨어
        </Box>
        <Box color="green" className="text-sm leading-relaxed">
          <span className="font-bold block mb-1">체인 확장성</span>
          secp256k1 기반 체인은 Adapter 추가만으로 지원
        </Box>
      </div>

      <Box color="amber" className="text-sm leading-relaxed w-full max-w-3xl mb-12">
        <span className="font-bold">다음 과제:</span> Ed25519 체인 확장 시 MPC/TSS 전략 수립
      </Box>

      <p className="text-5xl font-bold text-gray-600 tracking-widest">
        Q&A
      </p>
    </div>
  );
}
