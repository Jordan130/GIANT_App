const content = document.getElementById("content");
const slides = document.querySelectorAll('.carousel-slide');
const prevBtn = document.querySelector('.carousel-prev');
const nextBtn = document.querySelector('.carousel-next');
let currentSlide = 0;

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
    });
}

prevBtn.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
});

nextBtn.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
});

/* -------------------------
   Home Screen
-------------------------- */
function loadHome() {
  content.innerHTML = `
    <div class="carousel">
  <div class="carousel-slide active">
    <div class="welcome-box">
      <h2>Welcome</h2>
      <p>Quick reference for Relief Manager duties.</p>
      <p>Use during emergencies or closing.</p>
    </div>
  </div>

  <div class="carousel-slide">
    <div class="welcome-box">
      <h2>Power Outages</h2>
      <p>Step-by-step guide for handling power outages.</p>
    </div>
  </div>

  <div class="carousel-slide">
    <div class="welcome-box">
      <h2>Recalls</h2>
      <p>Instructions for completing product recalls.</p>
    </div>
  </div>

  <div class="carousel-slide">
    <div class="welcome-box">
      <h2>Store Closing</h2>
      <p>Final steps for closing the store safely.</p>
    </div>
  </div>

  <button class="carousel-prev">&#10094;</button>
  <button class="carousel-next">&#10095;</button>
  <div class="carousel-progress"><div class="progress-fill"></div></div>
</div>

  `
  ;
  
  initCarousel(); // initialize carousel after HTML exists
}

/* -------------------------
   Procedure Renderer
-------------------------- */
function renderProcedure(proc, isEmergency = false) {
  let html = `
    <div class="section ${isEmergency ? "emergency" : ""}">
      <h2>${proc.title}</h2>
  `;

  proc.sections.forEach(section => {
    html += `<h3>${section.heading}</h3>`;

    section.steps.forEach((step, i) => {
      const key = `${proc.title}-${section.heading}-${i}`;
      const checked = localStorage.getItem(key) === "true";

      html += `
        <div class="step">
          <input 
            type="checkbox"
            ${checked ? "checked" : ""}
            onchange="localStorage.setItem('${key}', this.checked)"
          >
          <span>${step}</span>
        </div>
      `;
    });
  });

  html += `</div>`;
  content.innerHTML = html;
}

/* -------------------------
   Navigation Loaders
-------------------------- */
function loadEmergencies() {
  renderProcedure(procedures.powerOutage, true);
}

function loadRecalls() {
  renderProcedure(procedures.recalls, true);
}

function loadClosing() {
  renderProcedure(procedures.closingManager, true);
}

/* -------------------------
   Emergency Loaders
-------------------------- */
function loadPowerOutage() {
  renderProcedure(procedures.powerOutage, true);
}

function loadFire() {
  renderProcedure(procedures.fire, true);
}

function loadInjuredCustomer() {
  renderProcedure(procedures.injuredCustomer, true);
}

function loadInjuredTeamMember() {
  renderProcedure(procedures.injuredTeamMember, true);
}

function loadChemicalSpill() {
  renderProcedure(procedures.chemicalSpill, true);
}

/* -------------------------
   App Init
-------------------------- */
loadHome();

function initCarousel() {
  const slides = document.querySelectorAll(".carousel-slide");
  const prevBtn = document.querySelector(".carousel-prev");
  const nextBtn = document.querySelector(".carousel-next");
  const progressFill = document.querySelector(".progress-fill");
  
  if (!slides.length) return; // exit if no slides found

  let currentSlide = 0;
  let slideInterval = 10000; // 10 seconds
  let progress = 0;
  let progressTimer;

  function showSlide(index) {
    slides.forEach((slide, i) => slide.classList.toggle("active", i === index));
    currentSlide = index;
    resetProgress();
  }

  function nextSlide() {
    showSlide((currentSlide + 1) % slides.length);
  }

  function prevSlide() {
    showSlide((currentSlide - 1 + slides.length) % slides.length);
  }

  function startProgress() {
    progress = 0;
    progressTimer = setInterval(() => {
      progress += 100 / (slideInterval / 100);
      if(progress >= 100) {
        nextSlide();
        progress = 0;
      }
      progressFill.style.width = `${progress}%`;
    }, 100);
  }

  function resetProgress() {
    clearInterval(progressTimer);
    startProgress();
  }

  prevBtn.addEventListener("click", prevSlide);
  nextBtn.addEventListener("click", nextSlide);

  showSlide(0);
  startProgress();
}

