/* =====================================================================
   Blue Team Quest Portfolio — App Logic & Weekly Data
   매주차가 끝날 때 ROADMAP_PHASES / TROUBLESHOOTING_LOGS만 갱신하면
   로드맵 진행률, GitHub 주차별 MD 링크, 로그 탭이 자동으로 반영됩니다.
   ===================================================================== */

const REPO_BASE = "https://github.com/Silverblond/blue-team-quest";

/* 1. 13주 로드맵 데이터 (주차 완료 시 status: "done" + docPath 연결) */
const ROADMAP_PHASES = [
  {
    phase: "Phase 1",
    title: "준비 · 격리 실습 랩 & 웹서버 기반 구축",
    checkpoint: "1주차 점검 (12/11)",
    deliverable: "산출물: Ubuntu 24.04 격리 랩 · GitHub 2개 저장소",
    weeks: [
      {
        week: 1,
        code: "WEEK 01",
        title: "Ubuntu 24.04 랩 구축 & Nginx 배포",
        desc: "VirtualBox Full Clone, NAT 127.0.0.1 포트 포워딩, OpenSSH·Nginx 구축 및 초기 포트폴리오 게시",
        status: "done",
        docPath: "week01/README.md",
      },
    ],
  },
  {
    phase: "Phase 2",
    title: "공격 대상 웹앱 · 취약점 및 공격 로그 확보",
    checkpoint: "1차 점검 · 1/9(금)",
    deliverable: "산출물: 취약점 웹앱 · 플래그 · 공격 로그",
    weeks: [
      {
        week: 2,
        code: "WEEK 02",
        title: "공격 대상 웹앱 기본 설계 및 구축",
        desc: "Ubuntu 24.04 랩 위 웹 애플리케이션 구현 및 기본 로깅 구조 세팅",
        status: "upcoming",
        docPath: "week02/README.md",
      },
      {
        week: 3,
        code: "WEEK 03",
        title: "의도적 취약점 & 플래그 배치",
        desc: "격리된 내부 랩 전용 취약점 시나리오 구현 및 검증",
        status: "upcoming",
        docPath: "week03/README.md",
      },
      {
        week: 4,
        code: "WEEK 04",
        title: "자체 공격 실습, 로그 확보 및 보안 점검",
        desc: "공격 흔적(로그) 수집 검증 및 1차 점검 정리",
        status: "upcoming",
        docPath: "week04/README.md",
      },
    ],
  },
  {
    phase: "Phase 3",
    title: "직접 만드는 SIEM · 수집부터 대시보드까지",
    checkpoint: "2차 점검 · 1/30(금)",
    deliverable: "산출물: 자체 SIEM 경보 · 정규화 로그",
    weeks: [
      {
        week: 5,
        code: "WEEK 05",
        title: "로그 수집 에이전트 구현",
        desc: "웹서버·시스템 로그를 실시간으로 수집·전송하는 에이전트 개발",
        status: "upcoming",
        docPath: "week05/README.md",
      },
      {
        week: 6,
        code: "WEEK 06",
        title: "로그 수집 서버 & 정규화 저장",
        desc: "수집 로그 파싱, 정규화 스키마 설계 및 저장소 구축",
        status: "upcoming",
        docPath: "week06/README.md",
      },
      {
        week: 7,
        code: "WEEK 07",
        title: "탐지 룰 엔진 구현",
        desc: "공격 시그니처 및 임계치 기반 탐지 규칙·경보 생성 로직 구현",
        status: "upcoming",
        docPath: "week07/README.md",
      },
      {
        week: 8,
        code: "WEEK 08",
        title: "보안 관제 대시보드 구현",
        desc: "로그 조회·경보 시각화 대시보드 완성 및 2차 점검",
        status: "upcoming",
        docPath: "week08/README.md",
      },
    ],
  },
  {
    phase: "Phase 4",
    title: "머신러닝 이상 탐지 · 데이터셋 학습 & SIEM 연동",
    checkpoint: "3차 점검 · 2/13(금)",
    deliverable: "산출물: 룰 + ML 결합 경보",
    weeks: [
      {
        week: 9,
        code: "WEEK 09",
        title: "정상·공격 로그 데이터셋 구성 & 모델 학습",
        desc: "수집된 랩 로그 기반 피처 추출 및 이상 탐지 모델 학습·평가",
        status: "upcoming",
        docPath: "week09/README.md",
      },
      {
        week: 10,
        code: "WEEK 10",
        title: "ML 추론 파이프라인 SIEM 연동",
        desc: "룰 기반 탐지와 ML 이상 점수를 결합한 경보 체계 검증 및 3차 점검",
        status: "upcoming",
        docPath: "week10/README.md",
      },
    ],
  },
  {
    phase: "Phase 5",
    title: "직접 만드는 SOAR · 플레이북 & 자동 대응",
    checkpoint: "통합 테스트",
    deliverable: "산출물: 자동 대응 기록 · 인시던트 케이스",
    weeks: [
      {
        week: 11,
        code: "WEEK 11",
        title: "대응 플레이북 & 자동 차단 구현",
        desc: "SIEM/ML 경보 수신 시 방화벽 차단 등 자동 대응 플레이북 실행",
        status: "upcoming",
        docPath: "week11/README.md",
      },
      {
        week: 12,
        code: "WEEK 12",
        title: "케이스 관리 & 대응 이력 추적",
        desc: "탐지 → 대응 → 종료까지 인시던트 라이프사이클 관리 기능 완성",
        status: "upcoming",
        docPath: "week12/README.md",
      },
    ],
  },
  {
    phase: "Phase 6",
    title: "완성 · 전체 통합 검증 & 포트폴리오 최종 공개",
    checkpoint: "최종 점검 · 3/5(금)",
    deliverable: "산출물: 완성 포트폴리오 · 전체 아키텍처 & 로그",
    weeks: [
      {
        week: 13,
        code: "WEEK 13",
        title: "전체 통합 리허설 및 최종 포트폴리오 공개",
        desc: "웹앱 → SIEM → ML → SOAR 전체 시나리오 검증 및 최종 문서화",
        status: "upcoming",
        docPath: "week13/README.md",
      },
    ],
  },
];

