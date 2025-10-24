 
function setupPagination(section) {
    const containers = section.querySelectorAll('.pagination-container');
    const prevBtn = section.querySelector('.prevBtn');
    const nextBtn = section.querySelector('.nextBtn');
    const pageNumbersDiv = section.querySelector('.pageNumbers');

    let currentPage = 1;
    let itemsPerPage = getItemsPerPage();  

    function getItemsPerPage() {
      if (window.innerWidth < 600) return 1;   // mobile
      if (window.innerWidth < 900) return 2;   // tablet
      return 4;                                // desktop
    }

    function getTotalPages() {
      return Math.ceil(containers.length / itemsPerPage);
    }

    function showPage(page) {
      containers.forEach((box) => (box.style.display = 'none'));
      const start = (page - 1) * itemsPerPage;
      const end = start + itemsPerPage;

      for (let i = start; i < end && i < containers.length; i++) {
        containers[i].style.display = 'flex';
      }

      updateButtons();
    }

    function createPageNumbers() {
      pageNumbersDiv.innerHTML = '';
      const totalPages = getTotalPages();
      for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement('button');
        btn.textContent = i;
        btn.addEventListener('click', () => {
          currentPage = i;
          showPage(currentPage);
        });
        pageNumbersDiv.appendChild(btn);
      }
    }

    function updateButtons() {
      const totalPages = getTotalPages();
      const allBtns = pageNumbersDiv.querySelectorAll('button');
      allBtns.forEach((btn, index) => {
        btn.style.backgroundColor = index + 1 === currentPage ? '#F4F4F4' : '';
      });

      prevBtn.disabled = currentPage === 1;
      nextBtn.disabled = currentPage === totalPages;
    }

    // Navigation buttons
    prevBtn.addEventListener('click', () => {
      if (currentPage > 1) {
        currentPage--;
        showPage(currentPage);
      }
    });

    nextBtn.addEventListener('click', () => {
      const totalPages = getTotalPages();
      if (currentPage < totalPages) {
        currentPage++;
        showPage(currentPage);
      }
    });

    
    window.addEventListener('resize', () => {
      const newItemsPerPage = getItemsPerPage();
      if (newItemsPerPage !== itemsPerPage) {
        itemsPerPage = newItemsPerPage;
        currentPage = 1; // reset to first page
        createPageNumbers();
        showPage(currentPage);
      }
    });

 
    createPageNumbers();
    showPage(currentPage);
  }


  document.querySelectorAll('.paginated-section').forEach((section) => {
    setupPagination(section);
  });


  // Review container

  const cards = document.querySelectorAll(".review-card");
        const dots = document.querySelectorAll(".dot");
        const prevBtn = document.querySelector(".prev");
        const nextBtn = document.querySelector(".next");

        let index = 0;

        function showReview(i) {
        cards.forEach(card => card.classList.remove("active"));
        dots.forEach(dot => dot.classList.remove("active"));

        cards[i].classList.add("active");
        dots[i].classList.add("active");
        }

        nextBtn.addEventListener("click", () => {
        index = (index + 1) % cards.length;
        showReview(index);
        });

        prevBtn.addEventListener("click", () => {
        index = (index - 1 + cards.length) % cards.length;
        showReview(index);
        });

        dots.forEach((dot, i) => {
        dot.addEventListener("click", () => {
            index = i;
            showReview(index);
        });
        });
