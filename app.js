document.addEventListener('DOMContentLoaded', () => {
  initPortalPage();
  initInfoPage();
});

function initPortalPage() {
  const portalTimerEl = document.getElementById('portal-timer');
  if (!portalTimerEl) return;

  // 1. Session Countdown Timer
  let remainingSec = 29 * 60 + 53;
  const formatHms = (sec) => {
    const h = String(Math.floor(sec / 3600)).padStart(2, '0');
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  setInterval(() => {
    if (remainingSec > 0) remainingSec--;
    portalTimerEl.textContent = formatHms(remainingSec);
  }, 1000);

  document.getElementById('portal-extend-btn')?.addEventListener('click', () => {
    remainingSec = 30 * 60;
    portalTimerEl.textContent = formatHms(remainingSec);
    alert('세션이 30분으로 연장되었습니다.');
  });

  // 2. Credit Chart / Table Toggle
  const chartBtn = document.getElementById('credit-chart-btn');
  const listBtn = document.getElementById('credit-list-btn');
  const chartView = document.getElementById('credit-chart-view');
  const tableView = document.getElementById('credit-table-view');

  chartBtn?.addEventListener('click', () => {
    chartBtn.classList.add('active');
    listBtn.classList.remove('active');
    chartView.style.display = 'flex';
    tableView.style.display = 'none';
  });

  listBtn?.addEventListener('click', () => {
    listBtn.classList.add('active');
    chartBtn.classList.remove('active');
    chartView.style.display = 'none';
    tableView.style.display = 'table';
  });

  // 3. Notice Category Tabs
  const noticeData = {
    일반: [
      { title: '[2027학년도 1학기 학생생활관(M) 재학생 ...', date: '2026.12.21' },
      { title: '[국제어학원]2026-동계 원어민 집중영어...', date: '2026.12.18' },
      { title: '[인문사회융합인재양성사업단] 2026년 H...', date: '2026.12.17' },
      { title: '[제2학생생활관] 2027학년도 1학기 재학...', date: '2026.12.17' },
      { title: '[국제어학원] 2026학년도 겨울학기 공인어...', date: '2026.12.11' },
    ],
    뉴스: [
      { title: '가천대, 2026 AI·SW 산학협력 성과발표회 개최', date: '2026.12.20' },
      { title: '컴퓨터공학부 학생팀, 전국 SW 경진대회 대상', date: '2026.12.15' },
      { title: '가천대 중앙도서관 겨울방학 특별 개관 안내', date: '2026.12.10' },
    ],
    학사: [
      { title: '2026학년도 2학기 성적 열람 및 이의신청 안내', date: '2026.12.22' },
      { title: '2027학년도 1학기 복학 및 휴학 신청 일정 공고', date: '2026.12.18' },
      { title: '2026학년도 동계 계절수업 수강료 납부 안내', date: '2026.12.12' },
    ],
    장학: [
      { title: '2027학년도 1학기 국가장학금 1차 신청 안내', date: '2026.12.19' },
      { title: '2026-2학기 교내 성적우수장학금 선발 기준', date: '2026.12.14' },
    ],
    학생: [
      { title: '동계방학 중 교내 셔틀버스 운행 시간표 변경', date: '2026.12.21' },
      { title: '학생증 모바일 재발급 시스템 점검 안내', date: '2026.12.16' },
    ],
    취업: [
      { title: '[대학일자리플러스센터] 동계 직무부트캠프 모집', date: '2026.12.20' },
      { title: '2026 하반기 IT 기업 현직자 멘토링 특강', date: '2026.12.11' },
    ],
    채용: [
      { title: '[채용연계] 2027 상반기 SW 개발 인턴십 추천채용', date: '2026.12.19' },
      { title: '가천대학교 산학협력단 연구원 채용 공고', date: '2026.12.13' },
    ],
  };

  const noticeListEl = document.getElementById('notice-list');
  const renderNotices = (cat) => {
    const items = noticeData[cat] || noticeData['일반'];
    noticeListEl.innerHTML = items
      .map(
        (item) => `
      <li>
        <a href="#notice" class="bullet-item-link">
          <span class="green-circle"></span>
          <span>${item.title}</span>
        </a>
        <span class="item-date">${item.date}</span>
      </li>`
      )
      .join('');
  };
  renderNotices('일반');

  document.querySelectorAll('#notice-tabs .notice-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#notice-tabs .notice-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderNotices(btn.dataset.cat);
    });
  });

  // 4. Academic Schedule Navigation
  const schedules = {
    '2026.11': [
      '[11.02~11.06] 2학기 중간고사 성적 입력',
      '[11.16~11.20] 동계 계절수업 수요조사',
      '[11.25] 가천대 개교기념 행사',
    ],
    '2026.12': [
      '[12.08~12.14] 기말고사',
      '[12.15~12.21] 보강기간',
      '[12.21~12.31] 재입학 신청기간',
      '[12.22] 동계방학',
      '[12.22~02.26] 미등록 휴학기간',
    ],
    '2027.01': [
      '[01.04~01.08] 2026-2학기 확정 성적 공시',
      '[01.18~01.29] 2027-1학기 복학 신청',
      '[01.25~01.29] 예비수강신청(장바구니)',
    ],
  };
  const monthKeys = ['2026.11', '2026.12', '2027.01'];
  let monthIdx = 1;
  const schedListEl = document.getElementById('schedule-list');
  const schedMonthLabel = document.getElementById('sched-month-label');

  const renderSchedule = () => {
    const key = monthKeys[monthIdx];
    schedMonthLabel.textContent = key;
    schedListEl.innerHTML = schedules[key]
      .map(
        (txt) => `
      <li>
        <span class="bullet-item-link schedule-text">
          <span class="green-circle"></span>
          <span>${txt}</span>
        </span>
      </li>`
      )
      .join('');
  };
  renderSchedule();

  document.getElementById('sched-prev-btn')?.addEventListener('click', () => {
    if (monthIdx > 0) {
      monthIdx--;
      renderSchedule();
    }
  });
  document.getElementById('sched-next-btn')?.addEventListener('click', () => {
    if (monthIdx < monthKeys.length - 1) {
      monthIdx++;
      renderSchedule();
    }
  });

  // 5. Curriculum Grade Tabs
  document.querySelectorAll('#curriculum-tabs .grade-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('#curriculum-tabs .grade-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  // 6. Campus Toggle (글로벌 <-> 메디컬)
  const campusToggle = document.getElementById('campus-toggle');
  const campusLabel = document.getElementById('campus-label');
  campusToggle?.addEventListener('click', () => {
    campusLabel.textContent = campusLabel.textContent === '글로벌' ? '메디컬' : '글로벌';
  });

  // 7. Portlet Close & Restore
  document.querySelectorAll('.portlet-close').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.portlet-card');
      if (card) card.style.display = 'none';
    });
  });

  document.getElementById('portlet-settings-btn')?.addEventListener('click', () => {
    document.querySelectorAll('.portlet-card').forEach((card) => {
      card.style.display = 'flex';
    });
  });

  // 8. Alert Ticker Pause
  const pauseBtn = document.getElementById('alert-pause-btn');
  pauseBtn?.addEventListener('click', () => {
    pauseBtn.textContent = pauseBtn.textContent === '||' ? '▶' : '||';
  });
}