/* 2. 주차별 트러블슈팅 로그 데이터 (GitHub logs/*.md와 1:1 매핑) */
const TROUBLESHOOTING_LOGS = [
  {
    week: 1,
    date: "2026-12-10",
    category: "웹서버",
    title: "복제된 Ubuntu 24.04 VM에서 Nginx 실행 실패 (80번 포트 충돌)",
    problem:
      "기존 실습용 Ubuntu 24.04 VM을 Full Clone한 뒤 사전 포트 점검 없이 Nginx를 설치하자 nginx.service 기동에 실패했습니다.",
    evidence:
      'nginx: [emerg] bind() to 0.0.0.0:80 failed (98: Address already in use)\nss -tlnp | grep :80 → LISTEN *:80 users:(("apache2",pid=1024,...))',
    resolution:
      "복제 VM에 자동 실행 중이던 apache2를 systemctl stop + disable 처리한 뒤 nginx를 enable --now로 기동하고 127.0.0.1:8080 응답을 검증했습니다.",
    logPath: "logs/2026-12-10-02-nginx-port-80-conflict-apache2.md",
  },
  {
    week: 1,
    date: "2026-12-10",
    category: "네트워크",
    title: "VirtualBox 포트 포워딩 설정 시 IP와 포트 입력 칸 혼선",
    problem:
      "AI가 NAT 포트 포워딩 규칙을 127.0.0.1:2222처럼 축약 표기해 안내하면서 VirtualBox GUI의 호스트 IP 칸에 포트가 함께 입력되고 호스트 포트는 0으로 남았습니다.",
    evidence:
      "VirtualBox 포트 포워딩 규칙 UI 대조: [호스트 IP] 컬럼과 [호스트 포트] 컬럼이 분리되어 있으며 포트 값이 0으로 미지정 상태 확인",
    resolution:
      "호스트 IP(127.0.0.1)와 호스트 포트(2222, 8080)를 각각 분리 입력한 뒤 Windows 터미널에서 ssh <user>@127.0.0.1 -p 2222 접속으로 검증했습니다.",
    logPath: "logs/2026-12-10-01-virtualbox-port-forwarding-format.md",
  },
];

