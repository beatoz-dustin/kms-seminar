import S01 from "./S01";
import S02 from "./S02";
import S03 from "./S03";
import S04 from "./S04";
import S05 from "./S05";
import S06 from "./S06";
import S07 from "./S07";
import S08 from "./S08";
import S09 from "./S09";
import S10 from "./S10";
import S11 from "./S11";
import S12 from "./S12";
import S13 from "./S13";
import S14 from "./S14";
import S15 from "./S15";
import S16 from "./S16";
import S17 from "./S17";
import S18 from "./S18";
import S19 from "./S19";
import S20 from "./S20";
import S21 from "./S21";
import S22 from "./S22";
import S23 from "./S23";
import S24 from "./S24";
import S25 from "./S25";
import S26 from "./S26";
import S27 from "./S27";
import S28 from "./S28";
import S29 from "./S29";
import S30 from "./S30";
import S31 from "./S31";
import S32 from "./S32";
import S33 from "./S33";
import S34 from "./S34";
import S35 from "./S35";
import S36 from "./S36";

export const slides = [
  S01, S02, S03, S04, S05, S06, S07,
  S09,  // AWS KMS 내부 아키텍처 (이미지)
  S11,  // 우리 코드 아키텍처 (Hexagonal)
  S12,  // KMS API
  S13,  // 용어 1/2
  S14,  // 용어 2/2
  S15,  // r,s,v 구조
  S16,  // recid/v 복원
  S17,  // N이란
  S18,  // s 정규화
  S19,  // high-s 버그
  S33,  // DER 기초 — 비트, 부호, 00 패딩
  S20,  // DER 구조
  S21,  // DER 파싱 코드
  S22,  // 지갑 생성 플로우
  S23,  // 지갑 생성 코드
  S24,  // ETH 서명 플로우
  S26,  // 서명 전체 흐름 코드 (KMS→DER→s정규화→v복구→조립)
  S27,  // ETH vs BEATOZ
  S28,  // BEATOZ 서명 코드
  S32,  // 실제 전송 결과 (BEATOZ Scan 스크린샷)
  S29,  // 체인별 KMS 지원
  S30,  // MPC/TSS
  S34,  // KMS 운영 이슈 (레이턴시, 쓰로틀링, 캐싱)
  S35,  // KMS 보안 정책 (IAM, Key Rotation)
  S36,  // KMS 장애 대응
  S10,  // AWS KMS 비용 (부록)
  S31,  // 정리/Q&A
];
