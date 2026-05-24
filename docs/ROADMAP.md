# Focus Board - Development Roadmap

## Sprint Timeline Overview

| Sprint | Focus | Duration | Target Date | Status |
|--------|-------|----------|-------------|--------|
| Sprint 0 | Project Setup & Foundation | 2 days | 2026-05-26 | In Progress |
| Sprint 1 | Core Pomodoro Timer | 3 days | 2026-05-29 | Planned |
| Sprint 2 | Task Management | 3 days | 2026-06-01 | Planned |
| Sprint 3 | Statistics & Dashboard | 3 days | 2026-06-04 | Planned |
| Sprint 4 | Polish & Performance | 2 days | 2026-06-06 | Planned |
| Sprint 5 | Testing & QA | 3 days | 2026-06-09 | Planned |
| Sprint 6 | Production Release | 2 days | 2026-06-11 | Planned |

---

## Sprint 0: Project Setup & Foundation (2026-05-24 ~ 2026-05-26)

### Objectives
- Next.js 15 프로젝트 초기화
- 데이터베이스 (SQLite + Drizzle ORM) 설정
- shadcn/ui 컴포넌트 라이브러리 통합
- 기본 페이지 레이아웃 구성
- GitHub 저장소 생성 및 초기 commit

### Tasks

#### Task 0.1: Next.js 프로젝트 생성
- [ ] `npx create-next-app@latest focus-board --typescript --tailwind --eslint --app --no-src-dir`
- [ ] 기본 구조 확인 (app/, lib/, public/ 디렉토리)
- [ ] TypeScript strict mode 활성화
- [ ] ESLint 설정 (next/recommended)

#### Task 0.2: 패키지 설치
- [ ] `npm install drizzle-orm better-sqlite3`
- [ ] `npm install -D drizzle-kit @types/better-sqlite3`
- [ ] `npm install class-variance-authority clsx tailwind-merge` (shadcn 의존성)
- [ ] 패키지 설치 검증: `npm list`

#### Task 0.3: shadcn/ui 초기화
- [ ] `npx shadcn@latest init -d`
- [ ] 컴포넌트 추가: button, card, input, label, badge, progress, separator, tabs
- [ ] 컴포넌트 경로 확인 (`components/ui/`)

#### Task 0.4: Drizzle ORM 스키마 작성
- [ ] `lib/db/schema.ts` 작성 (tasks + pomodoroSessions 테이블)
- [ ] `lib/db/index.ts` 작성 (DB 클라이언트 초기화)
- [ ] `drizzle.config.ts` 작성 (마이그레이션 설정)
- [ ] 마이그레이션 생성: `npx drizzle-kit generate`

#### Task 0.5: 기본 페이지 레이아웃
- [ ] `app/page.tsx` 작성 (메인 레이아웃)
- [ ] 타이머 섹션 (왼쪽) + 할일 목록 섹션 (오른쪽) 분할
- [ ] Tailwind 그리드 레이아웃 적용
- [ ] 반응형 디자인 (모바일 스택 레이아웃)

