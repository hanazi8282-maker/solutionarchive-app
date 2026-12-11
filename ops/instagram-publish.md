# Instagram 승인된 예약 발행기 (v71eu)

CLAUDE.md §10.1 "승인된 예약 발행"의 Instagram 예약기. 기본은 **꺼져 있다**(킬스위치 OFF = dry-run 만).

- 코드: `lib/instagram/publish.ts`(API 한 벌) · `scripts/instagram-publish.mjs`(큐 러너, 토큰을 읽는 유일한 파일) ·
  `scripts/instagram-insights.mjs`(24시간 성과, 읽기 전용) · 셀프테스트 `scripts/instagram-publish-selftest.mjs`(CI 배선)
- 로그인 방식: **Instagram API with Instagram Login**(graph.instagram.com, Instagram User 토큰). Facebook 페이지 연결이 필요 없다.

## 어떻게 도나

1. 러너가 큐의 세트 폴더를 이름순으로 본다.
2. 게시 조건(전부 맞아야 한다): `approved: true` · `approved_at` · `approved_hash` 일치 · 예약 시각 도달 ∧ 30분 이내 ·
   직전 게시 뒤 4시간 · 최근 24시간 게시 수 < 일일 상한(기본 1, `INSTAGRAM_DAILY_CAP` 로 최대 3) · Meta 24시간 한도 여유.
3. 게시: 세트를 `processing/` 으로 옮김 → JPEG 를 비공개 Supabase 버킷에 올리고 10분짜리 서명 URL → 자식 컨테이너 →
   FINISHED 대기 → 캐러셀 컨테이너 → 대기 → `media_publish` → 임시 이미지 삭제(성공·실패 모두).
4. 성공 → `done/<세트>/result.json`(media id·퍼머링크·시각, 비밀값 없음). 실패 → `failed/<세트>/reason.txt`, **재시도 안 함**,
   `ops/state/status-log-pending/` 에 상태 로그 파일(계정 경고·인증·게시 여부 확인 불가·24시간 내 API 오류 2회 이상만 `사람판단필요 true`).
   이 파일은 러너가 커밋하지 않는다 — 다음 세션이 Notion 에 올린다(§11-3).
5. 발행 응답이 모호(네트워크·5xx)하면 컨테이너 상태와 최근 게시물로 **이미 게시됐는지 먼저 확인**한다. 확실히 안 됐을 때만 한 번 더 누른다.
   확인이 안 되면 누르지 않고 `사람판단필요 true`.
6. 예약 시각에서 30분 넘게 지난 승인 세트는 `failed/` (`expired`). 게시하지 않는다.

## 킬스위치

`INSTAGRAM_PUBLISH_ENABLED=on` (정확히 소문자 `on`) 일 때만 실제로 게시한다. 그 밖의 값·미설정은 dry-run.
멈추려면 `.env.local` 에서 이 줄을 지우거나 `off` 로 바꾼다. `--dry-run` 은 `on` 이어도 네트워크를 쓰지 않는다.

## 폴더

```
C:\Users\DCU\Desktop\인스타납품-1024\_publish\
  queue\<세트>\01.jpg 02.jpg … post.json   ← 사람이 넣는다. queue 폴더는 러너가 만들지 않는다("queue missing")
  processing\  done\  failed\                ← 러너가 만든다
  state.json  insights-log.jsonl
```

큐 경로는 `--queue` 또는 `INSTAGRAM_QUEUE_DIR` 로 바꾼다. 이미지는 **JPEG 만**(FF D8 FF, MPO·JPS·PNG 거부), 2~10장,
캐러셀은 첫 장 비율로 잘린다(기본 1:1). 이미지는 리포에 커밋하지 않는다.

## post.json

```json
{
  "caption": "캡션 원문 (2200자 이하)",
  "scheduled_at": "2026-12-08T12:00:00+09:00",
  "approved": true,
  "approved_at": "2026-12-07T21:00:00+09:00",
  "approved_hash": "<node scripts/instagram-publish.mjs --hash <세트폴더> 출력>",
  "is_ai_generated": false
}
```

`approved_hash` = sha256(caption 원문 + 각 이미지 파일 sha256 hex 를 파일 이름순으로 이어 붙인 것). 승인 뒤 캡션이나
이미지가 한 바이트라도 바뀌면(추가·삭제 포함) 해시가 달라져 승인이 무효가 되고 게시하지 않는다.

## 명령

```
node scripts/instagram-publish.mjs --dry-run           # 보낼 요청을 그대로 출력(토큰·URL 가림), 네트워크 0
node scripts/instagram-publish.mjs --once              # 킬스위치 on 일 때 한 세트 처리
node scripts/instagram-publish.mjs --hash <세트폴더>
node scripts/instagram-publish.mjs --refresh-token     # 발급 24시간 뒤부터, .env.local 의 토큰 줄만 바꾼다. 출력은 "refreshed ok / N days left"
node scripts/instagram-insights.mjs                    # 게시 24시간 지난 done 세트의 reach·saved·comments·profile_visits·total_interactions
```

