document.addEventListener("DOMContentLoaded", function() {
  try {
    // ===== Price Filter Functionality =====
    const priceFilterButtons = document.querySelectorAll('.price-filter-btn');
    const categoryItems = document.querySelectorAll('.category-item');
    const productCards = document.querySelectorAll('.product-card');
    
    function filterByPrice(min, max) {
      // Filter category items
      categoryItems.forEach(item => {
        const price = parseInt(item.getAttribute('data-price'));
        if (price >= min && price <= max) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
      
      // Filter product cards
      productCards.forEach(card => {
        const price = parseInt(card.getAttribute('data-price'));
        if (price >= min && price <= max) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
      
      // Update active state of buttons
      priceFilterButtons.forEach(btn => {
        btn.classList.remove('active');
        if (parseInt(btn.getAttribute('data-min')) === min && 
            parseInt(btn.getAttribute('data-max')) === max) {
          btn.classList.add('active');
        }
      });
    }
    
    // Add click event to all filter buttons
    priceFilterButtons.forEach(button => {
      button.addEventListener('click', function() {
        const min = parseInt(this.getAttribute('data-min'));
        const max = parseInt(this.getAttribute('data-max'));
        filterByPrice(min, max);
      });
    });
    
    // Initialize with all items visible
    filterByPrice(0, 9999999);

    // ===== Deals Section Scroll Functionality =====
    const scrollContainer = document.querySelector(".deals-grid");
    const dealsSection = document.querySelector(".deals-section");

    // Check if required elements exist
    if (!scrollContainer || !dealsSection) {
      console.error("Required elements not found");
      return;
    }

    // Create left/right buttons
    const leftBtn = document.createElement("button");
    const rightBtn = document.createElement("button");

    leftBtn.innerHTML = "&#8678;";
    rightBtn.innerHTML = "&#8680;";

    leftBtn.className = "scroll-btn left";
    rightBtn.className = "scroll-btn right";

    // Insert buttons
    dealsSection.appendChild(leftBtn);
    dealsSection.appendChild(rightBtn);

    // Scroll functions
    leftBtn.addEventListener("click", () => {
      scrollContainer.scrollBy({
        left: -300,
        behavior: "smooth"
      });
    });

    rightBtn.addEventListener("click", () => {
      scrollContainer.scrollBy({
        left: 300,
        behavior: "smooth"
      });
    });

  } catch (error) {
    console.error("Error in initialization:", error);
  }
});

// ===== Scroll to Top Button =====
const scrollToTopBtn = document.getElementById("scrollToTopBtn");

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    scrollToTopBtn.style.display = "block";
  } else {
    scrollToTopBtn.style.display = "none";
  }
});

scrollToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// ===== Help Button =====
const helpButton = document.getElementById("helpButton");

helpButton.addEventListener("click", () => {
  alert("Need help? Contact our customer support at support@novatechroot.com");
});