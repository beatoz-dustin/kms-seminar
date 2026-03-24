"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import { Box, Arrow } from "@/components/ui/DiagramBox";

export default function S05() {
  return (
    <SlideLayout title="서명과 검증 흐름">
      <div className="grid grid-cols-2 gap-8">
        {/* LEFT — Signing */}
        <div>
          <h3 className="text-cyan-400 font-bold text-sm mb-3 uppercase tracking-wider">
            서명 (우리가 하는 것)
          </h3>
          <div className="space-y-1">
            <Box color="gray" className="text-xs">
              <span className="text-cyan-400 font-mono mr-2">1</span>
              TX 데이터 (nonce, to, value, gas...)
            </Box>
            <Arrow />
            <Box color="gray" className="text-xs">
              <span className="text-cyan-400 font-mono mr-2">2</span>
              RLP 인코딩: [nonce, gasPrice, gasLimit, to, value, data, chainId, 0, 0]
              <div className="text-gray-500 mt-1 ml-5 text-[11px]">
                ← chainId, 0, 0은 EIP-155 임시값
              </div>
            </Box>
            <Arrow />
            <Box color="cyan" className="text-xs">
              <span className="text-cyan-400 font-mono mr-2">3</span>
              keccak256 → <span className="font-mono">messageHash</span> (32바이트)
            </Box>
            <Arrow />
            <Box color="green" className="text-xs">
              <span className="text-cyan-400 font-mono mr-2">4</span>
              KMS: messageHash + 개인키 → ECDSA → <span className="font-mono">r, s, v</span>
            </Box>
            <Arrow />
            <Box color="gray" className="text-xs">
              <span className="text-cyan-400 font-mono mr-2">5</span>
              서명 포함 TX 전송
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
