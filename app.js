const GRADE_POINTS = {
  'A+': 4.5,
  'A0': 4.0,
  'B+': 3.5,
  'B0': 3.0,
  'C+': 2.5,
  'C0': 2.0,
  'D+': 1.5,
  'D0': 1.0,
  'F': 0.0,
  'P': null,
};

// 전체 성적(이수구분별) 실제 데이터 (총 취득학점 114학점)
const COURSE_RECORDS = [
  // 인간과예술 (5)
  { year: '2021', sem: '1학기', area: '인간과예술', name: '글로벌시대의 문제해결방법', cat: '교선', credit: 2, grade: 'B+', prof: '김민수', email: 'mskim@gachon.ac.kr', phone: '031-750-5101' },
  { year: '2021', sem: '2학기', area: '인간과예술', name: '문화콘텐츠와 스토리텔링', cat: '교선', credit: 3, grade: 'A0', prof: '이서연', email: 'sylee@gachon.ac.kr', phone: '031-750-5102' },
  // 사회와역사 (2)
  { year: '2025', sem: '1학기', area: '사회와역사', name: '동남아시아 지역의 이해', cat: '교선', credit: 2, grade: 'B+', prof: '박준호', email: 'jhpark@gachon.ac.kr', phone: '031-750-5103' },
  // 자연과학 (2)
  { year: '2022', sem: '2학기', area: '자연과학', name: '플랫폼 혁명의 이해', cat: '교선', credit: 2, grade: 'A0', prof: '정현우', email: 'hwjung@gachon.ac.kr', phone: '031-750-5104' },
  // 세계와언어 (2)
  { year: '2022', sem: '1학기', area: '세계와언어', name: '독일문화의 이해', cat: '교선', credit: 2, grade: 'A+', prof: '최유진', email: 'yjchoi@gachon.ac.kr', phone: '031-750-5105' },
  // 계열교양 (9)
  { year: '2021', sem: '1학기', area: '계열교양', name: '파이썬', cat: '계교', credit: 3, grade: 'A0', prof: '오상엽', email: 'syoh@gachon.ac.kr', phone: '031-750-5201' },
  { year: '2021', sem: '1학기', area: '계열교양', name: '프로그램논리', cat: '계교', credit: 3, grade: 'A+', prof: '김태훈', email: 'thkim@gachon.ac.kr', phone: '031-750-5202' },
  { year: '2022', sem: '1학기', area: '계열교양', name: '확률과 통계', cat: '계교', credit: 3, grade: 'A0', prof: '이성진', email: 'sjlee@gachon.ac.kr', phone: '031-750-5203' },
  // 교양필수 (9)
  { year: '2021', sem: '1학기', area: '교양필수', name: '인성세미나', cat: '교필', credit: 1, grade: 'P', prof: '송미라', email: 'mrsong@gachon.ac.kr', phone: '031-750-5301' },
  { year: '2021', sem: '1학기', area: '교양필수', name: '한국사', cat: '교필', credit: 2, grade: 'A0', prof: '한지훈', email: 'jhhan@gachon.ac.kr', phone: '031-750-5302' },
  { year: '2021', sem: '2학기', area: '교양필수', name: '창의 NTree', cat: '교필', credit: 1, grade: 'P', prof: '윤소희', email: 'shyun@gachon.ac.kr', phone: '031-750-5303' },
  { year: '2025', sem: '2학기', area: '교양필수', name: '취·창업 진로세미나', cat: '교필', credit: 1, grade: 'P', prof: '강민규', email: 'mgkang@gachon.ac.kr', phone: '031-750-5304' },
  { year: '2021', sem: '1학기', area: '교양필수', name: 'College English 1', cat: '교필', credit: 1, grade: 'A0', prof: '박은영', email: 'eypark@gachon.ac.kr', phone: '031-750-5305' },
  { year: '2021', sem: '2학기', area: '교양필수', name: 'College English 2', cat: '교필', credit: 1, grade: 'B+', prof: '김도윤', email: 'dykim@gachon.ac.kr', phone: '031-750-5306' },
  { year: '2021', sem: '2학기', area: '교양필수', name: '과학기술글쓰기', cat: '교필', credit: 2, grade: 'A+', prof: '조은별', email: 'ebcho@gachon.ac.kr', phone: '031-750-5307' },
  // [기초]창의와사고 (4)
  { year: '2021', sem: '1학기', area: '[기초]창의와사고', name: '역사와 상상력', cat: '교선', credit: 2, grade: 'A+', prof: '서민재', email: 'mjseo@gachon.ac.kr', phone: '031-750-5311' },
  { year: '2021', sem: '2학기', area: '[기초]창의와사고', name: '창의적 고전읽기', cat: '교선', credit: 2, grade: 'A0', prof: '임지영', email: 'jylim@gachon.ac.kr', phone: '031-750-5312' },
  // 일반교양 (2)
  { year: '2025', sem: '1학기', area: '일반교양', name: '현대미술과 철학', cat: '교선', credit: 2, grade: 'A0', prof: '노현정', email: 'hjnoh@gachon.ac.kr', phone: '031-750-5321' },
  // [기초]소프트웨어기초 (4)
  { year: '2021', sem: '1학기', area: '[기초]소프트웨어기초', name: '손에 잡히는 프로그래밍', cat: '교필', credit: 2, grade: 'B+', prof: '오상엽', email: 'syoh@gachon.ac.kr', phone: '031-750-5401' },
  { year: '2021', sem: '2학기', area: '[기초]소프트웨어기초', name: '지능형 정보 기술', cat: '교필', credit: 2, grade: 'A0', prof: '박성진', email: 'sjpark@gachon.ac.kr', phone: '031-750-5402' },
  // [기초]사회봉사 (0)
  { year: '2022', sem: '2학기', area: '[기초]사회봉사', name: '사회봉사', cat: '교필', credit: 0, grade: 'P', prof: '학생처', email: 'volunteer@gachon.ac.kr', phone: '031-750-5000' },
  // 전선 (51 취득)
  { year: '2021', sem: '2학기', area: '전선', name: '이산수학', cat: '전선', credit: 3, grade: 'A+', prof: '이도현', email: 'dhlee@gachon.ac.kr', phone: '031-750-5501' },
  { year: '2022', sem: '1학기', area: '전선', name: 'C++', cat: '전선', credit: 3, grade: 'C+', prof: '김영진', email: 'yjkim@gachon.ac.kr', phone: '031-750-5502' },
  { year: '2022', sem: '1학기', area: '전선', name: '리눅스', cat: '전선', credit: 3, grade: 'A0', prof: '박상훈', email: 'shpark@gachon.ac.kr', phone: '031-750-5503' },
  { year: '2022', sem: '1학기', area: '전선', name: '웹프로그래밍', cat: '전선', credit: 3, grade: 'A0', prof: '최민준', email: 'mjchoi@gachon.ac.kr', phone: '031-750-5504' },
  { year: '2022', sem: '2학기', area: '전선', name: '데이터통신', cat: '전선', credit: 3, grade: 'C+', prof: '강수진', email: 'sjkang@gachon.ac.kr', phone: '031-750-5505' },
  { year: '2022', sem: '2학기', area: '전선', name: '컴퓨터그래픽스', cat: '전선', credit: 3, grade: 'A0', prof: '정태호', email: 'thjung@gachon.ac.kr', phone: '031-750-5506' },
  { year: '2025', sem: '1학기', area: '전선', name: '소프트웨어공학', cat: '전선', credit: 3, grade: 'B+', prof: '조성민', email: 'smcho@gachon.ac.kr', phone: '031-750-5507' },
  { year: '2025', sem: '1학기', area: '전선', name: '알고리즘', cat: '전선', credit: 3, grade: 'B+', prof: '윤재원', email: 'jwyun@gachon.ac.kr', phone: '031-750-5508' },
  { year: '2025', sem: '1학기', area: '전선', name: '영상처리', cat: '전선', credit: 3, grade: 'C+', prof: '김정우', email: 'jwkim@gachon.ac.kr', phone: '031-750-5509' },
  { year: '2025', sem: '1학기', area: '전선', name: '인공지능개론', cat: '전선', credit: 3, grade: 'A+', prof: '오상엽', email: 'syoh@gachon.ac.kr', phone: '031-750-5510' },
  { year: '2025', sem: '2학기', area: '전선', name: '기계학습프로그래밍', cat: '전선', credit: 3, grade: 'B+', prof: '오상엽', email: 'syoh@gachon.ac.kr', phone: '031-750-5511' },
  { year: '2025', sem: '2학기', area: '전선', name: '데이터처리프로그래밍', cat: '전선', credit: 3, grade: 'A+', prof: '이상민', email: 'smlee@gachon.ac.kr', phone: '031-750-5512' },
  { year: '2025', sem: '2학기', area: '전선', name: '디지털콘텐츠기획', cat: '전선', credit: 3, grade: 'B+', prof: '송혜진', email: 'hjsong@gachon.ac.kr', phone: '031-750-5513' },
  { year: '2025', sem: '2학기', area: '전선', name: '클라우드 네이티브', cat: '전선', credit: 3, grade: 'F', prof: '하준서', email: 'jsha@gachon.ac.kr', phone: '031-750-5514' },
  { year: '2026', sem: '1학기', area: '전선', name: '모바일프로그래밍', cat: '전선', credit: 3, grade: 'B+', prof: '김동현', email: 'dhkim@gachon.ac.kr', phone: '031-750-5515' },
  { year: '2026', sem: '1학기', area: '전선', name: '블록체인개론', cat: '전선', credit: 3, grade: 'B+', prof: '이준영', email: 'jylee@gachon.ac.kr', phone: '031-750-5516' },
  { year: '2026', sem: '1학기', area: '전선', name: '웹DB프로그래밍', cat: '전선', credit: 3, grade: 'A0', prof: '박지훈', email: 'jhpark2@gachon.ac.kr', phone: '031-750-5517' },
  { year: '2026', sem: '1학기', area: '전선', name: '종합프로젝트', cat: '전선', credit: 3, grade: 'A0', prof: '오상엽', email: 'syoh@gachon.ac.kr', phone: '031-750-5518' },
  // 전필 (24)
  { year: '2021', sem: '1학기', area: '전필', name: '컴퓨터공학개론', cat: '전필', credit: 3, grade: 'A+', prof: '오상엽', email: 'syoh@gachon.ac.kr', phone: '031-750-5601' },
  { year: '2021', sem: '2학기', area: '전필', name: 'C언어', cat: '전필', credit: 3, grade: 'B+', prof: '김영진', email: 'yjkim@gachon.ac.kr', phone: '031-750-5602' },
  { year: '2021', sem: '2학기', area: '전필', name: '컴퓨터구조', cat: '전필', credit: 3, grade: 'B+', prof: '박민재', email: 'mjpark@gachon.ac.kr', phone: '031-750-5603' },
  { year: '2022', sem: '1학기', area: '전필', name: '자료구조', cat: '전필', credit: 3, grade: 'B+', prof: '이승우', email: 'swlee@gachon.ac.kr', phone: '031-750-5604' },
  { year: '2022', sem: '2학기', area: '전필', name: 'JAVA', cat: '전필', credit: 3, grade: 'B0', prof: '양진호', email: 'jhyang@gachon.ac.kr', phone: '031-750-5605' },
  { year: '2022', sem: '2학기', area: '전필', name: '데이터베이스', cat: '전필', credit: 3, grade: 'B0', prof: '신동욱', email: 'dwshin@gachon.ac.kr', phone: '031-750-5606' },
  { year: '2022', sem: '2학기', area: '전필', name: '운영체제', cat: '전필', credit: 3, grade: 'B0', prof: '서준혁', email: 'jhseo@gachon.ac.kr', phone: '031-750-5607' },
  { year: '2025', sem: '2학기', area: '전필', name: 'P-실무프로젝트', cat: '전필', credit: 3, grade: 'A0', prof: '오상엽', email: 'syoh@gachon.ac.kr', phone: '031-750-5608' },
];

