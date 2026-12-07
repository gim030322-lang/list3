// 엄선된 2030 브랜드 아우터 3종 데이터
const outerProducts = [
  {
    category: "한파 대비 데일리 · 캐주얼",
    title: "노스페이스 1996 에코 눕시 자켓",
    price: "339,000원",
    img: "images/outer-main.jpeg",
    desc: "수많은 패딩 중 고민할 필요가 없습니다. 20~30대 재구매율과 보온성 테스트를 통과한 가장 실패 없는 겨울 스테디셀러입니다.",
    specs: [
      "<strong>선정 이유:</strong> 최근 3시즌 2030 판매량 최상위 스테디셀러",
      "<strong>적정 기온:</strong> 영하 10℃ ~ 영상 5℃ (700 필파워 구스다운)",
      "<strong>추천 핏:</strong> 세미 크롭 레귤러핏 (정사이즈 권장)"
    ]
  },
  {
    category: "출근룩 · 미니멀 포멀",
    title: "인사일런스 솔리스트 캐시미어 발마칸 코트",
    price: "298,000원",
    img: "images/outer-coat.jpeg",
    desc: "슬랙스와 니트 위에 걸치기만 해도 단정한 실루엣을 완성합니다. 출근룩과 주말 데이트룩을 동시에 해결하는 핵심 코트입니다.",
    specs: [
      "<strong>선정 이유:</strong> 2030 직장인 코트 부문 평점 4.9 / 재구매 1위",
      "<strong>적정 기온:</strong> 영하 3℃ ~ 영상 8℃ (울·캐시미어 블렌드)",
      "<strong>추천 핏:</strong> 자연스럽게 떨어지는 세미 오버핏"
    ]
  },
  {
    category: "간절기 · 아웃도어 & 고프코어",
    title: "아크테릭스 베타 LT 하드쉘 자켓",
    price: "620,000원",
    img: "images/outer-shell.jpeg",
    desc: "변덕스러운 간절기 날씨와 비·바람을 완벽히 차단하는 고기능성 쉘 자켓입니다. 가벼운 무게로 휴대성과 스타일을 모두 갖췄습니다.",
    specs: [
      "<strong>선정 이유:</strong> 2030 고프코어·기능성 아우터 대표 스테디셀러",
      "<strong>적정 기온:</strong> 영상 5℃ ~ 영상 18℃ (이너 레이어드 가능)",
      "<strong>추천 핏:</strong> 활동성을 고려한 입체 패턴 레귤러핏"
    ]
  }
];

// 1. 메인 페이지 상품 탭 전환 기능
const tabButtons = document.querySelectorAll(".tab-btn");
if (tabButtons.length > 0) {
  const mainImg = document.getElementById("mainProductImg");
  const categoryEl = document.getElementById("productCategory");
  const titleEl = document.getElementById("productTitle");
  const priceEl = document.getElementById("productPrice");
  const descEl = document.getElementById("productDesc");
  const specsEl = document.getElementById("productSpecs");
  const detailLinkBtn = document.getElementById("detailLinkBtn");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const idx = Number(btn.dataset.index);
      const item = outerProducts[idx];

      mainImg.src = item.img;
      categoryEl.textContent = item.category;
      titleEl.textContent = item.title;
      priceEl.textContent = item.price;
      descEl.textContent = item.desc;
      specsEl.innerHTML = item.specs.map((s) => `<li>${s}</li>`).join("");
      detailLinkBtn.href = `detail.html?item=${idx}`;
    });
  });
}

// 2. 로그인 / 회원가입 / 계정찾기 모달 제어
const authModal = document.getElementById("authModal");
const openLoginBtn = document.getElementById("openLoginBtn");
const openSignupBtn = document.getElementById("openSignupBtn");
const openFindBtn = document.getElementById("openFindBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalTitle = document.getElementById("modalTitle");
const modalSubtitle = document.getElementById("modalSubtitle");
const nameFieldGroup = document.getElementById("nameFieldGroup");
const pwFieldGroup = document.getElementById("pwFieldGroup");
const authForm = document.getElementById("authForm");
const formFeedback = document.getElementById("formFeedback");

function openModal(mode) {
  if (!authModal) return;
  formFeedback.textContent = "";
  authForm.reset();

  if (mode === "login") {
    modalTitle.textContent = "로그인";
    modalSubtitle.textContent = "가입하신 이메일과 비밀번호를 입력하세요.";
    nameFieldGroup.style.display = "none";
    pwFieldGroup.style.display = "block";
  } else if (mode === "signup") {
    modalTitle.textContent = "회원가입";
    modalSubtitle.textContent = "간단한 정보 입력 후 큐레이션 혜택을 받아보세요.";
    nameFieldGroup.style.display = "block";
    pwFieldGroup.style.display = "block";
  } else if (mode === "find") {
    modalTitle.textContent = "계정찾기";
    modalSubtitle.textContent = "가입 시 등록한 이메일을 입력하면 안내 메일을 보내드립니다.";
    nameFieldGroup.style.display = "none";
    pwFieldGroup.style.display = "none";
  }

  authModal.classList.add("open");
  authModal.setAttribute("aria-hidden", "false");
}

if (openLoginBtn) openLoginBtn.addEventListener("click", () => openModal("login"));
if (openSignupBtn) openSignupBtn.addEventListener("click", () => openModal("signup"));
if (openFindBtn) openFindBtn.addEventListener("click", () => openModal("find"));

if (closeModalBtn) {
  closeModalBtn.addEventListener("click", () => {
    authModal.classList.remove("open");
    authModal.setAttribute("aria-hidden", "true");
  });
}

if (authForm) {
  authForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("userEmail").value;
    formFeedback.textContent = `${email} 계정 요청이 정상적으로 처리되었습니다.`;
  });
}

// 3. 상세 페이지 URL 파라미터 연동 및 상세사진 썸네일 전환
const detailTitle = document.getElementById("detailTitle");
if (detailTitle) {
  const params = new URLSearchParams(window.location.search);
  const itemIdx = Number(params.get("item") || 0);
  const current = outerProducts[itemIdx] || outerProducts[0];

  document.getElementById("detailCategory").textContent = current.category;
  detailTitle.textContent = current.title;
  document.getElementById("detailPrice").textContent = current.price;
  document.getElementById("detailReason").textContent = current.desc;
  document.getElementById("detailMainPhoto").src = current.img;

  const thumbBtns = document.querySelectorAll(".thumb-btn");
  if (thumbBtns.length > 0) {
    thumbBtns[0].dataset.img = current.img;
  }
  thumbBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      thumbBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("detailMainPhoto").src = btn.dataset.img;
    });
  });
}
