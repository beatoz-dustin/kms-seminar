"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";
import { Box, Arrow } from "@/components/ui/DiagramBox";

export default function S04() {
  return (
    <SlideLayout section="0. 블록체인 서명 기초" title="개인키 · 공개키">
      {/* Key pair boxes */}
      <div className="grid grid-cols-2 gap-6 mb-4">
        <Box color="red" className="text-sm">
          <div className="font-bold text-base mb-1">개인키 (d)</div>
          <div>32바이트 랜덤 정수. 절대 공개 불가.</div>
          <div className="font-mono text-xs mt-1 text-red-400/80">
            범위: 1 ~ fffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364140
          </div>
        </Box>
        <Box color="green" className="text-sm">
          <div className="font-bold text-base mb-1">공개키 (d×G)</div>
          <div>개인키로 계산한 타원곡선 위의 좌표 (x, y)</div>
          <div className="font-mono text-xs mt-1 text-green-400/80">
            비압축: 65바이트 (04 + x + y)
          </div>
        </Box>
      </div>

      {/* Direction explanation */}
      <div className="flex items-center gap-3 mb-4 text-sm">
        <div className="flex-1 text-center">
          <span className="text-red-300 font-semibold">개인키</span>
          <span className="text-gray-400 mx-2">→</span>
          <span className="text-green-300 font-semibold">공개키</span>
          <span className="text-gray-500 ml-2">: 타원곡선 스칼라 곱 (쉬움)</span>
        </div>
        <div className="text-gray-600">|</div>
        <div className="flex-1 text-center">
          <span className="text-green-300 font-semibold">공개키</span>
          <span className="text-gray-400 mx-2">→</span>
          <span className="text-red-300 font-semibold">개인키</span>
          <span className="text-gray-500 ml-2">: 이산로그 문제 (사실상 불가능)</span>
        </div>
      </div>

      {/* Generator point */}
      <CodeBlock
        lang="text"
        title="G (Generator Point) — secp256k1 고정 기준점"
        code={`G는 secp256k1 곡선 스펙에 하드코딩된 고정값
모든 secp256k1 체인(Bitcoin, Ethereum, BEATOZ)이 동일하게 사용

G.x = 79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798
G.y = 483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8`}
      />

      {/* Address derivation */}
      <div className="mt-4">
        <CodeBlock
          lang="text"
          title="공개키 → EVM 주소 파생"
          code={`비압축 공개키 (65바이트): 04 + x(32) + y(32)
    │ 04 prefix 제거
    ▼
x + y (64바이트)
    │ keccak256
    ▼
해시 결과 (32바이트)
    │ 마지막 20바이트 취함
    ▼
EVM 주소: 0x52308c9599648BF6f6fED2c6d632811645A7B0c1`}
        />
      </div>
    </SlideLayout>
  );
}
