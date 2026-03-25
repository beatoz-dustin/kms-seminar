"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";
import { Box } from "@/components/ui/DiagramBox";

export default function S28() {
  return (
    <SlideLayout section="6. ETH vs BEATOZ" title="BEATOZ 서명 — 핵심 코드">
      <div className="space-y-4">
        <CodeBlock
          title="BEATOZ 트랜잭션 서명 + 전송"
          lang="typescript"
          code={`// 1. Tendermint RPC로 nonce + chainId 조회
const nonce   = await beatozRpc.getAccount('0x52308c...').then(r => r.nonce);
const chainId = await beatozRpc.getChainId();  // "0xbea700"

// 2. Protobuf 트랜잭션 빌드
const trxProto = TrxProtoBuilder.buildTransferTrxProto({
  from:     '52308c9599648bf6f6fed2c6d632811645a7b0c1',  // 0x 없이
  to:       '929115c632812d8a7c74b4903655687baad57c55',
  amount:   '333',               // 단위: uBTZ
  gas:      100_000,
  gasPrice: '48000000000',       // 48 Gwei — BEATOZ 최소 가스 가격
  nonce,
});

// 3. RLP 인코딩 (서명 대상 직렬화 — Protobuf 아닌 RLP)
const rlpEncoded: Buffer = RlpUtils.encodeTrxProto(trxProto);

// 4. BEATOZ prefix + SHA256 → messageHash
const prefix = \`\\x19BEATOZ(\${chainId}) Signed Message:\\n\${rlpEncoded.length}\`;
const messageHash = createHash('sha256')
  .update(Buffer.concat([Buffer.from(prefix), rlpEncoded]))
  .digest();

// 5. KMS Sign (Ethereum과 동일)
const ecdsaSignature = await kmsKeySigner.sign(keyReference, messageHash);

// 6. v → recid 변환 (BEATOZ는 0/1 사용)
const sigHex = ecdsaSignature.slice(2);
const r     = Buffer.from(sigHex.slice(0, 64), 'hex');
const s     = Buffer.from(sigHex.slice(64, 128), 'hex');
const v     = parseInt(sigHex.slice(128), 16);
const recid = v - 27;  // 27→0, 28→1

// 7. sig 필드 세팅 (r + s + recid = 65바이트)
trxProto.sig = new Uint8Array(Buffer.concat([r, s, Buffer.from([recid])]));

// 8. Protobuf 인코딩 → base64 → 전송
const txBytes  = Buffer.from(TrxProtoUtils.encode(trxProto).finish());
const txBase64 = txBytes.toString('base64');
const result   = await beatozRpc.broadcastTxSync(txBase64);`}
        />

        <div className="grid grid-cols-2 gap-2">
          <Box color="amber" className="text-xs leading-relaxed">
            <span className="font-bold">1. SHA256:</span> Ethereum은 keccak256이지만 BEATOZ는 SHA256. 체인마다 해시 방법이 다르기 때문에 DIGEST 모드 사용
          </Box>
          <Box color="cyan" className="text-xs leading-relaxed">
            <span className="font-bold">2. prefix:</span> {'"\\x19BEATOZ({chainId})..."'} — Ethereum의 {'"\\x19Ethereum Signed Message:\\n{len}"'}과 동일한 패턴. chainId가 prefix에 포함되어 Replay Attack 방지
          </Box>
          <Box color="amber" className="text-xs leading-relaxed">
            <span className="font-bold">3. recid = v - 27:</span> BEATOZ SDK는 EVM 컨벤션(27/28) 대신 raw recid(0/1) 사용
          </Box>
          <Box color="green" className="text-xs leading-relaxed">
            <span className="font-bold">4. broadcastTxSync:</span> Tendermint RPC. Ethereum의 eth_sendRawTransaction(hex)와 달리 base64 인코딩된 Protobuf 전송
          </Box>
        </div>
      </div>
    </SlideLayout>
  );
}
