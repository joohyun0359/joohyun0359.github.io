/**
 * 범진건설중기 홈페이지 스크립트
 * =========================================================================
 * [회사 정보 간편 수정 영역]
 * 아래 COMPANY_CONFIG 값만 수정하시면 페이지 전체(헤더, 고객센터,
 * 푸터, 팝업)에 자동으로 반영됩니다.
 * =========================================================================
 */
const COMPANY_CONFIG = {
  name: '범진건설중기',
  ceo: '성미자',
  manager: '박범진',
  telPrimary: '010-5413-2459',
  telSecondary: '010-4996-2459',
  email: 'ssz000007@naver.com',
  hours: '24시간',
  hqAddress: '서울특별시 동대문구 천호대로 247, 207호',
  siteAddress: '경기도 포천시 군내면 유교로 128',
};

/* 첫 페이지 자동 전환 슬라이더 (6개 주요 작업 대표 실제 사진 6컷) */
const HERO_SLIDES_DATA = [
  {
    headline:
      '건설기계임대 · 토목시공 전문 기업 범진건설중기<br />40년 경력의 노하우와 기술력으로 정밀하고 안전하게 시공합니다.',
  },
  {
    headline:
      '미니 · 소형 · 중형 · 대형굴착기 · 덤프 운용 및 배차<br />소형 현장부터 대규모 토목 현장까지 신속하게 대응합니다.',
  },
  {
    headline:
      '기초 토목공사 · 부지정지 · 대규모 단지 조성 전문 기업<br />체계적인 공정 관리와 투명한 소통으로 최상의 품질을 약속합니다.',
  },
  {
    headline:
      '콘크리트 블록 보강토 옹벽 · 우수관로 · 지반 다짐 시공<br />원칙을 지키는 정밀 다짐으로 무너짐 없이 반듯하게 완성합니다.',
  },
  {
    headline:
      '수목 식재 · 자연석 · 조경석 쌓기 전문 시공<br />회전링크와 맞춤 어태치먼트를 활용하여 완성도 높은 조경을 연출합니다.',
  },
  {
    headline:
      '공장 · 창고 · 구조물 해체부터 폐기물 처리 · 바닥 정리까지<br />회전식 크러셔 등 특수 어태치먼트 운용으로 안전하게 마무리합니다.',
  },
];

const ABOUT_DETAILS = {
  company: {
    eyebrow: 'COMPANY GREETING',
    title: '회사소개 · 인사말',
    html: `
      <p>안녕하십니까. 건설기계임대 및 토목·조경·철거 전문 기업 <strong>${COMPANY_CONFIG.name}</strong>입니다.</p>
      <p><strong>40년 경력의 경험에서 나오는 노하우와 기술들</strong>을 바탕으로 <strong>회전링크와 다양한 어태치먼트들</strong>을 적재적소에 활용하여 토공사, 보강토, 조경, 관로작업, 철거 등 모든 공정을 정밀하게 시공합니다.</p>
      <ul class="detail-list">
        <li><strong>현장 사무실</strong>${COMPANY_CONFIG.siteAddress} (포천시 및 경기 북부·인근 전 지역 출동)</li>
        <li><strong>전문 기술력</strong>40년 현장 경험의 축적된 노하우와 체계적인 안전 시공 시스템</li>
        <li><strong>장비 시스템</strong>미니 전 기종 · 02 · 06 · 08 · 10 · 덤프 전 규격 장비 운용 및 배차</li>
      </ul>
    `,
  },
  rental: {
    eyebrow: 'EQUIPMENT & DISPATCH',
    title: '건설기계임대업 (전 기종 운용 및 배차)',
    html: `
      <p><strong>40년 경력의 노하우와 숙련된 기술력</strong>을 바탕으로 현장 여건에 최적화된 건설기계를 체계적으로 <strong>운용 및 배차</strong>합니다.</p>
      <p><strong>회전링크</strong>와 <strong>다양한 특수 어태치먼트</strong>를 활용하여 협소 구간부터 대규모 고난도 공정까지 작업 효율을 극대화합니다.</p>
      <ul class="detail-list">
        <li><strong>운용 및 배차 장비</strong>미니 전 기종, 02 · 06 · 08 · 10 굴착기, 덤프트럭 신속 운용 및 배차</li>
        <li><strong>특수 어태치먼트</strong>회전링크, 회전식 크러셔, 브레이커(뿌레카), 집게, 채바가지 등 완비 운용</li>
        <li><strong>24시간 상담 · 배차</strong>일대 · 월대 임대 및 공정별 맞춤 장비 운용 및 배차 상시 문의 가능</li>
      </ul>
    `,
  },
  construction: {
    eyebrow: 'SPECIALIZED WORKS',
    title: '전문 시공분야 상세 안내',
    html: `
      <p>${COMPANY_CONFIG.name}는 기초 토목부터 구조물 해체·마감 정지까지 원스톱 전문 시공 역량을 갖추고 있습니다.</p>
      <ul class="detail-list">
        <li><strong>토공사 (토목·관로)</strong>단지·공장·농지 부지조성, 터파기, 성토·절토, 상하수도 및 우수 관로작업</li>
        <li><strong>조경공사</strong>수목 식재·이식, 자연석·조경석 쌓기, 단지 및 정원 지형 조성</li>
        <li><strong>보강토공사</strong>콘크리트 보강토 블록 시공, 경사지 옹벽 축조, 우수관 매립 및 U형 측구 마감</li>
        <li><strong>철거공사</strong>공장·창고·노후 건물 및 콘크리트 구조물 안전 해체, 폐기물 처리 및 바닥 정리</li>
      </ul>
    `,
  },
};

