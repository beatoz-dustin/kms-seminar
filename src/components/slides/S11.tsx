"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import { Box, Arrow } from "@/components/ui/DiagramBox";

export default function S11() {
  return (
    <SlideLayout
      title="서비스 전체 흐름"
      subtitle="Hexagonal Architecture (Ports & Adapters)"
    >
      {/* Architecture diagram */}
      <div className="space-y-3">
        {/* Application Layer */}
        <div>
          <div className="text-[11px] text-gray-500 uppercase tracking-wider mb-1.5 font-semibold">
            Application Layer
          </div>
          <div className="flex gap-4">
            <Box color="cyan" className="flex-1 text-center text-xs font-bold">
              WalletService
            </Box>
            <Box color="cyan" className="flex-1 text-center text-xs font-bold">
              SigningService
            </Box>
          </div>
        </div>

        <Arrow />

        {/* Ports */}
        <div>
          <div className="text-[11px] text-gray-500 uppercase tracking-wider mb-1.5 font-semibold">
            Ports (Interfaces)
          </div>
          <div className="grid grid-cols-4 gap-2">
            <Box color="gray" className="text-[11px] text-center font-mono">
              KEY_GENERATOR
              <br />_PORT
            </Box>
            <Box color="gray" className="text-[11px] text-center font-mono">
              KEY_SIGNER
              <br />_PORT
            </Box>
            <Box color="gray" className="text-[11px] text-center font-mono">
              WALLET_REPOSITORY
              <br />_PORT
            </Box>
            <Box color="gray" className="text-[11px] text-center font-mono">
              SIGNING_REQUEST
              <br />_REPOSITORY_PORT
            </Box>
          </div>
        </div>

        <Arrow />

        {/* Adapters */}
        <div>
          <div className="text-[11px] text-gray-500 uppercase tracking-wider mb-1.5 font-semibold">
            Adapters (Implementations)
          </div>
          <div className="grid grid-cols-4 gap-2">
            <Box color="green" className="text-[11px] text-center">
              KmsKeyGenerator
              <br />Adapter
            </Box>
            <div className="space-y-1">
              <Box color="green" className="text-[11px] text-center">
                KmsKeySigner
                <br />Adapter
              </Box>
              <Box color="amber" className="text-[11px] text-center">
                MockKeySigner
                <br />Adapter
              </Box>
            </div>
            <Box color="purple" className="text-[11px] text-center">
              PrismaWallet
              <br />RepositoryAdapter
            </Box>
            <Box color="purple" className="text-[11px] text-center">
              PrismaSigningRequest
              <br />RepositoryAdapter
            </Box>
          </div>
        </div>

        <Arrow />

        {/* External systems */}
        <div>
          <div className="text-[11px] text-gray-500 uppercase tracking-wider mb-1.5 font-semibold">
            External Systems
          </div>
          <div className="flex gap-4">
            <Box color="green" className="flex-1 text-center text-xs font-bold">
              AWS KMS (HSM)
            </Box>
            <Box color="purple" className="flex-1 text-center text-xs font-bold">
              PostgreSQL
            </Box>
          </div>
        </div>
      </div>

      {/* Advantages */}
      <div className="mt-4 grid grid-cols-3 gap-3">
        <Box color="cyan" className="text-[11px] leading-relaxed">
          <span className="font-bold">로컬 개발:</span>{" "}
          <span className="font-mono">USE_KMS=false</span> →
          MockKeySignerAdapter 자동 전환
        </Box>
        <Box color="cyan" className="text-[11px] leading-relaxed">
          <span className="font-bold">테스트:</span> KMS 호출 없이 단위 테스트
          가능
        </Box>
        <Box color="cyan" className="text-[11px] leading-relaxed">
          <span className="font-bold">확장:</span> HashiCorp Vault 등 전환 시
          Adapter만 교체
        </Box>
      </div>

      {/* State transitions */}
      <div className="mt-3 flex gap-4">
        <Box color="gray" className="flex-1 text-[11px]">
          <span className="font-bold text-white">SigningRequest:</span>{" "}
          <span className="text-amber-300">PENDING</span> →{" "}
          <span className="text-cyan-300">SIGNING</span> →{" "}
          <span className="text-green-300">SIGNED</span> |{" "}
          <span className="text-red-300">FAILED</span>
        </Box>
        <Box color="gray" className="flex-1 text-[11px]">
          <span className="font-bold text-white">Wallet:</span>{" "}
          <span className="text-amber-300">PENDING</span> →{" "}
          <span className="text-green-300">ACTIVE</span> →{" "}
          <span className="text-amber-300">SUSPENDED</span> |{" "}
          <span className="text-red-300">REVOKED</span>
        </Box>
      </div>
    </SlideLayout>
  );
}
