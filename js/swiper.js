document.addEventListener("DOMContentLoaded", function () {
  const carouselContent = document.querySelector(".swiper-wrapper");

  if (!carouselContent) {
    console.error("❌ Erreur: '.swiper-wrapper' est introuvable !");
    return;
  }

  for (let i = 1; i <= 15; i++) {
    const slide = document.createElement("div");
    slide.classList.add("swiper-slide");
    slide.innerHTML = `
      <img src="./images/bouquet${i}.jpg" alt="Bouquet ${i}" />
      <h3>Bouquet ${i}</h3>
    `;
    carouselContent.appendChild(slide);
  }

  new Swiper(".galerie-swiper", {
    loop: true,
    spaceBetween: 20,
    slidesPerView: 1,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    effect: "slide", // Tu peux tester 'fade' ou 'coverflow' aussi
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
      },
      1024: {
        slidesPerView: 3,
      },
    },
  });
});