러너는 리포 루트 `.env.local` 을 읽는다(`INSTAGRAM_ENV_FILE` 로 바꿀 수 있다). 예약 실행(작업 스케줄러 등록)은 아직 없다 — 첫 게시 확인 뒤 정한다.

## [CC→남헌] 인스타 연결 순서

1. **Instagram 앱(휴대폰)** — 게시할 계정이 프로페셔널(비즈니스 또는 크리에이터) 계정인지 확인. 아니면 설정 → 계정 유형 및 도구 →
   프로페셔널 계정으로 전환. 계정은 **공개**여야 한다(문서: 토큰 발급 계정은 public).
2. **developers.facebook.com/apps** → `앱 만들기` → 사용 사례 `기타(Other)` → 앱 유형 **비즈니스(Business)** → 이름·연락 이메일 → 만들기.
   (기존 Threads 용 Meta 앱을 그대로 써도 되지만, 권한·심사를 섞지 않으려면 새 앱이 낫다.)
3. 앱 대시보드 → 제품 목록에서 **Instagram** → `설정(Set up)` → **API setup with Instagram login** 이 자동으로 붙는다.
4. 같은 화면 "Generate access tokens" → `Add account` → 게시할 인스타 계정으로 로그인해 연결.
   역할 초대 방식이면: 앱 역할(App Roles) → 역할 → **Instagram Testers** 에 계정 추가 → instagram.com(웹) → 설정 →
   **앱 및 웹사이트 → 테스터 초대** 에서 수락.
5. 토큰 생성 시 권한 `instagram_business_basic` + `instagram_business_content_publish` 체크(성과 수집까지 하려면
   `instagram_business_manage_insights` 도). 대시보드에서 만든 토큰이 단기 토큰이면 장기 토큰으로 교환:
   `GET https://graph.instagram.com/access_token?grant_type=ig_exchange_token&client_secret=<앱 시크릿>&access_token=<단기 토큰>`
   — 이 교환은 **PC 에서 직접** 하고 결과를 채팅에 붙이지 않는다.
6. 같은 화면에 보이는 **Instagram 사용자 ID**(또는 `GET https://graph.instagram.com/me?fields=user_id,username&access_token=…` 의 `user_id`).
7. PC 리포 루트 `.env.local` 에만 적는다(채팅·리포 금지):
   ```
   INSTAGRAM_USER_ID=...
   INSTAGRAM_ACCESS_TOKEN=...
   INSTAGRAM_APP_SECRET=...        # 5번 교환에만 필요. 러너는 쓰지 않는다
   ```
   스토리지용 `NEXT_PUBLIC_SUPABASE_URL` · `SUPABASE_SERVICE_ROLE_KEY` 도 같은 파일에 있어야 한다.
8. **Supabase 대시보드**(solutionarchive) → Storage → `New bucket` → 이름 `ig-staging` → **Public bucket 끔** → 만들기.
   SQL 로 하려면 SQL Editor 에서 한 줄: `insert into storage.buckets (id, name, public) values ('ig-staging', 'ig-staging', false);`
   러너는 버킷을 만들지 않는다.
9. 세트 하나를 큐에 넣고 `node scripts/instagram-publish.mjs --dry-run` → 요청 모양 확인.
10. dry-run 이 맞으면 `.env.local` 에 `INSTAGRAM_PUBLISH_ENABLED=on` 한 줄 → 첫 승인 세트 하나로 `--once`.
    첫 주는 하루 1건(`INSTAGRAM_DAILY_CAP` 미설정 = 1).

### App Review · Advanced Access (확인한 것 / 못 한 것)

- 확인(Meta 문서 "Create a Meta app for the Instagram API"): 앱은 Business 유형이어야 하고, "라이브 데이터 접근 전 App Review 완료가
  필요하다"고 적혀 있다. 앱 게시(Live)에는 비즈니스 인증(Business Verification)이 걸린 비즈니스 연결이 필요하다.
