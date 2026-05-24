# Focus Board - Product Requirements Document

## 서비스 개요

**포커스 보드(Focus Board)**는 포모도로 기법과 할일 관리를 결합한 생산성 애플리케이션입니다. 사용자가 집중 세션을 기록하고, 할일을 체계적으로 관리하며, 자신의 생산성 통계를 실시간으로 확인할 수 있습니다.

- **슬러그**: focus-board
- **한국어 이름**: 포커스 보드
- **도메인**: 생산성 / 시간 관리
- **핵심 가치**: 포모도로 기법을 통한 집중력 향상 + 할일 추적 + 통계 대시보드

## 타겟 사용자 페르소나

### 페르소나 1: 직장인 유나 (35세)
- 소프트웨어 개발자
- 산만한 업무 환경에서 집중력 유지 어려움
- 매일 여러 프로젝트 사이를 오가며 스트레스 받음
- 해결책: 포모도로 세션으로 시간을 블록으로 나누어 관리하고, 진행 상황을 시각적으로 확인하고 싶음

### 페르소나 2: 학생 준호 (22세)
- 대학 학부생
- 시험 기간에 벼락치기 경향
- 공부 시간을 측정하고 싶으나, 휴대폰 때문에 산만해짐
- 해결책: 포모도로 타이머로 집중 구간을 강제하고, 주별 통계로 동기 부여 받고 싶음

## Must Have (MVP 1.0)

1. **포모도로 타이머**
   - 25분 포커스, 5분 숏브레이크, 15분 롱브레이크 사이클
   - 타이머 시작/일시정지/리셋 기능
   - 세션 완료 시 알림 (선택적)
   - 진행 상황 시각적 표시 (프로그레스 바)

2. **할일 목록(Todo List)**
   - 할일 추가 / 삭제
   - 할일별 예상 포모도로 개수 설정 (기본값 1)
   - 상태 관리: `todo` / `in_progress` / `done`
   - 완료된 포모도로 개수 기록

3. **기본 통계 대시보드**
   - 오늘 완료한 포모도로 개수
   - 이번 주 완료한 포모도로 개수
   - 진행 중인 작업 표시

## Should Have (Phase 2~3)

1. **타이머 확장 기능**
   - 맞춤 타이머 길이 설정
   - 환경 소음 추적 (선택적)
   - 타이머 연장 기능

2. **할일 관리 확장**
   - 할일 우선순위 (High/Medium/Low)
   - 카테고리 / 태그 (예: Work, Study, Personal)
   - 할일 수정 기능

3. **통계 확장**
   - 일주일 차트 (각 요일별 포모도로 개수)
   - 월간 통계
   - 포커스 시간 총합 계산 (포모도로 수 × 25분)

4. **기타 기능**
   - 다크 모드 지원
   - 알림 설정 (로컬 데스크톱 알림 또는 음향 알림)

## Could Have (향후 고려)

1. 클라우드 동기화 (Supabase)
2. 모바일 앱 (React Native)
3. 팀 공동 포더보드 (협업)
4. 음악/백그라운드 사운드 통합
5. 소셜 기능 (친구 추가, 주간 챌린지)

## 기술 스택

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (버튼, 카드, 입력, 배지, 프로그레스 바, 탭 등)
- **State Management**: React Hooks (useState, useEffect)

### Backend
- **Runtime**: Node.js (Next.js API Routes)
- **Database**: SQLite (better-sqlite3) + Drizzle ORM
- **Migrations**: drizzle-kit

### Development
- **Linter**: ESLint
- **Package Manager**: npm
- **Version Control**: Git / GitHub

### Production Consideration
- **환경 변수**: .env.local (데이터베이스 경로)
- **빌드**: `npm run build` (정적 파일 + API 라우트)
- **배포**: Vercel (권장) 또는 Docker 컨테이너화

## 데이터 모델 초안

### tasks 테이블
```typescript
{
  id: integer (PK, auto-increment)
  title: string (required)
  status: enum['todo', 'in_progress', 'done'] (default: 'todo')
  estimatedPomodoros: integer (기본값: 1)
  completedPomodoros: integer (완료한 포모도로 개수, 기본값: 0)
  createdAt: timestamp
}
```

### pomodoroSessions 테이블
```typescript
{
  id: integer (PK, auto-increment)
  taskId: integer (FK → tasks.id, nullable)
  type: enum['focus', 'short_break', 'long_break']
  durationMinutes: integer (실제 진행된 시간)
  completedAt: timestamp
}
```

### 데이터 흐름
1. 사용자가 할일 추가 → `tasks` 레코드 생성
2. 포모도로 세션 시작 → 카운트다운 진행
3. 세션 완료 → `pomodoroSessions` 기록, `tasks.completedPomodoros` +1
4. 통계 조회 → `pomodoroSessions` WHERE completedAt BETWEEN 오늘 시작~종료 GROUP BY type

## 비기능 요구사항

### Performance
- 페이지 로드 시간: < 2초
- API 응답 시간: < 100ms
- 동시 타이머 업데이트: 클라이언트 로컬 상태로 처리 (60fps 유지)

### Reliability
- 타이머 중단 후 자동 복구 (로컬 스토리지 또는 서버 상태 동기화)
- 데이터 손실 방지: 매 세션 완료 후 즉시 DB 저장

### Security
- 할일 데이터: 로컬 SQLite 저장 (프라이버시 우선)
- API 무인증 (초기, 향후 사용자 인증 추가)
- CSRF 방지: Next.js 기본 보안 활용

### Accessibility
- WCAG 2.1 AA 표준 준수
- 키보드 네비게이션 지원
- 스크린리더 호환성

### Usability
- 모바일 반응형 디자인 (375px ~ 1920px)
- 직관적인 UI (포모도로 타이머는 중앙에 크게 표시)
- 최소 3 클릭 규칙 (주요 기능은 3번 이내로 도달 가능)

## 성공 지표

1. **포모도로 세션 완료율**: 월간 100+ 세션
2. **할일 관리 효율성**: 사용자가 입력한 할일의 80% 이상 완료
3. **일일 활성 사용자(DAU)**: 1주 후 10+ 사용자
4. **기술 성숙도**: 빌드 성공 + 테스트 커버리지 80% 이상

## 릴리스 계획

- **v1.0 (MVP)**: 포모도로 타이머 + 기본 할일 관리 + 일일 통계
- **v1.1**: 주간 통계 + 카테고리 관리
- **v1.2**: 알림 + 다크 모드
- **v2.0**: 클라우드 동기화 (Supabase)