/* =====================================================================
   테마(Dark / Light) 전환 — SVG 아이콘 적용
   ===================================================================== */
const THEME_STORAGE_KEY = "btq-portfolio-theme";

const SUN_SVG = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path></svg>`;
const MOON_SVG = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;

function applyTheme(theme) {
  const normalized = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", normalized);

  const toggleBtn = document.getElementById("theme-toggle");
  if (toggleBtn) {
    const icon = toggleBtn.querySelector(".theme-icon");
    const label = toggleBtn.querySelector(".theme-label");
    if (normalized === "dark") {
      icon.innerHTML = SUN_SVG;
      label.textContent = "Light";
    } else {
      icon.innerHTML = MOON_SVG;
      label.textContent = "Dark";
    }
  }
}

function initTheme() {
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  applyTheme(saved || "dark");

  const toggleBtn = document.getElementById("theme-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      localStorage.setItem(THEME_STORAGE_KEY, next);
      applyTheme(next);
    });
  }
}

/* =====================================================================
   Bento 카드 미세 마우스 스포트라이트 효과
   ===================================================================== */
function initBentoSpotlight() {
  document.querySelectorAll(".bento-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });
}

/* =====================================================================
   탭 네비게이션 (URL 해시 동기화)
   ===================================================================== */
const VALID_TABS = ["home", "about", "project", "roadmap", "architecture", "logs"];

function activateTab(tabId, updateHash = true) {
  const target = VALID_TABS.includes(tabId) ? tabId : "home";

  document.querySelectorAll(".nav-tab").forEach((btn) => {
    const active = btn.dataset.tab === target;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("is-active", panel.id === `tab-${target}`);
  });

  if (updateHash && window.location.hash !== `#${target}`) {
    history.replaceState(null, "", `#${target}`);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function initTabs() {
  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => activateTab(btn.dataset.tab));
  });

  document.querySelectorAll("[data-tab-link]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      activateTab(el.dataset.tabLink);
    });
  });

  window.addEventListener("hashchange", () => {
    const hashTab = window.location.hash.replace("#", "");
    activateTab(hashTab || "home", false);
  });

  const initialTab = window.location.hash.replace("#", "") || "home";
  activateTab(initialTab, false);
}

/* =====================================================================
   로드맵 맵 렌더링
   ===================================================================== */
function renderRoadmap() {
  const container = document.getElementById("roadmap-map");
  if (!container) return;

  const allWeeks = ROADMAP_PHASES.flatMap((p) => p.weeks);
  const doneWeeks = allWeeks.filter((w) => w.status === "done").length;
  const pct = ((doneWeeks / allWeeks.length) * 100).toFixed(1);

  const progressText = document.getElementById("roadmap-progress-text");
  const progressFill = document.getElementById("roadmap-progress-fill");
  if (progressText) {
    progressText.textContent = `${doneWeeks} / ${allWeeks.length}주 완료 (${pct}%)`;
  }
  if (progressFill) {
    progressFill.style.width = `${pct}%`;
  }

  container.innerHTML = ROADMAP_PHASES.map((phase, idx) => {
    const phaseDone = phase.weeks.every((w) => w.status === "done");
    const phaseClass = phaseDone ? "phase-done" : "";
    const pinSymbol = phaseDone ? "✓" : String(idx + 1);

    const weeksHtml = phase.weeks
      .map((w) => {
        const isDone = w.status === "done";
        const isCurrent = w.status === "current";
        const url = `${REPO_BASE}/blob/main/${w.docPath}`;

        const inner = `
          <div>
            <div class="week-node-top">
              <span class="week-code">${w.code}</span>
              <span class="week-status-tag ${isDone ? "done" : "upcoming"}">
                ${isDone ? "완료" : isCurrent ? "진행 중" : "예정"}
              </span>
            </div>
            <div class="week-node-title">${w.title}</div>
            <p class="week-node-desc">${w.desc}</p>
          </div>
          <div class="week-node-foot">
            <span class="mono">${w.docPath}</span>
            <span>${isDone || isCurrent ? "GitHub MD 보기 ↗" : "작성 예정"}</span>
          </div>
        `;

        if (isDone || isCurrent) {
          return `
            <a
              class="week-node ${isDone ? "is-done" : ""}"
              href="${url}"
              target="_blank"
              rel="noopener noreferrer"
              title="${w.code} 정리 문서(${w.docPath}) 열기"
            >
              ${inner}
            </a>
          `;
        }

        return `<div class="week-node is-upcoming" aria-disabled="true">${inner}</div>`;
      })
      .join("");

    return `
      <article class="phase-block ${phaseClass}">
        <div class="phase-pin" aria-hidden="true">${pinSymbol}</div>
        <div class="phase-head">
          <div>
            <span class="${phaseDone ? "tag-emerald" : "tag-neutral"}">${phase.phase} · ${phase.checkpoint}</span>
            <h3>${phase.title}</h3>
          </div>
          <span class="phase-deliverable">${phase.deliverable}</span>
        </div>
        <div class="week-node-grid">
          ${weeksHtml}
        </div>
      </article>
    `;
  }).join("");
}

