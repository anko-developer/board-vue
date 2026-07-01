# 프로젝트 구조

## 기술 스택

| 분류 | 라이브러리 |
|------|-----------|
| 프레임워크 | Vue 3 (Composition API) |
| 언어 | TypeScript |
| 빌드 | Vite (rolldown-vite) |
| 스타일 | Tailwind CSS v4 |
| 상태 관리 | Pinia + pinia-plugin-persistedstate |
| 서버 상태 | TanStack Vue Query v5 |
| HTTP | Axios |
| 라우터 | Vue Router v4 |
| 에디터 | Tiptap v3 |
| 유효성 검사 | Zod |
| UI 컴포넌트 | Reka UI |
| 아이콘 | Lucide Vue |

---

## 디렉토리 구조

```
src/
├── api/                        # HTTP 클라이언트 설정
│   ├── client.ts               # Axios 인스턴스 (인터셉터, 토큰 갱신)
│   └── queryClient.ts          # TanStack Query 클라이언트 설정
│
├── components/                 # 재사용 컴포넌트
│   ├── BoardHeader.vue         # 게시판 상단 (제목, 글쓰기 버튼)
│   ├── BoardTable.vue          # 게시판 목록 테이블
│   ├── PasswordDialog.vue      # 비공개 글 비밀번호 확인 다이얼로그
│   ├── SearchBar.vue           # 검색 바
│   ├── WriteDialog.vue         # 글쓰기 다이얼로그
│   ├── editor/
│   │   └── RichTextEditor.vue  # Tiptap 기반 리치 텍스트 에디터
│   └── layouts/
│       ├── Header.vue          # 앱 헤더 (네비게이션)
│       ├── Footer.vue          # 앱 푸터
│       └── Layout.vue          # 인증된 페이지의 공통 레이아웃 래퍼
│
├── composables/                # Vue Query 훅 모음 (서버 상태 관리)
│   ├── auth/
│   │   └── useAuth.ts          # 로그인, 로그아웃, 토큰 갱신
│   ├── news/
│   │   ├── useNews.ts          # 뉴스 목록 조회, 작성, 삭제
│   │   └── useNewsDetail.ts    # 뉴스 상세, 수정, 비공개 처리
│   └── notice/
│       ├── useNotice.ts        # 공지 목록 조회, 작성, 삭제
│       └── useNoticeDetail.ts  # 공지 상세, 수정, 비공개 처리
│
├── constants/                  # 앱 전역 상수
│   ├── apiUrl.ts               # API 엔드포인트 기본 경로
│   ├── pagination.ts           # 페이지당 항목 수 등 페이지네이션 상수
│   └── search.ts               # 검색 옵션 타입 및 상수
│
├── pages/                      # 라우트 단위 페이지 컴포넌트
│   ├── login/
│   │   └── Login.vue           # 로그인 페이지
│   ├── main/
│   │   └── Main.vue            # 메인(홈) 페이지
│   ├── news/
│   │   ├── News.vue            # 뉴스 목록 페이지
│   │   ├── NewsDetail.vue      # 뉴스 상세 페이지
│   │   └── NewsEdit.vue        # 뉴스 수정 페이지
│   └── notice/
│       ├── Notice.vue          # 공지 목록 페이지
│       ├── NoticeDetail.vue    # 공지 상세 페이지
│       └── NoticeEdit.vue      # 공지 수정 페이지
│
├── router/
│   └── index.ts                # 라우트 정의 및 네비게이션 가드
│
├── schemas/
│   └── editForm.schema.ts      # Zod 기반 수정 폼 유효성 스키마
│
├── services/                   # API 호출 함수 모음 (순수 HTTP 통신)
│   ├── auth.service.ts         # 로그인, 로그아웃, 토큰 갱신, 회원가입
│   ├── news.service.ts         # 뉴스 CRUD, 비공개 처리
│   └── notice.service.ts       # 공지 CRUD, 비공개 처리
│
├── stores/                     # Pinia 전역 상태 (sessionStorage 영속)
│   ├── authStore.ts            # 인증 토큰, 역할, 로그인 상태
│   └── verifyPasswordStore.ts  # 비공개 글 비밀번호 인증 완료 목록
│
├── styles/
│   └── reset.css               # 전역 CSS 리셋
│
├── types/
│   └── boardInfo.d.ts          # 게시글 공통 타입 (BoardInfo)
│
├── App.vue                     # 루트 컴포넌트
├── index.css                   # Tailwind CSS 진입점
└── main.ts                     # 앱 진입점 (Vue, Pinia, Router, QueryClient 등록)
```

---

## 레이어 구조 및 데이터 흐름

```
pages (View)
  └─ composables (서버 상태 - Vue Query)
       └─ services (HTTP 통신 - Axios)
            └─ api/client.ts (Axios 인스턴스)

pages (View)
  └─ stores (클라이언트 상태 - Pinia)
```

| 레이어 | 역할 |
|--------|------|
| `pages` | 화면 렌더링, composable/store 조합 |
| `composables` | Vue Query로 서버 상태 캐싱 및 반응형 관리 |
| `services` | Axios를 통한 순수 API 호출 함수 |
| `stores` | 인증 토큰 등 클라이언트 전역 상태 |
| `components` | 도메인에 무관한 재사용 UI |
| `constants` | URL, 페이지네이션 등 앱 전역 상수 |

---

## 라우트 구조

```
/login                  → Login.vue              (인증 불필요)
/                       → Layout.vue             (인증 필요)
  /main                 → Main.vue
  /notice               → Notice.vue             (ROLE_ADMIN, ROLE_NOTICE_USER)
  /notice/:id           → NoticeDetail.vue       (ROLE_ADMIN, ROLE_NOTICE_USER)
  /notice/edit          → NoticeEdit.vue         (ROLE_ADMIN, ROLE_NOTICE_USER)
  /news                 → News.vue               (ROLE_ADMIN, ROLE_NEWS_USER)
  /news/:id             → NewsDetail.vue         (ROLE_ADMIN, ROLE_NEWS_USER)
  /news/edit            → NewsEdit.vue           (ROLE_ADMIN, ROLE_NEWS_USER)
```

- 미인증 상태에서 인증 필요 경로 접근 시 `/login` 으로 리다이렉트
- 권한 없는 역할로 접근 시 `/main` 으로 리다이렉트
- `ROLE_ADMIN` 은 모든 게시판에 접근 가능

---

## Axios 클라이언트 특이사항

- 요청 시 `Authorization: Bearer {accessToken}` 헤더 자동 주입
- 401 응답 시 refreshToken으로 accessToken 자동 갱신 후 원래 요청 재시도
- 갱신 요청 중 동시 401이 발생해도 단일 갱신 요청만 실행 (`refreshPromise` 싱글톤)
- 갱신 실패 시 인증 상태 초기화 후 `/login` 이동
