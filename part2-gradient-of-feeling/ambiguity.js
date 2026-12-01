document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll(".ambiguity-section");
  const dots = document.querySelectorAll(".ambiguity-progress-dots li");
  const galleryItems = document.querySelectorAll(".gallery-item");
  const sectionImages = document.querySelectorAll(".ambiguity-image img");

  /* ===========================
   * PROGRESS + SECTION FADE IN
   * =========================== */

  dots.forEach((dot, index) => {
    if (!dot.dataset.step) {
      dot.dataset.step = String(index + 1);
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const section = entry.target;
        const step = section.dataset.step;

        if (entry.isIntersecting) {
          section.classList.add("is-visible");

          // progress dot sync
          dots.forEach((dot) => {
            dot.classList.toggle("active", dot.dataset.step === step);
          });

          // gallery active sync
          galleryItems.forEach((item) => {
            item.classList.toggle(
              "active",
              item.dataset.targetStep === step
            );
          });
        }
      });
    },
    {
      threshold: 0.35,
    }
  );

  sections.forEach((section) => observer.observe(section));

  // 갤러리 썸네일 클릭 → 해당 섹션으로 스크롤
  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const step = item.dataset.targetStep;
      const targetSection = document.querySelector(
        `.ambiguity-section[data-step="${step}"]`
      );

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  /* ===========================
   * FULLSCREEN LIGHTBOX
   * =========================== */

  const lightbox = document.getElementById("lightbox-ambiguity");
  const lightboxImg = document.getElementById("lightbox-ambiguity-image");
  const btnClose = document.querySelector("#lightbox-ambiguity .lightbox-close");
  const btnPrev = document.querySelector("#lightbox-ambiguity .lightbox-prev");
  const btnNext = document.querySelector("#lightbox-ambiguity .lightbox-next");

  const imageList = Array.from(sectionImages).map((img) => img.src);
  let currentIndex = 0;

  function openLightbox(index) {
    if (!lightbox || !lightboxImg) return;
    currentIndex = index;
    lightboxImg.src = imageList[currentIndex];
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % imageList.length;
    if (lightboxImg) {
      lightboxImg.src = imageList[currentIndex];
    }
  }

  function showPrev() {
    currentIndex = (currentIndex - 1 + imageList.length) % imageList.length;
    if (lightboxImg) {
      lightboxImg.src = imageList[currentIndex];
    }
  }

  // 메인 섹션 사진 클릭 → 라이트박스
  sectionImages.forEach((img, index) => {
    img.addEventListener("click", () => openLightbox(index));
  });

  // 버튼 이벤트
  if (btnClose) {
    btnClose.addEventListener("click", closeLightbox);
  }
  if (btnNext) {
    btnNext.addEventListener("click", (e) => {
      e.stopPropagation();
      showNext();
    });
  }
  if (btnPrev) {
    btnPrev.addEventListener("click", (e) => {
      e.stopPropagation();
      showPrev();
    });
  }

  // 라이트박스 배경 클릭 시 닫기
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  // 키보드 ESC / ← → 지원
  document.addEventListener("keydown", (e) => {
    if (!lightbox || !lightbox.classList.contains("is-open")) return;

    if (e.key === "Escape") {
      closeLightbox();
    } else if (e.key === "ArrowRight") {
      showNext();
    } else if (e.key === "ArrowLeft") {
      showPrev();
    }
  });
});
