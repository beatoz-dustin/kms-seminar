"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";
import { Box, Arrow } from "@/components/ui/DiagramBox";

export default function S08() {
  return (
    <SlideLayout title="고아 키(Orphaned Key) 시나리오">
      {/* Problem description */}
      <p className="text-gray-300 text-sm mb-4 leading-relaxed">
        KMS 키 생성은 성공했지만 DB 저장에 실패하면, 아무도 참조하지 않는 KMS
        키가 남는다.
      </p>

      {/* Problem diagram */}
      <div className="flex items-center gap-3 mb-5">
        <Box color="green" className="text-xs shrink-0">
          <div className="font-bold">KMS CreateKey</div>
          <div className="text-green-400">✅ 성공</div>
        </Box>
        <Arrow direction="right" />
        <Box color="red" className="text-xs shrink-0">
          <div className="font-bold">DB INSERT</div>
          <div className="text-red-400">❌ 실패</div>
        </Box>
        <Arrow direction="right" />
        <Box color="amber" className="text-xs flex-1">
          <div className="font-bold mb-1">고아 키 발생</div>
          <div className="text-[11px]">
            keyReference를 에러 로그에 기록 → 운영팀이 KMS 콘솔에서 수동 삭제
          </div>
        </Box>
      </div>

      {/* Current handling */}
      <CodeBlock
        lang="text"
        title="현재 처리 흐름"
        code={`try {
  const keyRef = await kmsClient.createKey(params);   // ← 이 시점에 KMS에 키 생성됨
  await walletRepository.save({ keyRef, address });    // ← 여기서 실패하면?
} catch (error) {
  logger.error('Orphaned key detected', {              // ← 로그에 keyRef 기록
    keyReference: keyRef,                               //   운영팀이 수동으로 KMS 콘솔에서 삭제
    error: error.message,
  });
  throw error;
}`}
      />

      {/* Why acceptable */}
      <div className="mt-4">
        <Box color="amber" className="text-xs leading-relaxed">
          <div className="font-bold mb-2">왜 이 방식이 허용되는가</div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-1.5">
            <div>
              <span className="text-amber-400 font-semibold">발생 확률 극히 낮음</span>{" "}
              — DB INSERT 실패 자체가 드뭄
            </div>
            <div>
              <span className="text-amber-400 font-semibold">방치 비용이 작음</span>{" "}
              — $1/월/키
            </div>
            <div>
              <span className="text-amber-400 font-semibold">재시도 범위 제한</span>{" "}
              — KMS 호출 단계에만 재시도 적용
            </div>
            <div>
              <span className="text-amber-400 font-semibold">수동 관리</span> — 로그 기반
              모니터링으로 충분
            </div>
          </div>
        </Box>
      </div>

      {/* Why not 2PC */}
      <div className="mt-3">
        <Box color="gray" className="text-xs leading-relaxed">
          <span className="font-bold text-white">Two-phase commit를 안 쓰는 이유:</span>{" "}
          KMS는 트랜잭션 참여자가 아님 (rollback API 없음). Saga 패턴 도입 시
          복잡성 대비 이점이 낮음 — 고아 키 비용 &lt; 구현/운영 비용.
        </Box>
      </div>
    </SlideLayout>
  );
}