- 확인(Media Insights 문서): 성과 지표는 `instagram_business_manage_insights` 권한이 필요하다. 캐러셀 안의 개별 이미지에는 insights 가 없다.
- **확인 못 함**: 개발 모드 앱에서 **앱 역할이 있는 본인 계정**에 App Review 없이(Standard Access) 실제 게시가 되는지.
  Meta 의 일반 규칙상 Standard Access 는 앱 역할이 있는 계정 데이터에만 쓸 수 있어 본인 계정 게시는 가능할 것으로 보이지만,
  Instagram 문서에서 그 문장을 직접 찾지 못했다. 첫 `--once` 에서 권한 오류(#10·#200)가 나면 App Review 가 필요한 것이다 — 러너는
  그 실패를 `auth` 로 분류해 `사람판단필요 true` 로 남기고 재시도하지 않는다.

## Threads 미러 (v71ex)

- 켜기: `.env.local` 에 `THREADS_MIRROR_ENABLED=on`. 지우거나 off 면 인스타만 올린다.
- 대상·승인: 인스타 게시에 성공한 세트만, 1분 뒤. 인스타 실패면 올리지 않는다. 계정은 `THREADS_MIRROR_USERNAME`(기본 solution_arch_)과 `/me` 가 같아야 한다.
- 변환: 이미지 같은 순서, 해시태그만 있는 줄 삭제, 500자(이모지는 UTF-8 바이트) 초과 시 마지막 문단부터 삭제, 주제 태그 `창업`. 결과는 `threads.txt`(해시 대상 아님).
- 미리 보기: `node scripts/instagram-publish.mjs --threads-preview <세트폴더>` (네트워크 0).
- 기록: `done/<세트>/threads.json`, `state.json` 의 `threads[]`. 24시간 뒤 반응은 `threads_insights.json`(--once 실행이 함께 수집).
- 실패: 재시도 없음. `ops/state/status-log-pending/` 에 `사람판단필요 true` 파일이 남는다(다음 세션이 Notion 에 올린다). 상태 `unknown` 은 이미 올라갔는지 사람이 확인한다.
- 문서(posts.md·overview.md, 2026-12-11 확인): 캐러셀 2~20장, 본문 500자, 주제 태그 1개(1~50자, `.` `&` 불가), API 게시 24시간 250건.
  캐러셀 컨테이너의 `topic_tag` 적용은 문서에 명시가 없다 — 첫 게시에서 눈으로 확인한다.

## 클라우드 게시 (v71ey) — 노트북이 꺼져도 게시

- 실행: Vercel Cron 5분마다 `/api/instagram/cron/publish`, 토큰 갱신 주 1회 `/api/instagram/cron/refresh-token`.
  Vercel 인 이유: 이 앱이 이미 크론을 돌리고 있고 CRON_SECRET·Supabase 키가 거기 있다. GitHub Actions 스케줄은 1~3시간 밀려 ±30분을 못 지킨다.
- 상태: `public.ig_queue`, 이미지: 비공개 버킷 `ig-staging/queue/<uuid>/`, 게시 직전 서명 URL(10분), 끝나면 삭제.
- 규칙: PC 러너와 같은 `lib/instagram/rules.ts`. 간격·상한은 계정의 실제 게시물로 센다.
- 이중 게시 방지: 게시 전에 `queued → processing` 조건부 UPDATE 를 잡은 쪽만 올린다.
  PC 는 `cloud.json` 이 있는 세트를 건너뛰고, 예약 +10분에도 `queued` 면 같은 잠금을 잡고 예비로 올린다.
  클라우드 3회 연속 성공 뒤에는 예비를 끄려면 SA-InstagramPublish 작업을 업로드 전용으로 남긴다.
- 미리보기: `curl -H "Authorization: Bearer $CRON_SECRET" <앱 주소>/api/instagram/cron/publish?dry=1` — 쓰기 없음.
- 알림: 만료·실패·중단·Threads 실패는 Notion 일일 상태 로그 행 + 메일(Resend).

### 켜는 순서
1. 남헌: Vercel `solutionarch` → Settings → Environment Variables(Production)에 `INSTAGRAM_ACCESS_TOKEN`, `NOTION_API_TOKEN`, `RESEND_API_KEY`, `ALERT_EMAIL_TO` 입력.
   (Resend 에 인증 도메인이 없어 `onboarding@resend.dev` 발신 — 받는 주소는 Resend 계정 주인 메일만 된다.)
2. `INSTAGRAM_USER_ID`, `INSTAGRAM_DAILY_CAP=3`, `THREADS_MIRROR_ENABLED=on`, `INSTAGRAM_CLOUD_PUBLISH_ENABLED=on` 입력 뒤 재배포.
3. `?dry=1` 확인 → PC `.env.local` 에 `INSTAGRAM_CLOUD_UPLOAD=on` → 승인 세트가 올라간다(예약 시각 전 세트만).

### 끄기
Vercel 의 `INSTAGRAM_CLOUD_PUBLISH_ENABLED` 삭제 + PC 의 `INSTAGRAM_CLOUD_UPLOAD` 삭제. 이미 올린 세트는 `ig_queue.status='cancelled'` 로 바꾸고 세트 폴더의 `cloud.json` 을 지운다.