/* 참고사진 폴더 내 중복 제외 실제 시공 사진 40장 전체 데이터 */
const GALLERY_DATA = [
  // 토공사 · 관로작업 (10장)
  {
    category: 'earthwork',
    src: 'images/site/earthwork-1.jpg',
    caption: '[토공사] 대규모 부지조성 · 성토 및 다짐 평탄화 작업',
  },
  {
    category: 'earthwork',
    src: 'images/site/extra-01.jpg',
    caption: '[관로작업] 우수 맨홀 설치 및 대형 배수관로 터파기·매설',
  },
  {
    category: 'earthwork',
    src: 'images/site/extra-02.jpg',
    caption: '[관로작업] 굴착기 협업 장거리 배수관로 정밀 매설 시공',
  },
  {
    category: 'earthwork',
    src: 'images/site/earthwork-3.jpg',
    caption: '[토공사] 레벨기를 활용한 정밀 구배 및 기초 터파기 시공',
  },
  {
    category: 'earthwork',
    src: 'images/site/extra-11.jpg',
    caption: '[관로작업] 브레이커 암반 파쇄 및 관로 라인 굴착 작업',
  },
  {
    category: 'earthwork',
    src: 'images/site/extra-18.jpg',
    caption: '[토공사] 진동롤러·불도저 투입 부지 지반 다짐 및 평탄화',
  },
  {
    category: 'earthwork',
    src: 'images/site/extra-05.jpg',
    caption: '[토공사] 구조물 레미콘 타설 및 콤팩터 정밀 다짐',
  },
  {
    category: 'earthwork',
    src: 'images/site/earthwork-2.jpg',
    caption: '[토공사] 심층 터파기 및 기초 지반 굴착 작업',
  },
  {
    category: 'earthwork',
    src: 'images/site/extra-22.jpg',
    caption: '[토공사] 대형 굴착기 투입 법면 절토 및 토사 굴착 현장',
  },
  {
    category: 'earthwork',
    src: 'images/site/extra-20.jpg',
    caption: '[토공사] 깊은 절토부 지반 및 법면 상태 현장 점검',
  },
  // 토목공사 · 중장비 투입 (7장)
  {
    category: 'civil',
    src: 'images/site/civil-1.jpg',
    caption: '[토목공사] 부지 절토 및 보강토 블록 적재 현장 시공',
  },
  {
    category: 'civil',
    src: 'images/site/civil-2.jpg',
    caption: '[토목공사] 범진건설중기 휠굴착기 현장 지반 정리 및 골재 작업',
  },
  {
    category: 'civil',
    src: 'images/site/civil-3.jpg',
    caption: '[토공사] 굴착기·불도저 협업 대규모 농지조성 작업',
  },
  {
    category: 'civil',
    src: 'images/site/extra-09.jpg',
    caption: '[토목공사] 다수 중장비 동시 투입 대규모 단지 부지조성',
  },
  {
    category: 'civil',
    src: 'images/site/extra-25.jpg',
    caption: '[철거공사] 두산 대형 굴착기 다수 투입 공장 및 창고 철거작업',
  },
  {
    category: 'civil',
    src: 'images/site/extra-21.jpg',
    caption: '[토목공사] 현장 가설 방음벽 설치 구간 골재 포설 및 기반 다짐',
  },
  {
    category: 'civil',
    src: 'images/site/extra-24.jpg',
    caption: '[장비운용] 현장 작업 맞춤 어태치먼트 장착 및 점검',
  },
  // 보강토공사 (9장)
  {
    category: 'retaining',
    src: 'images/site/retaining-3.jpg',
    caption: '[보강토공사] 고층 콘크리트 보강토 블록 축조 및 상단 롤러 다짐',
  },
  {
    category: 'retaining',
    src: 'images/site/retaining-2.jpg',
    caption: '[보강토공사] 장거리 곡선 보강토 시공 및 U형 측구 마감 시공',
  },
  {
    category: 'retaining',
    src: 'images/site/retaining-1.jpg',
    caption: '[보강토공사] 다단 보강토 블록 적층 및 진동롤러 지반 다짐',
  },
  {
    category: 'retaining',
    src: 'images/site/retaining-4.jpg',
    caption: '[보강토공사] 문양 보강토 블록 수평 맞춤 및 정밀 조적 작업',
  },
  {
    category: 'retaining',
    src: 'images/site/retaining-5.jpg',
    caption: '[보강토공사] 보강토 기초 블록 설치 및 그리드 보강재 포설',
  },
  {
    category: 'retaining',
    src: 'images/site/retaining-6.jpg',
    caption: '[보강토공사] 대형 진동롤러 배면 성토 다짐',
  },
  {
    category: 'retaining',
    src: 'images/site/retaining-7.jpg',
    caption: '[보강토공사] 보강토 시공 후 우수관 매립 시공',
  },
  {
    category: 'retaining',
    src: 'images/site/retaining-8.jpg',
    caption: '[보강토공사] 전원주택 단지 보강토 상부 쇄석 포설 및 소형롤러 다짐',
  },
  {
    category: 'retaining',
    src: 'images/site/retaining-9.jpg',
    caption: '[보강토공사] 곡선 구간 보강토 배면 정밀 다짐 마무리 작업',
  },
  // 조경공사 (6장)
  {
    category: 'landscaping',
    src: 'images/site/landscaping-1.jpg',
    caption: '[조경공사] 자연석 조경석 쌓기 및 소나무 식재 단지 시공 완료',
  },
  {
    category: 'landscaping',
    src: 'images/site/landscaping-2.jpg',
    caption: '[조경공사] 회전링크·집게 활용 대형 조경석 정밀 운반 및 배치',
  },
  {
    category: 'landscaping',
    src: 'images/site/extra-19.jpg',
    caption: '[조경공사] 다단 자연석 석축 쌓기 및 법면 정지 마감',
  },
  {
    category: 'landscaping',
    src: 'images/site/landscaping-3.jpg',
    caption: '[조경공사] 주택 단지 각석·조경석 축조 및 마당 부지 정지',
  },
  {
    category: 'landscaping',
    src: 'images/site/landscaping-4.jpg',
    caption: '[조경공사] 경사지 자연석 계단식 석축 및 배수관 마감 시공',
  },
  {
    category: 'landscaping',
    src: 'images/site/landscaping-5.jpg',
    caption: '[조경공사] 조경석 줄눈 맞춤 및 베테랑 수작업 정밀 마감',
  },
  // 철거공사 · 바닥정리 (8장)
  {
    category: 'demolition',
    src: 'images/site/demolition-1.jpg',
    caption: '[철거공사] 콘크리트 박스 노출 및 파쇄',
  },
  {
    category: 'demolition',
    src: 'images/site/extra-08.jpg',
    caption: '[철거 · 바닥정리] 콘크리트 파쇄물 집적 및 부지 깔끔한 평탄화 정리',
  },
  {
    category: 'demolition',
    src: 'images/site/extra-17.jpg',
    caption: '[철거 · 바닥정리] 구조물 철거 완료 후 폐기물 분리 및 마당 정지',
  },
  {
    category: 'demolition',
    src: 'images/site/demolition-2.jpg',
    caption: '[철거공사] 노후 돈사 건물 내부 구조물 안전 해체 및 돈분 처리',
  },
  {
    category: 'demolition',
    src: 'images/site/extra-23.jpg',
    caption: '[철거공사] 회전식 크러셔 활용 옹벽·기초 콘크리트 정밀 파쇄',
  },
  {
    category: 'demolition',
    src: 'images/site/extra-07.jpg',
    caption: '[철거공사] 기존 지하·기초 콘크리트 구조물 해체 및 굴착 정리',
  },
  {
    category: 'demolition',
    src: 'images/site/demolition-4.jpg',
    caption: '[철거공사] 철근 콘크리트 구조물 정밀 압쇄 및 해체 작업',
  },
  {
    category: 'demolition',
    src: 'images/site/demolition-3.jpg',
    caption: '[철거공사] 구조물 해체 후 폐콘크리트 정리 및 바닥 굴착 마무리',
  },
];

