"use client";

import SlideLayout from "@/components/ui/SlideLayout";

const sections = [
  { num: 0, title: "블록체인 서명 기초", desc: "해시, 공개키/개인키, 서명과 검증" },
  { num: 1, title: "왜 KMS를 쓰는가", desc: "개인키 보호의 핵심 문제" },
  { num: 2, title: "KMS 아키텍처", desc: "키 계층 구조, API" },
  { num: 3, title: "핵심 용어", desc: "secp256k1, ECDSA, DER, HSM, ARN, CMK" },
  { num: 4, title: "지갑 생성", desc: "서비스 구조, CreateKey → DER → JWK → 주소 파생" },
  { num: 5, title: "KMS 서명 과정", desc: "r/s/v, DER 파싱, s 정규화, 서명 코드" },
  { num: 6, title: "ETH vs BEATOZ", desc: "직렬화, 해시, v값 차이, 실제 전송 성공" },
  { num: 7, title: "체인별 지원 & 대안", desc: "Ed25519, MPC/TSS" },
  { num: 8, title: "KMS 운영 & 보안", desc: "레이턴시, 캐싱, IAM 권한 분리, 장애 대응" },
  { num: "A", title: "부록: AWS KMS 비용", desc: "키 보관료, API 비용, 비용 예시" },
];

export default function S02() {
  return (
    <SlideLayout title="목차">
      <div className="grid grid-cols-2 gap-x-12 gap-y-5">
        {sections.map((s) => (
          <div key={s.num} className="flex items-start gap-4">
            <span className="text-cyan-400 font-mono text-lg font-bold shrink-0 w-8 text-right">
              {s.num}
            </span>
            <div>
              <div className="text-white font-bold text-base">{s.title}</div>
              <div className="text-gray-400 text-sm mt-0.5">{s.desc}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 pt-4 border-t border-gray-800 text-gray-500 text-sm text-center">
        Total 33 slides
      </div>
    </SlideLayout>
  );
}
