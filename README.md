# duleonduleon

취향에 맞는 산책 경로와 지난 기록을 살펴보는 모바일 웹 프로토타입이다. 표시 이름 ‘두런두런’은 임시다.

## 실행

Node.js 24와 npm 11 기준이다. 저장소 루트에서 다음 명령을 실행한다.

~~~sh
npm ci
npm run dev
~~~

[로컬 홈](http://localhost:3000)을 연다. npm run lint로 검사하고 npm run build 후 npm start로 운영 빌드를 실행한다. API 키나 환경 변수는 필요 없다.

## 구조

| 위치 | 역할 |
| --- | --- |
| src/app | 루트 레이아웃 및 /, /explore, /record, /my 페이지 |
| src/layouts · src/routes | 하단 탭과 경로 정의 |
| src/components | 경로 카드와 탐색 UI |
| src/types · src/data/common | 산책 타입과 교체 가능한 샘플 |
| src/state | 저장한 경로 ID 공유 |
| src/styles · public | 전역 스타일과 임시 삽화 |

## 알래말래븐에서 참고한 구조

초기 요구사항 문서의 Vite는 후속 인계 문서와 실제 package.json에서 Next.js 16으로 변경됐다. React 19, TypeScript, Tailwind CSS 4와 App Router를 따른다. 원본은 기능별 컴포넌트와 공통 요소를 조합하고 동적 상세 경로와 탭 노출 규칙을 분리한다. 여기서는 고정 경로 네 개와 Link, usePathname만 사용한다.

원본은 타입과 Mock을 분리하고 훅과 useSyncExternalStore로 화면 간 변경을 전달한다. 시연 계정은 sessionStorage에 유지하고 일부 활동은 localStorage에 기록한다. 이번에는 한 명의 예시 사용자와 React Context로 시작한다. 너비 600px, 높이 480px 이상에서는 스마트폰 목업 안에서 본문만 스크롤한다. 작은 화면에서는 목업을 숨긴다. 계정 선택은 생략했다.

원본은 기본 Next 설정과 Vercel 자동 배포를 사용한다. 이 프로젝트는 Next.js 서버 빌드까지 구성했다. 배포가 확정되면 별도 Vercel 프로젝트에서 저장소 루트와 Next.js 프리셋을 선택할 수 있다. 기존 배포와 연결하지 않는다.

홈 시안은 Figma 2055:678을 참고했다. 전용 스타일은 src/styles/home.module.css, 삽화와 아이콘은 public/img*.svg, 시간별 추천 코스는 src/data/common/walk.ts에서 관리한다.

## 산책 체험

홈 날씨는 src/data/common/weather.ts의 예시 값이다. 기기 위치 권한이나 외부 날씨 API를 사용하지 않는다.

홈에서 내 산책길 찾기 → 기분과 시간 선택 → 추천 코스 보기 → 산책 시작하기 → 카메라 아이콘으로 사진 찍기 또는 갤러리에서 사진 고르기(선택) → 산책 종료 → 내 지도에 남기기 순으로 확인한다. 사진 없이 예시 그림으로도 체험할 수 있다. 개인 사진은 브라우저에서 축소하고 메모리에만 보관한다. 기록과 사진은 새로고침하면 사라진다. 나의 지도에서 동네 산책과 나들이를 나눠 본다. WalkMap은 생성한 동네 삽화 위에 예시 경로를 그린다. 추천은 로컬 조건 매칭이며 AI 호출과 실시간 위치 추적은 없다.
산책 시작 시 경과 시간이 표시된다. 지도 위치는 예시이며 기록 요약에는 코스의 예상 시간이 사용된다.

코스 상세 문구와 발견 포인트는 src/data/common/courseDetails.ts에서 코스 ID별로 관리한다. 지도와 장소는 실제 길 안내용이 아니다.