function initInfoPage() {
  const infoTimerEl = document.getElementById('info-timer');
  if (!infoTimerEl) return;

  // 1. Session Timer
  let secLeft = 29 * 60 + 39;
  const formatKo = (s) => `${Math.floor(s / 60)}분 ${String(s % 60).padStart(2, '0')}초`;
  setInterval(() => {
    if (secLeft > 0) secLeft--;
    infoTimerEl.textContent = formatKo(secLeft);
  }, 1000);

  document.getElementById('info-extend-btn')?.addEventListener('click', () => {
    secLeft = 30 * 60;
    infoTimerEl.textContent = formatKo(secLeft);
  });

  document.getElementById('info-logout-btn')?.addEventListener('click', () => {
    window.location.href = 'index.html';
  });

  // 2. Sidebar Accordion
  document.querySelectorAll('.menu-group-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.dataset.group;
      const list = document.querySelector(`[data-group-list="${group}"]`);
      if (!list) return;
      const isOpen = list.classList.toggle('open');
      const arrow = btn.querySelector('span');
      if (arrow) arrow.textContent = isOpen ? '⌄' : '›';
    });
  });

  // 3. Sidebar Menu Search
  document.getElementById('menu-search-input')?.addEventListener('input', (e) => {
    const q = e.target.value.trim();
    document.querySelectorAll('.menu-leaf-item').forEach((item) => {
      item.style.display = !q || item.textContent.includes(q) ? 'block' : 'none';
    });
  });

  // 4. MDI Tabs & Screen Switching
  const activateTab = (tabId) => {
    document.querySelectorAll('.mdi-tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.tab === tabId);
    });
    document.querySelectorAll('.info-screen').forEach((s) => {
      s.classList.toggle('active', s.id === `screen-${tabId}`);
    });
    document.querySelectorAll('.menu-leaf-item[data-open-tab]').forEach((item) => {
      item.classList.toggle('active', item.dataset.openTab === tabId);
    });
  };

  document.querySelectorAll('.mdi-tab').forEach((tab) => {
    tab.addEventListener('click', (e) => {
      if (e.target.classList.contains('mdi-tab-close')) return;
      activateTab(tab.dataset.tab);
    });
  });

  document.querySelectorAll('.mdi-tab-close').forEach((closeBtn) => {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const tabId = closeBtn.dataset.closeTab;
      const tabEl = document.querySelector(`.mdi-tab[data-tab="${tabId}"]`);
      if (!tabEl) return;
      const wasActive = tabEl.classList.contains('active');
      tabEl.style.display = 'none';
      if (wasActive) {
        const nextVisible = Array.from(document.querySelectorAll('.mdi-tab')).find(
          (t) => t.style.display !== 'none'
        );
        if (nextVisible) activateTab(nextVisible.dataset.tab);
      }
    });
  });

  document.querySelectorAll('.menu-leaf-item[data-open-tab]').forEach((item) => {
    item.addEventListener('click', () => {
      const tabId = item.dataset.openTab;
      const tabEl = document.querySelector(`.mdi-tab[data-tab="${tabId}"]`);
      if (tabEl) {
        tabEl.style.display = 'flex';
        activateTab(tabId);
      }
    });
  });

  // 5. Search & Save Actions
  document.getElementById('btn-student-search')?.addEventListener('click', () => {
    const msg = document.getElementById('student-status-msg');
    if (msg) msg.textContent = '조회되었습니다.';
  });

  document.getElementById('btn-student-save')?.addEventListener('click', () => {
    const msg = document.getElementById('student-status-msg');
    if (msg) msg.textContent = '저장되었습니다.';
    alert('학생 정보가 저장되었습니다.');
  });

  document.getElementById('btn-grade-search')?.addEventListener('click', () => {
    const msg = document.getElementById('grade-status-msg');
    if (msg) msg.textContent = '조회된 공시성적이 없습니다.';
  });
}