document.addEventListener('DOMContentLoaded', () => {
  applyCompanyConfig();
  initHeaderScroll();
  initDrawer();
  initHeroSlider();
  initGallerySlider();
  initModals();
  initInquiryForm();
});

/* --------------------------------------------------------------------------
   Apply centralized company info
   -------------------------------------------------------------------------- */
function applyCompanyConfig() {
  document.querySelectorAll('[data-company]').forEach((el) => {
    const key = el.getAttribute('data-company');
    if (key && COMPANY_CONFIG[key]) {
      el.textContent = COMPANY_CONFIG[key];
    }
  });

  document.querySelectorAll('[data-company-tel-primary-link]').forEach((el) => {
    const cleanTel = COMPANY_CONFIG.telPrimary.replace(/[^0-9+]/g, '');
    el.setAttribute('href', `tel:${cleanTel}`);
  });

  document.querySelectorAll('[data-company-tel-secondary-link]').forEach((el) => {
    const cleanTel = COMPANY_CONFIG.telSecondary.replace(/[^0-9+]/g, '');
    el.setAttribute('href', `tel:${cleanTel}`);
  });

  document.querySelectorAll('[data-company-email-link]').forEach((el) => {
    el.setAttribute('href', `mailto:${COMPANY_CONFIG.email}`);
  });

  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* --------------------------------------------------------------------------
   Header scroll appearance & card highlight shortcut
   -------------------------------------------------------------------------- */
function initHeaderScroll() {
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  document.querySelectorAll('[data-highlight-card]').forEach((link) => {
    link.addEventListener('click', () => {
      const cardKey = link.getAttribute('data-highlight-card');
      const targetCard = document.getElementById(`card-${cardKey}`);
      if (!targetCard) return;

      document.querySelectorAll('.about-card').forEach((c) => c.classList.remove('is-highlighted'));
      targetCard.classList.add('is-highlighted');
      setTimeout(() => targetCard.classList.remove('is-highlighted'), 2200);
    });
  });
}

/* --------------------------------------------------------------------------
   Slide-out Navigation Drawer
   -------------------------------------------------------------------------- */
function initDrawer() {
  const toggleBtn = document.getElementById('menuToggle');
  const closeBtn = document.getElementById('drawerClose');
  const drawer = document.getElementById('mobileDrawer');
  const backdrop = document.getElementById('drawerBackdrop');

  const openDrawer = () => {
    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  toggleBtn.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  drawer.querySelectorAll('.drawer-link').forEach((link) => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });
}

/* --------------------------------------------------------------------------
   Hero Fullscreen Slider (4 Categories Auto-Transition)
   -------------------------------------------------------------------------- */
function initHeroSlider() {
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  const headlineEl = document.getElementById('heroHeadline');

  let currentIndex = 0;

  const renderSlide = (index) => {
    currentIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === currentIndex);
    });

    headlineEl.style.opacity = '0';
    setTimeout(() => {
      headlineEl.innerHTML = HERO_SLIDES_DATA[currentIndex].headline;
      headlineEl.style.opacity = '1';
    }, 200);
  };

  setInterval(() => renderSlide(currentIndex + 1), 5000);
}

