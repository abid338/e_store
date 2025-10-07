 document.addEventListener("DOMContentLoaded", function () {
        // Promo slider functionality
        const promoItems = document.querySelectorAll(".promo-item");
        let currentPromo = 0;

        function showNextPromo() {
          promoItems[currentPromo].classList.remove("active");
          currentPromo = (currentPromo + 1) % promoItems.length;
          promoItems[currentPromo].classList.add("active");
        }

        // Change promo every 3 seconds
        if (promoItems.length > 0) {
          setInterval(showNextPromo, 3000);
        }

        // Scroll to top functionality
        const scrollButton = document.querySelector(".scroll-to-top");

        window.addEventListener("scroll", function () {
          if (window.pageYOffset > 300) {
            scrollButton.style.display = "flex";
          } else {
            scrollButton.style.display = "none";
          }
        });

        // Filter functionality
        const filterTabs = document.querySelectorAll(".filter-tab");
        const productCards = document.querySelectorAll(".filter-product-card");

        filterTabs.forEach((tab) => {
          tab.addEventListener("click", function () {
            const category = this.getAttribute("data-category");

            // Update active tab
            filterTabs.forEach((t) => {
              t.classList.remove("active");
              t.classList.add("btn-light");
              t.classList.remove("btn-primary");
            });
            this.classList.add("active");
            this.classList.remove("btn-light");
            this.classList.add("btn-primary");

            // Filter products
            productCards.forEach((card) => {
              const cardCategory = card.getAttribute("data-category");

              if (category === "all" || cardCategory === category) {
                card.style.display = "block";
              } else {
                card.style.display = "none";
              }
            });
          });
        });

        // Initialize slider
        initSlider();
      });

      function scrollToTop() {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      }

      function slideProducts(direction) {
        const slider = document.getElementById("sliderWrapper");
        if (!slider) return;

        const cardWidth =
          document.querySelector(".slider-card").offsetWidth + 16;
        const scrollAmount = cardWidth * 2 * direction;

        slider.scrollBy({
          left: scrollAmount,
          behavior: "smooth",
        });
      }

      function initSlider() {
        const slider = document.getElementById("sliderWrapper");
        if (!slider) return;

        // Make slider scrollable on mobile
        slider.style.overflowX = "auto";
        slider.style.scrollSnapType = "x mandatory";
        slider.style.paddingBottom = "10px";

        // Add scroll snap to slider cards
        const sliderCards = document.querySelectorAll(".slider-card");
        sliderCards.forEach((card) => {
          card.style.scrollSnapAlign = "start";
        });

        // Touch events for better mobile scrolling
        let startX;
        let scrollLeft;

        slider.addEventListener("touchstart", (e) => {
          startX = e.touches[0].pageX - slider.offsetLeft;
          scrollLeft = slider.scrollLeft;
        });

        slider.addEventListener("touchmove", (e) => {
          if (!startX) return;
          const x = e.touches[0].pageX - slider.offsetLeft;
          const walk = (x - startX) * 2;
          slider.scrollLeft = scrollLeft - walk;
        });

        slider.addEventListener("touchend", () => {
          startX = null;
        });
      }