#### Task 0.6: 환경 변수 및 .gitignore
- [ ] `.env.example` 작성
- [ ] `.gitignore` 추가 (*.db, *.sqlite, .env.local)
- [ ] `tsconfig.json` 경로 별칭 확인 (@/*)

#### Task 0.7: 초기 빌드 및 GitHub 푸시
- [ ] `npm run build` 성공 확인
- [ ] `git init && git add . && git commit -m "feat: initial setup"`
- [ ] GitHub 저장소 생성 및 푸시
- [ ] 저장소 URL 기록

### Deliverables
- Next.js 프로젝트 구조
- Drizzle ORM 마이그레이션 파일 생성
- 초기 GitHub 커밋
- 빌드 성공 (0 오류)

---

## Sprint 1: Core Pomodoro Timer (2026-05-27 ~ 2026-05-29)

### Objectives
- 포모도로 타이머 메인 기능 구현
- 타이머 상태 관리 (React Hooks)
- 타이머 UI 컴포넌트 구성

### Tasks

#### Task 1.1: PomodoroTimer 컴포넌트
- [ ] `components/PomodoroTimer.tsx` 작성
  - useState: currentTime, timerMode (focus/short_break/long_break), isRunning
  - useEffect: 1초마다 카운트다운
  - 기본값: focus 25분, short_break 5분, long_break 15분
- [ ] 조건부 렌더링: 타이머 시작 전 (XX분 YY초) vs 진행 중
- [ ] 버튼 UI: 시작(Start), 일시정지(Pause), 리셋(Reset)

#### Task 1.2: 프로그레스 바
- [ ] Progress 컴포넌트 (shadcn/ui) 사용
- [ ] 남은 시간 비율로 진행률 계산
- [ ] 모드별 색상 구분 (포커스: 파랑, 쉬는시간: 초록, 롱브레이크: 주황)

#### Task 1.3: 타이머 완료 감지
- [ ] currentTime === 0 감지
- [ ] 완료 시 세션 기록 (DB에 저장, Task 1.4 완성 전 모의 데이터 사용)
- [ ] 다음 모드 자동 전환 (Focus → Short Break → Focus → ... → Long Break)
- [ ] 사이클 카운터: 4번째 세션 후 Long Break

#### Task 1.4: API Route (sessions)
- [ ] `app/api/sessions/route.ts` 작성
- [ ] POST: 포모도로 세션 기록
  ```
  Body: { taskId?, type: 'focus'|'short_break'|'long_break', durationMinutes: number }
  Response: { success: boolean, sessionId?: number }
  ```
- [ ] GET: 오늘/이번주 통계 조회 (Sprint 3에서 활용)
  ```
  Response: { today: number, thisWeek: number }
  ```

#### Task 1.5: 페이지 통합
- [ ] `app/page.tsx`에 PomodoroTimer 임포트
- [ ] 타이머 섹션 레이아웃 정렬
- [ ] 타이머 완료 시 알림 (콘솔 로그, 향후 브라우저 알림 추가)

### Testing
- [ ] 타이머 카운트다운 동작 확인
- [ ] 일시정지/재개 동작 확인
- [ ] 리셋 기능 동작 확인
- [ ] 모드 전환 확인 (Focus → Short Break → ...)

### Deliverables
- PomodoroTimer 컴포넌트 (완전 기능)
- sessions API 엔드포인트
- 타이머 완료 시 DB 기록 로직

---

## Sprint 2: Task Management (2026-05-30 ~ 2026-06-01)

### Objectives
- 할일 관리 기능 구현
- TaskList 컴포넌트
- 할일 API 엔드포인트

### Tasks

#### Task 2.1: TaskList 컴포넌트
- [ ] `components/TaskList.tsx` 작성
- [ ] 할일 목록 렌더링 (제목, 상태 뱃지, 포모도로 진행 상황)
- [ ] 상태별 시각적 구분 (todo: 회색, in_progress: 파랑, done: 초록)
- [ ] 할일 카드 레이아웃 (shadcn/ui Card 사용)

#### Task 2.2: 할일 추가 입력
- [ ] TaskList 내 입력 폼 추가
- [ ] 입력값: 제목, 예상 포모도로 개수 (숫자, 기본값 1)
- [ ] 추가 버튼 클릭 시 API POST 호출
- [ ] 입력 필드 초기화

#### Task 2.3: 할일 상태 변경
- [ ] 각 할일 카드에 상태 버튼 추가
- [ ] 클릭 시 상태 전환: todo → in_progress → done (또는 수동 선택)
- [ ] PATCH API 호출
- [ ] UI 실시간 업데이트

#### Task 2.4: 할일 삭제
- [ ] 각 할일 카드에 삭제 버튼 추가
- [ ] 삭제 확인 다이얼로그 (선택사항)
- [ ] DELETE API 호출

#### Task 2.5: API Routes (tasks)
- [ ] `app/api/tasks/route.ts`
  - GET: 모든 할일 조회 (상태별 정렬)
  - POST: 새 할일 생성
- [ ] `app/api/tasks/[id]/route.ts`
  - PATCH: 할일 상태/포모도로 개수 수정
  - DELETE: 할일 삭제

#### Task 2.6: 페이지 통합
- [ ] `app/page.tsx`에 TaskList 임포트
- [ ] 오른쪽 섹션에 배치
- [ ] 타이머와 할일 목록 데이터 연동 (진행 중 할일 선택 시 포모도로 시작 등)

### Testing
- [ ] 할일 생성 및 목록 표시 확인
- [ ] 상태 변경 동작 확인
- [ ] 할일 삭제 확인
- [ ] API 응답 시간 < 100ms

### Deliverables
- TaskList 컴포넌트
- tasks API 엔드포인트 (GET, POST, PATCH, DELETE)
- 타이머와 할일 목록 통합

---

## Sprint 3: Statistics & Dashboard (2026-06-02 ~ 2026-06-04)

### Objectives
- 통계 대시보드 구현
- StatsCard 컴포넌트
- 일주일 차트 (선택사항)

### Tasks

#### Task 3.1: 통계 API 확장
- [ ] `app/api/sessions/route.ts` GET 메서드 확장
- [ ] 쿼리 파라미터: startDate, endDate
- [ ] 응답: { today: number, thisWeek: number, totalFocusMinutes: number }
- [ ] 날짜별 포모도로 개수 배열 (차트용)

#### Task 3.2: StatsCard 컴포넌트
- [ ] `components/StatsCard.tsx` 작성
- [ ] 오늘 완료한 포모도로: XX개 (큰 텍스트)
- [ ] 이번 주 완료한 포모도로: XX개
- [ ] 총 포커스 시간: YY시간 ZZ분
- [ ] 진행 중인 작업: N개

#### Task 3.3: 주간 차트 (선택사항)
- [ ] recharts 또는 Chart.js 설치
- [ ] 막대 그래프: 요일별 포모도로 개수
- [ ] 주간 합계 표시
- [ ] 어제 대비 변화율 표시

#### Task 3.4: 페이지 레이아웃 조정
- [ ] `app/page.tsx` 상단에 StatsCard 배치
- [ ] 레이아웃: 통계 (상단) → 타이머(왼쪽) + 할일(오른쪽) (하단)
- [ ] 반응형 조정 (모바일: 스택)

#### Task 3.5: 데이터 새로고침
- [ ] 할일 또는 세션 변경 시 통계 자동 새로고침
- [ ] 또는 수동 새로고침 버튼 추가

### Testing
- [ ] 통계 계산 정확성 확인
- [ ] 일주일 데이터 표시 확인
- [ ] 차트 렌더링 확인

### Deliverables
- StatsCard 컴포넌트
- 통계 API 확장
- 대시보드 레이아웃 최종화

---

## Sprint 4: Polish & Performance (2026-06-05 ~ 2026-06-06)

### Objectives
- UI/UX 개선
- 성능 최적화
- 에러 처리 강화

### Tasks

#### Task 4.1: 타이머 사운드 알림
- [ ] 타이머 완료 시 경음 재생 (Web Audio API 또는 audio 태그)
- [ ] 알림 활성화/비활성화 설정

#### Task 4.2: 다크 모드 지원 (선택사항)
- [ ] next-themes 설치
- [ ] 시스템 다크 모드 자동 감지
- [ ] 테마 토글 버튼 추가

#### Task 4.3: 에러 처리 강화
- [ ] API 응답 에러 처리
- [ ] 사용자 친화적 에러 메시지
- [ ] 토스트 알림 (react-toastify 또는 Sonner) 추가 (선택사항)

#### Task 4.4: 성능 최적화
- [ ] Next.js 이미지 최적화 (Image 컴포넌트 사용, 해당시)
- [ ] 불필요한 리렌더링 최소화 (useMemo, useCallback)
- [ ] 번들 크기 분석 및 감소

#### Task 4.5: SEO & 메타데이터
- [ ] `app/layout.tsx` 메타데이터 설정
- [ ] 페이지 제목, 설명 추가
- [ ] Open Graph 메타태그 추가

### Testing
- [ ] Lighthouse 성능 점수 > 90
- [ ] 모바일 반응형 테스트
- [ ] 모든 API 응답 에러 케이스 확인

### Deliverables
- 개선된 UI/UX
- 성능 최적화 완료
- Lighthouse 보고서

---

## Sprint 5: Testing & QA (2026-06-07 ~ 2026-06-09)

### Objectives
- 단위 테스트, 통합 테스트, E2E 테스트 작성
- 테스트 커버리지 80% 이상 달성

### Tasks

#### Task 5.1: 단위 테스트 (Jest)
- [ ] PomodoroTimer 컴포넌트 테스트
  - 카운트다운 로직
  - 모드 전환 로직
  - 시작/일시정지/리셋
- [ ] TaskList 컴포넌트 테스트
  - 할일 렌더링
  - 상태 변경
  - 삭제 기능
- [ ] API 함수 테스트
  - 데이터 유효성 검증
  - 에러 처리

#### Task 5.2: 통합 테스트
- [ ] 타이머 → 세션 기록 흐름
- [ ] 할일 추가 → 포모도로 시작 → 완료 흐름
- [ ] 통계 계산 정확성

#### Task 5.3: E2E 테스트 (Playwright 또는 Cypress)
- [ ] 타이머 시작 → 완료 → 통계 업데이트 흐름
- [ ] 할일 생성 → 상태 변경 → 삭제 흐름
- [ ] 전체 사용자 여정

#### Task 5.4: 테스트 커버리지 리포트
- [ ] 커버리지 > 80% 달성
- [ ] 커버리지 리포트 생성 (`npm test -- --coverage`)
- [ ] 미커버 영역 식별 및 개선

### Testing
- [ ] 모든 테스트 통과 (100%)
- [ ] 커버리지 >= 80%

### Deliverables
- 단위 테스트 스위트
- 통합 테스트 스위트
- E2E 테스트 스위트
- 커버리지 리포트

---

## Sprint 6: Production Release (2026-06-10 ~ 2026-06-11)

### Objectives
- 최종 QA
- 배포 준비
- 문서화 완료

### Tasks

#### Task 6.1: 최종 QA
- [ ] 모든 기능 수동 테스트
- [ ] 모바일/데스크톱 브라우저 호환성 확인
- [ ] 성능 벤치마크 재확인

#### Task 6.2: 문서화
- [ ] README.md 작성 (설치, 실행, 빌드 방법)
- [ ] API 문서 (엔드포인트 명세)
- [ ] 사용자 가이드 (선택사항)

#### Task 6.3: 배포 준비
- [ ] 환경 변수 최종 확인
- [ ] 빌드 최적화 설정
- [ ] Vercel (또는 다른 호스팅) 배포 설정

#### Task 6.4: GitHub 최종 푸시
- [ ] 모든 변경사항 커밋
- [ ] v1.0.0 태그 생성
- [ ] GitHub Release 생성 (변경사항 요약)

#### Task 6.5: 로그 및 메트릭 기록
- [ ] `report_data/focus-board_log.json` 최종 업데이트
- [ ] challenges, solutions, github_url 기록
- [ ] 완료 날짜 기록

### Testing
- [ ] 프로덕션 빌드 성공 (`npm run build`)
- [ ] 프로덕션 모드 실행 확인 (`npm start`)

### Deliverables
- 프로덕션 배포
- 완성 문서
- GitHub v1.0.0 릴리스
- 최종 프로젝트 로그

---

## Risk Management

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|-----------|
| SQLite 마이그레이션 실패 | Medium | High | 마이그레이션 테스트 스크립트 준비 |
| 타이머 정확도 이슈 | Low | Medium | 브라우저 타이머 라이브러리 (date-fns) 활용 |
| 모바일 반응형 레이아웃 문제 | Medium | Medium | 조기 모바일 테스트 (Sprint 1) |
| 성능 저하 (대량 할일) | Low | Medium | 가상 스크롤링 또는 페이지네이션 추가 |
| 테스트 작성 지연 | Medium | Low | 테스트 템플릿 사전 준비 |

---

## Success Criteria

- [ ] 모든 Sprint 0~6 tasks 완료
- [ ] `npm run build` 성공 (0 오류)
- [ ] 테스트 커버리지 >= 80%
- [ ] Lighthouse 성능 점수 >= 90
- [ ] GitHub 저장소 공개
- [ ] 프로덕션 배포 완료