/* --------------------------------------------------------------------------
   Gallery Slider & Lightbox (40 Real Site Photos)
   -------------------------------------------------------------------------- */
let lightboxIndex = 0;

function initGallerySlider() {
  const track = document.getElementById('galleryTrack');
  const prevBtn = document.getElementById('galleryPrev');
  const nextBtn = document.getElementById('galleryNext');
  const indicator = document.getElementById('galleryIndicator');

  let currentOffset = 0;

  const getVisibleCount = () => 2;

  track.innerHTML = GALLERY_DATA.map(
    (item, idx) => `
      <figure class="gallery-card" data-gallery-index="${idx}" tabindex="0" role="button" aria-label="${item.caption} 크게 보기">
        <img src="${item.src}" alt="${item.caption}" loading="lazy" />
        <figcaption class="gallery-caption">${item.caption}</figcaption>
      </figure>
    `
  ).join('');

  const cards = Array.from(track.querySelectorAll('.gallery-card'));

  const updateSlider = () => {
    if (!cards.length) return;

    const visible = getVisibleCount();
    const maxOffset = Math.max(0, cards.length - visible);
    currentOffset = Math.min(Math.max(0, currentOffset), maxOffset);

    const cardWidth = cards[0].getBoundingClientRect().width;
    const gap = 28;
    const shift = currentOffset * (cardWidth + gap);
    track.style.transform = `translateX(-${shift}px)`;

    prevBtn.disabled = currentOffset === 0;
    nextBtn.disabled = currentOffset >= maxOffset;

    const currentNum = String(currentOffset + 1).padStart(2, '0');
    const totalNum = String(cards.length).padStart(2, '0');
    indicator.textContent = `${currentNum} / ${totalNum}`;
  };

  cards.forEach((card) => {
    const idx = Number(card.getAttribute('data-gallery-index'));
    const open = () => openLightbox(idx);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });

  // Clicking a work category card scrolls to gallery at that category's first photo
  document.querySelectorAll('[data-gallery-jump]').forEach((card) => {
    card.addEventListener('click', () => {
      const cat = card.getAttribute('data-gallery-jump');
      const targetIdx = GALLERY_DATA.findIndex((item) => item.category === cat);
      if (targetIdx >= 0) {
        currentOffset = targetIdx;
        updateSlider();
      }
      document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
    });
  });

  prevBtn.addEventListener('click', () => {
    currentOffset -= 1;
    updateSlider();
  });

  nextBtn.addEventListener('click', () => {
    currentOffset += 1;
    updateSlider();
  });

  window.addEventListener('resize', updateSlider);
  window.addEventListener('load', updateSlider);
  requestAnimationFrame(updateSlider);

  document.getElementById('lightboxPrev').addEventListener('click', () => {
    openLightbox((lightboxIndex - 1 + GALLERY_DATA.length) % GALLERY_DATA.length);
  });

  document.getElementById('lightboxNext').addEventListener('click', () => {
    openLightbox((lightboxIndex + 1) % GALLERY_DATA.length);
  });

  document.querySelectorAll('[data-partner-image]').forEach((card) => {
    const openPartner = (e) => {
      if (e.target.closest('a')) return;
      const src = card.getAttribute('data-partner-image');
      const title = card.getAttribute('data-partner-title') || '';
      openPartnerLightbox(src, title);
    };
    card.addEventListener('click', openPartner);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openPartner(e);
      }
    });
  });
}

