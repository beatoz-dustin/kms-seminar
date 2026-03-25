"use client";

import SlideLayout from "@/components/ui/SlideLayout";
import CodeBlock from "@/components/ui/CodeBlock";
import Table from "@/components/ui/Table";
import { Box } from "@/components/ui/DiagramBox";

export default function S03() {
  return (
    <SlideLayout section="0. 블록체인 서명 기초" title="해시(Hash)란">
      <p className="text-gray-300 text-base mb-5">
        <span className="text-white font-semibold">임의 길이 입력</span>을{" "}
        <span className="text-white font-semibold">고정 길이 출력</span>으로
        변환하는 단방향 함수
      </p>

      <CodeBlock
        lang="text"
        title="SHA-256 해시 예시"
        code={`입력: "안녕하세요"     → SHA256 → a3f1c2e8d7b6a594... (32바이트, 항상 64자리 hex)
입력: "안녕하세요!"    → SHA256 → 9b2e7f41c0d3856a... (완전히 다른 값)
입력: 1GB짜리 파일     → SHA256 → d4c8a10f7e293b51... (똑같이 32바이트)`}
      />

      <div className="mt-5">
        <Table
          headers={["특성", "설명"]}
          rows={[
            ["단방향", "해시값 → 원본 복원 불가. 해시값을 알아도 원본을 모름"],
            ["고정 길이", "입력이 1바이트든 1GB든 출력은 항상 32바이트"],
            ["눈사태 효과", "입력 1비트만 바뀌어도 해시값이 완전히 달라짐"],
          ]}
          highlightCol={0}
        />
      </div>

      <div className="mt-5">
        <Box color="amber" className="text-sm leading-relaxed">
          <span className="font-bold">왜 서명 전에 해시?</span> → KMS는
          32바이트만 받을 수 있어서, 트랜잭션 데이터(크기 제한 없음)를 해시로
          줄여서 전달한다. 이것이{" "}
          <span className="font-mono font-bold">DIGEST</span> 모드.
        </Box>
      </div>
    </SlideLayout>
  );
}
