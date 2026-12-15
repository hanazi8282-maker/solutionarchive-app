# v71fd 단계 H — 새 소스 증분 수집 크론 정의(로컬 PC 전용, Windows 작업 스케줄러).
# 상태: 정의만, 미등록. 원문이 ~/sa-private/ground 에만 있어야 하므로 GitHub Actions 가 아니라 이 PC 에서 돈다.
# 등록(역할 세션 또는 남헌):  powershell -ExecutionPolicy Bypass -File ops\ground-collect-v71fd.ps1 -Register
# 해제:                      schtasks /Delete /TN "SA-ground-collect-v71fd" /F
# 한 번 실행:                 powershell -ExecutionPolicy Bypass -File ops\ground-collect-v71fd.ps1
param([switch]$Register)

$Repo = Split-Path -Parent $PSScriptRoot
# 막힌 소스(indiehackers·medium: 챌린지 403)는 넣지 않는다. 다시 넣으려면 _blocked.json 사유부터 본다.
$Sources = @('appmarketinglabo', 'zenn', 'v2ex', 'w2solo', 'devto', 'disquiet', 'goodui', 'outstanding')

if ($Register) {
  # 매일 04:17 (PC 현지 시각 = KST). 새벽 1회 배치(CLAUDE.md §2).
  schtasks /Create /TN "SA-ground-collect-v71fd" /SC DAILY /ST 04:17 /F `
    /TR "powershell -NoProfile -ExecutionPolicy Bypass -File `"$PSCommandPath`""
  exit $LASTEXITCODE
}

$Log = Join-Path $HOME 'sa-private\ground\_cron-v71fd.log'
foreach ($s in $Sources) {
  # 증분: 각 소스 폴더의 _state.json 이 이미 받은 글을 건너뛴다. _blocked.json 이 있으면 그 소스는 건너뛴다(사람이 지울 때까지).
  if (Test-Path (Join-Path $HOME "sa-private\ground\$s\_blocked.json")) { Add-Content $Log "$(Get-Date -Format o) skip $s (blocked)"; continue }
  Start-Process -NoNewWindow -FilePath node -ArgumentList @("$Repo\scripts\collect-ground-v71fd.mjs", '--source', $s, '--max', '200') `
    -RedirectStandardOutput "$HOME\sa-private\ground\$s\_cron.out" -RedirectStandardError "$HOME\sa-private\ground\$s\_cron.err"
}
