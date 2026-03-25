"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import { Box, Arrow } from "@/components/ui/DiagramBox";

export default function S05() {
  return (
    <SlideLayout section="0. 블록체인 서명 기초" title="서명과 검증 흐름">
      <div className="grid grid-cols-2 gap-8">
        {/* LEFT — Signing */}
        <div>
          <h3 className="text-cyan-400 font-bold text-sm mb-3 uppercase tracking-wider">
            서명 (Custody가 하는 것)
          </h3>
          <div className="space-y-1">
            <Box color="gray" className="text-xs">
              <span className="text-cyan-400 font-mono mr-2">1</span>
              호출자가 messageHash를 전달 (32바이트)
            </Box>
            <Arrow />
            <Box color="green" className="text-xs">
              <span className="text-cyan-400 font-mono mr-2">2</span>
              KMS: messageHash + 개인키 → ECDSA → DER 서명
            </Box>
            <Arrow />
            <Box color="green" className="text-xs">
              <span className="text-cyan-400 font-mono mr-2">3</span>
              DER 파싱 → s 정규화 → v 복구
            </Box>
            <Arrow />
            <Box color="cyan" className="text-xs">
              <span className="text-cyan-400 font-mono mr-2">4</span>
              <span className="font-mono">0x&#123;r&#125;&#123;s&#125;&#123;v&#125;</span> 서명값만 반환 (65바이트)
            </Box>
          </div>
          <h3 className="text-amber-400 font-bold text-sm mt-4 mb-2 uppercase tracking-wider text-[11px]">
            TX 조립 + 전송 (호출자가 하는 것)
          </h3>
          <div className="space-y-1">
            <Box color="amber" className="text-xs">
              <span className="text-amber-400 font-mono mr-2">5</span>
              서명을 TX에 삽입 → 체인에 broadcast
            </Box>
          </div>
        </div>

        {/* RIGHT — Verification */}
        <div>
          <h3 className="text-green-400 font-bold text-sm mb-3 uppercase tracking-wider">
            검증 (체인이 하는 것)
          </h3>
          <div className="space-y-1">
            <Box color="gray" className="text-xs">
              <span className="text-green-400 font-mono mr-2">1</span>
              트랜잭션 수신 (r, s, v 포함)
            </Box>
            <Arrow />
            <Box color="gray" className="text-xs">
              <span className="text-green-400 font-mono mr-2">2</span>
              r, s, v + messageHash → <span className="font-bold">공개키 복원</span>
            </Box>
            <Arrow />
            <Box color="gray" className="text-xs">
              <span className="text-green-400 font-mono mr-2">3</span>
              복원된 공개키 → 주소 계산
            </Box>
            <Arrow />
            <Box color="green" className="text-xs">
              <span className="text-green-400 font-mono mr-2">4</span>
              from 주소와 일치? → ✅ 유효 / ❌ 위조
            </Box>
          </div>
        </div>
      </div>

      {/* Callouts */}
      <div className="mt-5 space-y-3">
        <Box color="amber" className="text-xs leading-relaxed">
          <span className="font-bold">EIP-155:</span> 서명 대상에 chainId를 포함
          → 다른 체인에서 서명 재사용(Replay Attack) 불가. BEATOZ는 prefix
          문자열에 chainId 포함.
        </Box>
        <Box color="cyan" className="text-xs leading-relaxed">
          <span className="font-bold">핵심:</span> 체인은 개인키를 전혀
          모르지만, 서명값(r, s, v)만으로 수학적 검증 가능
        </Box>
      </div>
    </SlideLayout>
  );
}
