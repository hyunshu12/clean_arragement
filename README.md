# 청소당번 랜덤 배정 웹앱

Next.js App Router 기반의 local-first 청소당번 랜덤 배정 웹앱입니다. 학생과 청소 역할을 직접 입력하고, 랜덤 배정을 생성한 뒤 수동 swap/move, 자동 저장, JSON import/export, CSV 다운로드, 인쇄용 보기까지 한 번에 처리할 수 있습니다.

## 프로젝트 개요

- `Next.js + TypeScript + React + Tailwind CSS`
- 서버 의존성을 최소화한 local-first 구조
- 브라우저 저장소 기반 자동 임시 저장
- JSON import/export와 CSV 다운로드 지원
- 배정 엔진, import 검증기, CSV 변환기 모두 순수 함수로 분리
- 랜덤 배정, import 검증, CSV export 테스트 포함

## 주요 기능

- 학생 목록 추가/수정/삭제
- 학생 일괄 입력과 선택 메모 지원
- 역할 목록 추가/수정/삭제
- 역할별 필요 인원 수 설정
- 활성 학생만 대상으로 랜덤 배정
- 남는 학생은 `미배정`, 부족한 역할은 `미충족 슬롯`으로 표시
- 수동 swap, 빈 슬롯 이동, 미배정으로 이동
- 최근 1단계 undo
- JSON 저장/불러오기
- CSV 다운로드
- 인쇄용 페이지
- 샘플 데이터 불러오기

## 폴더 구조

```text
/
├─ app/
│  ├─ layout.tsx
│  ├─ page.tsx
│  ├─ globals.css
│  ├─ print/page.tsx
│  └─ api/health/route.ts
├─ components/
├─ features/
├─ entities/
├─ lib/
├─ persistence/
├─ store/
├─ hooks/
├─ constants/
├─ public/
├─ tests/
├─ package.json
├─ tsconfig.json
├─ next.config.ts
└─ README.md
```

## 실행 방법

```bash
npm install
npm run dev
```

기본 개발 서버는 [http://localhost:3000](http://localhost:3000) 에서 확인할 수 있습니다.

## 빌드 방법

```bash
npm run build
npm run start
```

## 품질 확인

```bash
npm run lint
npm run typecheck
npm run test
```

배포 전 전체 검증은 아래 한 번으로 실행할 수 있습니다.

```bash
npm run verify
```

## Vercel 배포 방법

1. Git 저장소를 Vercel에 연결합니다.
2. Framework Preset은 `Next.js`를 사용합니다.
3. 환경변수는 1차 버전에서 필요하지 않습니다.
4. 배포 후 `/api/health` 경로로 간단한 헬스체크를 할 수 있습니다.
5. 프로덕션 URL을 메타데이터에 반영하려면 Vercel의 시스템 환경변수 `VERCEL_PROJECT_PRODUCTION_URL`을 그대로 사용할 수 있습니다.

## 배포 / 운영 최적화

- 외부 웹폰트 링크를 제거하고 시스템 폰트 스택으로 전환해 네트워크 의존성과 CSP 복잡도를 줄였습니다.
- 외부 아이콘 폰트 대신 SVG 아이콘 컴포넌트로 교체해 CSP 구성을 단순화했습니다.
- `next.config.ts`에서 `Content-Security-Policy`, `Referrer-Policy`, `Permissions-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Strict-Transport-Security` 등을 설정했습니다.
- `poweredByHeader: false`로 불필요한 응답 헤더를 제거했습니다.
- `app/robots.ts`, `app/sitemap.ts`, `app/manifest.ts`, `app/icon.svg`를 추가해 검색/설치/브랜딩 메타를 정리했습니다.
- `app/api/health/route.ts`는 `no-store` 응답 헤더와 `HEAD`를 함께 지원해 헬스체크용으로 더 안정적으로 동작합니다.
- `app/error.tsx`, `app/global-error.tsx`, `app/not-found.tsx`, `pages/_document.tsx`, `pages/_error.tsx`를 추가해 개발/배포 환경 모두에서 에러 복구 경로를 명시했습니다.
- 접근성 기준에 맞춰 skip link, `aria-live` 알림, 아이콘 버튼 `aria-label`, 폼 `name/autocomplete`를 보강했습니다.

## 데이터 구조 설명

### Student

```ts
type Student = {
  id: string;
  name: string;
  note?: string;
  isActive: boolean;
};
```

### Role

```ts
type Role = {
  id: string;
  name: string;
  requiredCount: number;
  note?: string;
};
```

### AssignmentResult

```ts
type AssignmentSlot = {
  id: string;
  roleId: string;
  assignedStudentId: string | null;
  order: number;
};

type AssignmentResult = {
  id: string;
  createdAt: string;
  slots: AssignmentSlot[];
  unassignedStudentIds: string[];
};
```

### AppDocument

```ts
type AppDocument = {
  version: number;
  savedAt: string;
  students: Student[];
  roles: Role[];
  currentAssignment: AssignmentResult | null;
};
```

## 배정 로직

- 역할의 `requiredCount` 합만큼 슬롯을 생성합니다.
- `isActive === true` 인 학생만 배정 대상입니다.
- 학생 목록을 셔플한 뒤 슬롯에 순차 배정합니다.
- 학생이 더 많으면 `unassignedStudentIds`에 저장합니다.
- 역할 수요가 더 많으면 남는 슬롯은 `assignedStudentId: null` 로 유지합니다.

## 샘플 데이터

앱 상단의 `샘플 데이터 불러오기` 버튼을 누르면 학생 6명, 역할 4개가 포함된 초기 예제가 로드됩니다.

## 추후 확장 포인트

- 날짜별 배정 이력 보관
- 특정 학생 제외
- 특정 역할 배정 금지 규칙
- 이전 배정과 중복 최소화
- 학급별 템플릿 저장
- 로그인 및 클라우드 동기화
- 교사용/학생용 화면 분리

## 참고

- 자동 저장은 `localStorage` 기반으로 동작합니다.
- JSON import 시 구조 검증 후 잘못된 문서는 거부합니다.
- CSV는 UTF-8 BOM을 포함해 Excel 호환성을 고려했습니다.
- Vercel 배포 시 별도 DB나 환경변수 없이도 동작합니다.
- Stitch 디자인 원본 hosted URL이 제공되면 UI를 해당 디자인에 맞춰 추가 정밀 조정하기 쉽도록 구조를 분리해 두었습니다.
