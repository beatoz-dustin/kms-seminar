"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import { Box, Arrow } from "@/components/ui/DiagramBox";

export default function S22() {
  return (
    <SlideLayout section="4. 지갑 생성" title="지갑 생성 플로우">
      <div className="space-y-1">
        <Box color="gray" className="text-xs font-mono">
          <span className="text-cyan-400 font-bold">Client:</span>{" "}
          POST /api/v1/wallets/managed{" "}
          <span className="text-gray-500">
            {`{ chainType: "BEATOZ", ownerType: "USER", ... }`}
          </span>
        </Box>
        <Arrow />
        <Box color="gray" className="text-xs">
          <span className="text-cyan-400 font-mono">WalletController</span>
          .createManagedWallet()
        </Box>
        <Arrow />
        <Box color="gray" className="text-xs">
          <span className="text-cyan-400 font-mono">WalletService</span>
          .createManagedWallet()
        </Box>
        <Arrow />

        {/* Step 1 */}
        <Box color="gray" className="text-xs">
          <span className="text-amber-400 font-mono mr-2">1</span>
          <span className="font-mono">networkQuery.findAllActive()</span>
          <div className="text-gray-500 ml-6 mt-1">chainType 유효성 검증</div>
        </Box>
        <Arrow />

        {/* Step 2 */}
        <Box color="green" className="text-xs">
          <span className="text-amber-400 font-mono mr-2">2</span>
          <span className="font-mono">keyManager.generateKey()</span>
          <span className="text-gray-400 ml-2">← KmsKeyGeneratorAdapter</span>
          <div className="ml-6 mt-1.5 space-y-1 text-gray-300">
            <div>
              <span className="text-green-400 mr-1">├─</span>
              <span className="font-mono">CreateKeyCommand</span> → KMS에 secp256k1 키 생성 <span className="text-gray-500">(공개키는 반환하지 않음)</span>
            </div>
            <div>
              <span className="text-green-400 mr-1">├─</span>
              <span className="font-mono">CreateAliasCommand</span> → alias/custody/{"{label}"} 등록
            </div>
            <div>
              <span className="text-green-400 mr-1">├─</span>
              <span className="font-mono">GetPublicKeyCommand</span> → 공개키(DER) 조회
            </div>
            <div>
              <span className="text-green-400 mr-1">└─</span>
              DER → JWK → (x,y) → <span className="font-mono">0x04{"{x}{y}"}</span> →{" "}
              <span className="font-mono">ethers.computeAddress()</span>
            </div>
            <div className="text-gray-500 ml-6 text-[11px]">
              반환: {`{ keyReference: ARN, publicKey, address }`}
            </div>
          </div>
        </Box>
        <Arrow />

        {/* Step 3 */}
        <Box color="gray" className="text-xs">
          <span className="text-amber-400 font-mono mr-2">3</span>
          <span className="font-mono">Wallet.create()</span>
          <div className="text-gray-500 ml-6 mt-1">
            도메인 애그리게잇 생성 (즉시 ACTIVE 상태)
          </div>
        </Box>
        <Arrow />

        {/* Step 4 */}
        <Box color="gray" className="text-xs">
          <span className="text-amber-400 font-mono mr-2">4</span>
          <span className="font-mono">walletRepository.save()</span>
          <div className="text-gray-500 ml-6 mt-1">
            wallets + wallet_addresses 테이블 동시 저장
          </div>
        </Box>

        {/* Key point */}
        <div className="mt-3">
          <Box color="cyan" className="text-xs leading-relaxed">
            <span className="font-bold">핵심:</span> DB에는 ARN만 저장. 개인키는 HSM
            안에만 존재하고, 어떤 API로도 꺼낼 수 없다.
          </Box>
        </div>
      </div>
    </SlideLayout>
  );
}