function openLightbox(index) {
  lightboxIndex = index;
  const item = GALLERY_DATA[lightboxIndex];
  if (!item) return;

  const img = document.getElementById('lightboxImg');
  const caption = document.getElementById('lightboxCaption');
  document.getElementById('lightboxPrev').hidden = false;
  document.getElementById('lightboxNext').hidden = false;

  img.src = item.src;
  img.alt = item.caption;
  caption.textContent = item.caption;
  openModal('lightboxModal');
}

function openPartnerLightbox(src, title) {
  const img = document.getElementById('lightboxImg');
  const caption = document.getElementById('lightboxCaption');
  document.getElementById('lightboxPrev').hidden = true;
  document.getElementById('lightboxNext').hidden = true;

  img.src = src;
  img.alt = title;
  caption.textContent = title;
  openModal('lightboxModal');
}

/* --------------------------------------------------------------------------
   Shared Modal Helpers
   -------------------------------------------------------------------------- */
function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeAllModals() {
  document.querySelectorAll('.modal-overlay').forEach((m) => {
    m.hidden = true;
  });
  document.body.style.overflow = '';
}

function initModals() {
  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.getAttribute('data-open-modal'));
    });
  });

  document.querySelectorAll('[data-switch-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextId = btn.getAttribute('data-switch-modal');
      closeAllModals();
      openModal(nextId);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  document.querySelectorAll('.modal-overlay').forEach((overlay) => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeAllModals();
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
    }
  });
}

/* --------------------------------------------------------------------------
   Inquiry Form Submission (Client-side Demo Feedback)
   -------------------------------------------------------------------------- */
function initInquiryForm() {
  const form = document.getElementById('inquiryForm');
  const feedback = document.getElementById('inquiryFeedback');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.elements.name.value.trim();
    const type = form.elements.type.value;

    feedback.textContent = `${name}님의 [${type}] 문의가 접수되었습니다. 확인 후 성실하게 연락드리겠습니다.`;
    feedback.hidden = false;
    form.reset();

    setTimeout(() => {
      feedback.hidden = true;
      closeAllModals();
    }, 2600);
  });
}
