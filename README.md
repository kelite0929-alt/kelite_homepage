# KELITE 멀티페이지 홈페이지 초안

## 시작 방법
`index.html`을 브라우저에서 열면 됩니다. 모든 HTML 파일과 `assets` 폴더를 같은 구조로 유지하세요.

## 주요 페이지
- index.html: 홈
- about.html: 회사소개
- programs.html: 교육과정 목록
- program-*.html: 교육과정 상세 4종
- system.html: KELITE 교육 시스템
- cases.html: 교육사례 목록
- case-*.html: 대표 사례 상세 3종
- insights.html / insight-detail.html: 인사이트
- contact.html: 교육문의
- privacy.html: 개인정보처리방침 초안

## NULL 토큰
`{{A}}`, `{{CASE-A}}`와 같은 값은 회사가 추가로 제공해야 하는 이미지, 성과, URL 또는 정책 문안입니다. 각 페이지 우측 하단의 `NULL 위치표` 버튼에서 설명을 확인할 수 있습니다.

## 실제 운영 전 필수 연결
1. `{{P}}`: 문의 폼 수신 서버 또는 CRM endpoint
2. `{{Q}}`: 개인정보처리방침 및 수집·이용 동의 문안
3. `{{R}}`: 사업자등록번호와 주소
4. `{{M}}`: 공식 로고
5. 이미지와 사례 상세 성과

## 디자인 가이드 적용 (2026-08-06)
- warm cream canvas `#faf9f5`
- coral primary CTA `#cc785c`
- dark editorial surface `#181715`
- Noto Serif KR display + Inter body
- 96px section rhythm, 12px content-card radius, minimal shadow
- mobile full-screen cream navigation