/* =====================================================================
   트러블슈팅 로그 렌더링 & 주차별 필터
   ===================================================================== */
let activeLogWeek = "all";

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderLogFilters() {
  const filterWrap = document.getElementById("log-filters");
  if (!filterWrap) return;

  const weeks = [...new Set(TROUBLESHOOTING_LOGS.map((l) => l.week))].sort((a, b) => a - b);

  const buttons = [
    { key: "all", label: `전체 (${TROUBLESHOOTING_LOGS.length})` },
    ...weeks.map((w) => ({
      key: String(w),
      label: `Week ${String(w).padStart(2, "0")} (${TROUBLESHOOTING_LOGS.filter((l) => l.week === w).length})`,
    })),
  ];

  filterWrap.innerHTML = buttons
    .map(
      (b) => `
      <button
        type="button"
        class="filter-btn ${activeLogWeek === b.key ? "is-active" : ""}"
        data-week-filter="${b.key}"
      >
        ${b.label}
      </button>
    `
    )
    .join("");

  filterWrap.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeLogWeek = btn.dataset.weekFilter;
      renderLogFilters();
      renderLogs();
    });
  });
}

function renderLogs() {
  const listWrap = document.getElementById("log-list");
  if (!listWrap) return;

  const countEl = document.getElementById("home-log-count");
  if (countEl) {
    countEl.textContent = String(TROUBLESHOOTING_LOGS.length);
  }

  const filtered =
    activeLogWeek === "all"
      ? TROUBLESHOOTING_LOGS
      : TROUBLESHOOTING_LOGS.filter((l) => String(l.week) === activeLogWeek);

  listWrap.innerHTML = filtered
    .map((log) => {
      const ghUrl = `${REPO_BASE}/blob/main/${log.logPath}`;
      const weekLabel = `WEEK ${String(log.week).padStart(2, "0")}`;
      const fileName = log.logPath.split("/").pop();

      return `
        <article class="bento-card log-card">
          <div>
            <div class="log-meta">
              <span class="tag-emerald">${weekLabel}</span>
              <span class="tag-neutral">${escapeHtml(log.category)}</span>
              <span class="log-date">${escapeHtml(log.date)}</span>
            </div>

            <h3 class="log-title">${escapeHtml(log.title)}</h3>

            <div class="log-rows">
              <div class="log-row">
                <span class="log-row-label">상황 · 문제</span>
                <p>${escapeHtml(log.problem)}</p>
              </div>

              <div class="log-row">
                <span class="log-row-label">직접 확인한 근거</span>
                <pre class="evidence-box">${escapeHtml(log.evidence)}</pre>
              </div>

              <div class="log-row">
                <span class="log-row-label">원인 및 해결 핵심</span>
                <p>${escapeHtml(log.resolution)}</p>
              </div>
            </div>
          </div>

          <div class="log-card-foot">
            <span class="log-file-name">${escapeHtml(fileName)}</span>
            <a
              href="${ghUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-surface"
            >
              GitHub 로그 전문 보기 ↗
            </a>
          </div>
        </article>
      `;
    })
    .join("");

  initBentoSpotlight();
}

/* =====================================================================
   초기화
   ===================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initTabs();
  renderRoadmap();
  renderLogFilters();
  renderLogs();
  initBentoSpotlight();
});