function computeStats(rows) {
  let applied = 0;
  let earned = 0;
  let gpaSum = 0;
  let gpaCredits = 0;
  rows.forEach((r) => {
    applied += r.credit;
    if (r.grade !== 'F') earned += r.credit;
    const pt = GRADE_POINTS[r.grade];
    if (pt !== null && pt !== undefined) {
      gpaSum += pt * r.credit;
      gpaCredits += r.credit;
    }
  });
  const gpa = gpaCredits > 0 ? (gpaSum / gpaCredits).toFixed(2) : '0.00';
  return { count: rows.length, applied, earned, gpa };
}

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

  // 5. Curriculum Grade Tabs (나의교육과정)
  const curriculumTbody = document.getElementById('curriculum-tbody');
  const yearByGrade = { '1': '2021', '2': '2022', '3': '2025', '4': '2026' };
  document.querySelectorAll('#curriculum-tabs .grade-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('#curriculum-tabs .grade-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const g = tab.dataset.grade;
      const rows = g === 'all' ? COURSE_RECORDS.slice(0, 5) : COURSE_RECORDS.filter((c) => c.year === yearByGrade[g]).slice(0, 4);
      if (!curriculumTbody) return;
      if (rows.length === 0) {
        curriculumTbody.innerHTML = '<tr><td colspan="5" style="padding:26px 8px; color:#666;">등록된 데이터가 없습니다.</td></tr>';
      } else {
        curriculumTbody.innerHTML = rows
          .map((c, idx) => `<tr><td>${c.sem}</td><td>${c.cat}</td><td>CS${101 + idx}</td><td>${c.name}</td><td>${c.credit}</td></tr>`)
          .join('');
      }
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

  // 1b. Mobile Sidebar Drawer
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const sidebarEl = document.getElementById('info-sidebar');
  const backdropEl = document.getElementById('sidebar-backdrop');
  const closeMobileMenu = () => {
    sidebarEl?.classList.remove('mobile-open');
    backdropEl?.classList.remove('open');
  };
  mobileToggle?.addEventListener('click', () => {
    const isOpen = sidebarEl?.classList.toggle('mobile-open');
    backdropEl?.classList.toggle('open', !!isOpen);
  });
  backdropEl?.addEventListener('click', closeMobileMenu);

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
      const isActive = t.dataset.tab === tabId;
      t.classList.toggle('active', isActive);
      if (isActive) t.scrollIntoView({ inline: 'nearest', block: 'nearest' });
    });
    document.querySelectorAll('.info-screen').forEach((s) => {
      s.classList.toggle('active', s.id === `screen-${tabId}`);
    });
    document.querySelectorAll('.menu-leaf-item[data-open-tab]').forEach((item) => {
      item.classList.toggle('active', item.dataset.openTab === tabId);
    });
    closeMobileMenu();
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

  // 5. 학생정보수정 조회 & 저장 (localStorage 연동)
  const loadStudentContact = () => {
    const saved = localStorage.getItem('gachon_student_contact');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data.addr && document.getElementById('addr-input')) {
          document.getElementById('addr-input').value = data.addr;
        }
      } catch (_) {}
    }
  };
  loadStudentContact();

  document.getElementById('btn-student-search')?.addEventListener('click', () => {
    loadStudentContact();
    const msg = document.getElementById('student-status-msg');
    if (msg) msg.textContent = '조회되었습니다.';
  });

  document.getElementById('btn-student-save')?.addEventListener('click', () => {
    const addr = document.getElementById('addr-input')?.value || '';
    localStorage.setItem('gachon_student_contact', JSON.stringify({ addr }));
    const msg = document.getElementById('student-status-msg');
    if (msg) msg.textContent = '저장되었습니다.';
    alert('학생 정보가 저장되었습니다.');
  });

  // 6. 현재학기 성적조회
  const renderCurrentGrade = () => {
    const year = document.getElementById('current-year-select')?.value || '2026';
    const sem = document.getElementById('current-sem-select')?.value || '1학기';
    const rows = COURSE_RECORDS.filter((c) => c.year === year && c.sem === sem);
    const tbody = document.getElementById('current-grade-tbody');
    const summaryEl = document.getElementById('current-grade-summary');
    const statusEl = document.getElementById('current-grade-status');

    const stats = computeStats(rows);
    if (summaryEl) {
      summaryEl.innerHTML = `
        <span class="grade-summary-item">조회과목<strong>${stats.count}과목</strong></span>
        <span class="grade-summary-item">신청학점<strong>${stats.applied}</strong></span>
        <span class="grade-summary-item">취득학점<strong>${stats.earned}</strong></span>
        <span class="grade-summary-item">평균평점<strong>${stats.gpa} / 4.50</strong></span>
      `;
    }
    if (statusEl) {
      statusEl.textContent = rows.length > 0 ? `${year}학년도 ${sem} ${rows.length}건이 조회되었습니다.` : '조회된 성적이 없습니다.';
    }
    if (tbody) {
      tbody.innerHTML =
        rows.length === 0
          ? '<tr><td colspan="9" style="padding:36px 10px; color:#666;">조회된 성적이 없습니다.</td></tr>'
          : rows
              .map((c) => {
                const pt = GRADE_POINTS[c.grade];
                return `<tr>
                  <td>${c.year}</td>
                  <td>${c.sem}</td>
                  <td style="text-align:left;">${c.name}</td>
                  <td>${c.cat}</td>
                  <td>${c.credit}</td>
                  <td><strong>${c.grade}</strong></td>
                  <td>${pt !== null ? pt.toFixed(1) : '-'}</td>
                  <td>N</td>
                  <td>${c.prof}</td>
                </tr>`;
              })
              .join('');
    }
  };
  renderCurrentGrade();
  document.getElementById('btn-current-grade-search')?.addEventListener('click', renderCurrentGrade);

  // 7. 공시성적조회
  const renderPublicGrade = () => {
    const year = document.getElementById('public-year-select')?.value || '2026';
    const sem = document.getElementById('public-sem-select')?.value || '2학기';
    const rows = COURSE_RECORDS.filter((c) => c.year === year && c.sem === sem);
    const tbody = document.getElementById('public-grade-tbody');
    const emptyBox = document.getElementById('public-grade-empty');
    const statusEl = document.getElementById('grade-status-msg');

    if (rows.length === 0) {
      if (tbody) tbody.innerHTML = '';
      if (emptyBox) {
        emptyBox.style.display = 'flex';
        emptyBox.textContent = `${year}학년도 ${sem} 공시성적 데이터가 없습니다. (2026년 1학기 또는 2025년 등 이전 학기를 선택 후 조회하세요.)`;
      }
      if (statusEl) statusEl.textContent = '조회된 공시성적이 없습니다.';
    } else {
      if (emptyBox) emptyBox.style.display = 'none';
      if (statusEl) statusEl.textContent = `${year}학년도 ${sem} 공시성적 ${rows.length}건이 조회되었습니다.`;
      if (tbody) {
        tbody.innerHTML = rows
          .map((c) => {
            const pt = GRADE_POINTS[c.grade];
            return `<tr>
              <td style="text-align:left;">${c.name}</td>
              <td>${c.cat}</td>
              <td>${c.credit}</td>
              <td><strong>${c.grade}</strong></td>
              <td>${pt !== null ? pt.toFixed(1) : '-'}</td>
              <td>N</td>
              <td>${c.prof}</td>
              <td>${c.email}</td>
              <td>${c.phone}</td>
            </tr>`;
          })
          .join('');
      }
    }
  };
  document.getElementById('btn-grade-search')?.addEventListener('click', renderPublicGrade);

  // 8. 전체성적조회
  const renderAllGrade = () => {
    const year = document.getElementById('all-year-select')?.value || 'all';
    const sem = document.getElementById('all-sem-select')?.value || 'all';
    const cat = document.getElementById('all-cat-select')?.value || 'all';
    const kw = (document.getElementById('all-keyword-input')?.value || '').trim();

    const rows = COURSE_RECORDS.filter((c) => {
      if (year !== 'all' && c.year !== year) return false;
      if (sem !== 'all' && c.sem !== sem) return false;
      if (cat !== 'all' && c.cat !== cat) return false;
      if (kw && !c.name.includes(kw)) return false;
      return true;
    });

    const stats = computeStats(rows);
    const summaryEl = document.getElementById('all-grade-summary');
    const statusEl = document.getElementById('all-grade-status');
    const tbody = document.getElementById('all-grade-tbody');

    if (summaryEl) {
      summaryEl.innerHTML = `
        <span class="grade-summary-item">조회과목<strong>${stats.count}과목</strong></span>
        <span class="grade-summary-item">신청학점<strong>${stats.applied}</strong></span>
        <span class="grade-summary-item">취득학점<strong>${stats.earned}</strong></span>
        <span class="grade-summary-item">평균평점<strong>${stats.gpa} / 4.50</strong></span>
      `;
    }
    if (statusEl) {
      statusEl.textContent = `총 ${stats.count}과목 / 취득학점 ${stats.earned}학점이 조회되었습니다.`;
    }
    if (tbody) {
      tbody.innerHTML =
        rows.length === 0
          ? '<tr><td colspan="8" style="padding:36px 10px; color:#666;">조건에 맞는 성적 내역이 없습니다.</td></tr>'
          : rows
              .map((c) => {
                const pt = GRADE_POINTS[c.grade];
                return `<tr>
                  <td>${c.year}</td>
                  <td>${c.sem}</td>
                  <td>${c.area}</td>
                  <td style="text-align:left;">${c.name}</td>
                  <td>${c.cat}</td>
                  <td>${c.credit}</td>
                  <td style="color:${c.grade === 'F' ? '#d93829' : 'inherit'};"><strong>${c.grade}</strong></td>
                  <td>${pt !== null ? pt.toFixed(1) : '-'}</td>
                </tr>`;
              })
              .join('');
    }
  };
  renderAllGrade();
  document.getElementById('btn-all-grade-search')?.addEventListener('click', renderAllGrade);
  document.getElementById('all-keyword-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') renderAllGrade();
  });

  // 9. 전체 성적(이수구분별) 보고서 뷰어 모달
  const reportModal = document.getElementById('report-modal');
  const buildReportRows = (areas) => {
    let html = '';
    areas.forEach((area) => {
      const items = COURSE_RECORDS.filter((c) => c.area === area);
      const earned = items.reduce((sum, c) => sum + (c.grade === 'F' ? 0 : c.credit), 0);
      items.forEach((c) => {
        html += `<tr>
          <td>${c.year}</td>
          <td>${c.sem}</td>
          <td class="course-name">${c.name}</td>
          <td>${c.cat}</td>
          <td>${c.credit}</td>
          <td>${c.grade}</td>
        </tr>`;
      });
      html += `<tr class="subtotal-row">
        <td colspan="4" style="text-align:right; padding-right:8px;">${area}</td>
        <td>${earned}</td>
        <td></td>
      </tr>`;
    });
    return html;
  };

  document.getElementById('btn-open-report')?.addEventListener('click', () => {
    const leftAreas = [
      '인간과예술',
      '사회와역사',
      '자연과학',
      '세계와언어',
      '계열교양',
      '교양필수',
      '[기초]창의와사고',
      '일반교양',
      '[기초]소프트웨어기초',
      '[기초]사회봉사',
    ];
    const rightAreas = ['전선', '전필'];
    const leftTbody = document.getElementById('report-left-tbody');
    const rightTbody = document.getElementById('report-right-tbody');
    if (leftTbody) leftTbody.innerHTML = buildReportRows(leftAreas);
    if (rightTbody) {
      rightTbody.innerHTML =
        buildReportRows(rightAreas) +
        `<tr class="subtotal-row">
          <td colspan="4" style="text-align:right; padding-right:8px;">취득학점 계</td>
          <td>114</td>
          <td></td>
        </tr>`;
    }
    reportModal?.classList.add('open');
  });

  document.getElementById('btn-close-report')?.addEventListener('click', () => {
    reportModal?.classList.remove('open');
  });
  reportModal?.addEventListener('click', (e) => {
    if (e.target === reportModal) reportModal.classList.remove('open');
  });
}
