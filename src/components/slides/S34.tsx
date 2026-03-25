"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import Table from "@/components/ui/Table";
import CodeBlock from "@/components/ui/CodeBlock";
import { Box } from "@/components/ui/DiagramBox";

export default function S34() {
  return (
    <SlideLayout section="8. KMS 운영 & 보안" title="KMS 운영 이슈 — 레이턴시, 쓰로틀링, 캐싱">
      <div className="space-y-3">
        {/* Latency */}
        <Table
          headers={["KMS API", "관측 레이턴시", "용도"]}
          highlightCol={1}
          rows={[
            ["Sign (secp256k1)", "50~200ms", "매 서명마다 호출"],
            ["GetPublicKey", "5~50ms", "v 복구 시 호출 (공개키 불변)"],
            ["CreateKey", "200~500ms", "지갑 생성 시 1회"],
          ]}
        />
        <div className="border border-gray-600 bg-gray-800/60 rounded-lg px-3 py-2 text-xs text-gray-300">
          AWS는 API별 레이턴시 SLA를 공시하지 않음. 위 수치는 ap-northeast-2 기준 관측값.
        </div>

        {/* Throttling */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Box color="red" className="text-xs leading-relaxed">
              <span className="font-bold">비대칭 키 쓰로틀링: 500 RPS / 리전 / 계정</span>
              <p className="mt-1 text-gray-300">
                대칭 키는 5,500~10,000 RPS지만, ECC Sign 같은 비대칭 연산은 별도 서브 쿼터로{" "}
                <span className="text-red-400 font-bold">500 RPS</span>. 초과 시{" "}
                <span className="font-mono">ThrottlingException</span> 반환.
              </p>
              <p className="mt-1 text-gray-400">
                Service Quotas 콘솔에서 상향 요청 가능. 대규모 서비스는 멀티 리전/멀티 계정 고려.
              </p>
            </Box>
            <Box color="amber" className="text-xs leading-relaxed">
              <span className="font-bold">retry 전략:</span>{" "}
              현재 코드는 최대 3회 재시도 + exponential backoff. ThrottlingException에도 동일하게 동작.
            </Box>
          </div>

          {/* Caching */}
          <div className="space-y-2">
            <CodeBlock
              title="서명 결과 캐싱 (Redis)"
              lang="typescript"
              code={`// CachingKeySignerAdapter — 데코레이터 패턴
const cacheKey =
  \`signing:result:\${keyRef}:\${msgHash.hex}\`;

const cached = await redis.get(cacheKey);
if (cached) return cached;  // ← HIT

const sig = await kms.sign(keyRef, msgHash);
await redis.set(cacheKey, sig, TTL=3600);
return sig;`}
            />
            <Box color="green" className="text-xs leading-relaxed">
              <span className="font-bold">같은 (keyRef + messageHash) → 같은 서명 반환.</span>{" "}
              TX 재시도 시 KMS 재호출 없이 캐시에서 즉시 반환. TTL 1시간.
              지갑 SUSPENDED 시 <span className="font-mono">invalidateWallet()</span>로 캐시 무효화.
            </Box>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
