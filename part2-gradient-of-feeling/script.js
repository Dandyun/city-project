document.addEventListener("DOMContentLoaded", () => {
  const landing2 = document.getElementById("landing-2");

  /* ================================
   * ABOUT MODAL
   * ================================ */

  const modalBackdrop = document.getElementById("about-modal");
  const openAboutBtn = document.querySelector("[data-open-about]");
  const closeButtons = document.querySelectorAll("[data-close-modal]");

  const openModal = () => {
    if (!modalBackdrop) return;
    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
  };

  const closeModal = () => {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
  };

  if (openAboutBtn) {
    openAboutBtn.addEventListener("click", openModal);
  }

  closeButtons.forEach((btn) => {
    btn.addEventListener("click", closeModal);
  });

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (event) => {
      if (event.target === modalBackdrop) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
    }
  });

  /* ================================
   * LIGHT STATES (LANDING 2)
   * ================================ */

  const slider = document.getElementById("light-slider");
  const headingEl = document.getElementById("state-heading");
  const descriptionEl = document.getElementById("state-description");
  const ctaEl = document.getElementById("state-cta");
  const imageEl = document.getElementById("state-image");
  const labelButtons = document.querySelectorAll(".slider-label-item");
  const dialTitleEl = document.getElementById("dial-title");
  const dialSubtitleEl = document.getElementById("dial-subtitle");

  const lightStates = [
    {
      key: "warmth",
      label: "Warmth",
      heading: "Warmth",
      subtitle: "Soft, golden light that pulls the city closer.",
      description:
        "Warm light creates a sense of comfort and emotional closeness. Amber and golden tones soften edges and make the city feel familiar, almost like a memory.",
      cta: "Enter Warmth",
      href: "warmth.html",
      image: "images/warmth1.jpeg",
      className: "state-warmth",
    },
    {
      key: "distance",
      label: "Distance",
      heading: "Distance",
      subtitle: "Cool blue light that opens emotional space.",
      description:
        "Under cool illumination, streets feel quieter and more remote. Blue shadows create a reflective distance, inviting observation instead of closeness.",
      cta: "Enter Distance",
      href: "distance.html",
      image: "images/distance2.JPG",
      className: "state-distance",
    },
    {
      key: "clarity",
      label: "Clarity",
      heading: "Clarity",
      subtitle: "Even daylight that reveals without drama.",
      description:
        "Balanced light clears visual noise and reveals structure. These images allow the city to appear simple, steady, and breathable.",
      cta: "Enter Clarity",
      href: "clarity.html",
      image: "images/clarity2.JPG",
      className: "state-clarity",
    },
    {
      key: "ambiguity",
      label: "Ambiguity",
      heading: "Ambiguity",
      subtitle: "Mixed light where moods overlap.",
      description:
        "Warm and cool tones overlap, reflections distort the scene, and moods blur. Ambiguous light holds multiple emotions at once.",
      cta: "Enter Ambiguity",
      href: "ambiguity.html",
      image: "images/ambiguity6.JPG",
      className: "state-ambiguity",
    },
  ];

  function setLightState(index) {
    const state = lightStates[index];
    if (!state || !landing2) return;

    // Remove previous state class
    lightStates.forEach((s) => {
      landing2.classList.remove(s.className);
    });
    landing2.classList.add(state.className);

    // Text block
    if (headingEl) headingEl.textContent = state.heading;
    if (descriptionEl) descriptionEl.textContent = state.description;
    if (ctaEl) {
      ctaEl.textContent = state.cta;
      ctaEl.href = state.href;
    }

    // Dial text
    if (dialTitleEl) dialTitleEl.textContent = state.heading;
    if (dialSubtitleEl) dialSubtitleEl.textContent = state.subtitle;

    // Image
    if (imageEl) {
      imageEl.src = state.image;
      imageEl.alt = `${state.label} city light`;
    }

    // Slider labels (font-weight)
    labelButtons.forEach((btn) => {
      btn.classList.remove("active");
      if (btn.dataset.sliderLabel === String(index)) {
        btn.classList.add("active");
      }
    });
  }

  if (slider) {
    slider.addEventListener("input", (event) => {
      const value = Number(event.target.value);
      setLightState(value);
    });
  }

  labelButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = Number(btn.dataset.sliderLabel || 0);
      if (slider) slider.value = String(value);
      setLightState(value);
    });
  });

  // 초기 상태 Warmth
  setLightState(0);

  /* ===========================
   * LANDING 3 – 4 QUADRANT GALLERY (부드러운 crossfade)
   * =========================== */

  const quadrantEls = document.querySelectorAll(".mode-quadrant");

  const modeConfig = {
    warmth: {
      label: "Warmth",
      images: [
        "images/warmth1.jpeg",
        "images/warmth2.jpeg",
        "images/warmth3.jpeg",
        "images/warmth4.jpeg",
        "images/warmth5.jpeg",
        "images/warmth6.jpeg",
        "images/warmth7.jpeg",
        "images/warmth8.jpeg",
      ],
    },
    distance: {
      label: "Distance",
      images: [
        "images/distance1.JPG",
        "images/distance2.JPG",
        "images/distance3.JPG",
        "images/distance4.JPG",
        "images/distance5.JPG",
        "images/distance6.JPG",
        "images/distance7.JPG",
      ],
    },
    clarity: {
      label: "Clarity",
      images: [
        "images/clarity2.JPG",
        "images/clarity3.JPG",
        "images/clarity4.jpeg",
        "images/clarity5.JPG",
        "images/clarity7.JPG",
        "images/clarity8.JPG",
      ],
    },
    ambiguity: {
      label: "Ambiguity",
      images: [
        "images/ambiguity1.JPG",
        "images/ambiguity2.JPG",
        "images/ambiguity3.JPG",
        "images/ambiguity4.JPG",
        "images/ambiguity5.JPG",
        "images/ambiguity6.JPG",
      ],
    },
  };

  const modeIndices = {
    warmth: 0,
    distance: 0,
    clarity: 0,
    ambiguity: 0,
  };

  // 각 사분면 안에 crossfade용 두 레이어 (.mode-bg-bottom, .mode-bg-top)를 만들어줌
  quadrantEls.forEach((quad) => {
    const mode = quad.dataset.mode;
    const cfg = modeConfig[mode];
    if (!cfg) return;

    const bgBottom = document.createElement("div");
    bgBottom.className = "mode-bg mode-bg-bottom";

    const bgTop = document.createElement("div");
    bgTop.className = "mode-bg mode-bg-top";

    // background 레이어를 제일 아래에 넣고, overlay/label은 그 위에 오게 유지
    quad.insertBefore(bgBottom, quad.firstChild);
    quad.insertBefore(bgTop, quad.firstChild);

    // 초기 이미지 설정 (첫 번째 이미지로 시작)
    const firstSrc = cfg.images[0];
    modeIndices[mode] = 0;
    bgBottom.style.backgroundImage = `url("${firstSrc}")`;
    bgTop.style.backgroundImage = `url("${firstSrc}")`;
  });

  // 부드러운 crossfade를 수행하는 함수
  function crossfadeToNext(mode) {
    const cfg = modeConfig[mode];
    const quad = document.querySelector(`.mode-quadrant[data-mode="${mode}"]`);
    if (!cfg || !quad) return;

    const bgTop = quad.querySelector(".mode-bg-top");
    const bgBottom = quad.querySelector(".mode-bg-bottom");
    if (!bgTop || !bgBottom) return;

    const currentIndex = modeIndices[mode];
    const nextIndex = (currentIndex + 1) % cfg.images.length;
    modeIndices[mode] = nextIndex;

    const nextSrc = cfg.images[nextIndex];

    // 다음 이미지를 위 레이어에 세팅하고 opacity 0 → 1로 올리면서 crossfade
    bgTop.style.backgroundImage = `url("${nextSrc}")`;

    // reflow 강제해서 transition 제대로 시작하게 하기
    // eslint-disable-next-line no-unused-expressions
    bgTop.offsetWidth;

    bgTop.style.opacity = "1";

    // 트랜지션 끝나면 bottom도 같은 이미지로 맞춰주고, top은 다시 0으로
    bgTop.addEventListener(
      "transitionend",
      () => {
        bgBottom.style.backgroundImage = `url("${nextSrc}")`;
        bgTop.style.opacity = "0";
      },
      { once: true }
    );
  }

  // 4개 모드 각각 슬라이드쇼 (7초마다 다음 이미지로 crossfade)
  setInterval(() => {
    Object.keys(modeConfig).forEach((mode) => {
      crossfadeToNext(mode);
    });
  }, 5000);

  /* ===========================
   * LIGHTBOX FOR LANDING 3
   * =========================== */

  const modeLightbox = document.getElementById("modeLightbox");
  const modeLightboxImg = document.getElementById("modeLightboxImage");
  const modeLightboxLabel = document.getElementById("modeLightboxLabel");
  const btnModeClose = document.querySelector(".mode-lightbox-close");
  const btnModePrev = document.querySelector(".mode-lightbox-prev");
  const btnModeNext = document.querySelector(".mode-lightbox-next");

  let currentMode = null;
  let currentModeIndex = 0;

  function openModeLightbox(mode, fromIndex = 0) {
    const cfg = modeConfig[mode];
    if (!cfg || !modeLightbox || !modeLightboxImg || !modeLightboxLabel) return;

    currentMode = mode;
    currentModeIndex = fromIndex;

    modeLightboxImg.src = cfg.images[currentModeIndex];
    modeLightboxLabel.textContent = cfg.label;
    modeLightbox.classList.add("is-open");
    modeLightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModeLightbox() {
    if (!modeLightbox) return;
    modeLightbox.classList.remove("is-open");
    modeLightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function showModeNext() {
    if (!currentMode) return;
    const cfg = modeConfig[currentMode];
    currentModeIndex = (currentModeIndex + 1) % cfg.images.length;
    modeLightboxImg.src = cfg.images[currentModeIndex];
  }

  function showModePrev() {
    if (!currentMode) return;
    const cfg = modeConfig[currentMode];
    currentModeIndex =
      (currentModeIndex - 1 + cfg.images.length) % cfg.images.length;
    modeLightboxImg.src = cfg.images[currentModeIndex];
  }

  // 각 사분면 클릭 → 현재 index 기준으로 해당 모드 라이트박스 오픈
  quadrantEls.forEach((quad) => {
    quad.addEventListener("click", () => {
      const mode = quad.dataset.mode;
      const idx = modeIndices[mode] || 0;
      openModeLightbox(mode, idx);
    });
  });

  if (btnModeClose) {
    btnModeClose.addEventListener("click", closeModeLightbox);
  }
  if (btnModeNext) {
    btnModeNext.addEventListener("click", (e) => {
      e.stopPropagation();
      showModeNext();
    });
  }
  if (btnModePrev) {
    btnModePrev.addEventListener("click", (e) => {
      e.stopPropagation();
      showModePrev();
    });
  }

  if (modeLightbox) {
    modeLightbox.addEventListener("click", (e) => {
      if (e.target === modeLightbox) {
        closeModeLightbox();
      }
    });
  }

  // ESC / 화살표로 제어
  document.addEventListener("keydown", (e) => {
    if (!modeLightbox || !modeLightbox.classList.contains("is-open")) return;

    if (e.key === "Escape") {
      closeModeLightbox();
    } else if (e.key === "ArrowRight") {
      showModeNext();
    } else if (e.key === "ArrowLeft") {
      showModePrev();
    }
  });
});
