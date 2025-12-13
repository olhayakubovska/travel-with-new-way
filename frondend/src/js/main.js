document.addEventListener('DOMContentLoaded', function() {
  const menuToggle = document.getElementById('menuToggle');
  const sidebar = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const closeSidebar = document.getElementById('closeSidebar');
  const themeToggle = document.getElementById('themeToggle');
  const langBtn = document.getElementById('langBtn');
  const langMenu = document.getElementById('langMenu');
  const userBtn = document.getElementById('userBtn');
  const userMenu = document.getElementById('userMenu');

  if (menuToggle) {
    menuToggle.addEventListener('click', function() {
      sidebar.classList.add('active');
      sidebarOverlay.classList.add('active');
    });
  }

  if (closeSidebar) {
    closeSidebar.addEventListener('click', function() {
      sidebar.classList.remove('active');
      sidebarOverlay.classList.remove('active');
    });
  }

  if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', function() {
      sidebar.classList.remove('active');
      sidebarOverlay.classList.remove('active');
    });
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function() {
      document.documentElement.classList.toggle('dark');
      localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    });

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    }
  }

  if (langBtn && langMenu) {
    langBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      langMenu.classList.toggle('active');
      if (userMenu) userMenu.classList.remove('active');
    });
  }

  if (userBtn && userMenu) {
    userBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      userMenu.classList.toggle('active');
      if (langMenu) langMenu.classList.remove('active');
    });
  }

  document.addEventListener('click', function() {
    if (langMenu) langMenu.classList.remove('active');
    if (userMenu) userMenu.classList.remove('active');
  });

  const heroSlides = document.querySelectorAll('.hero-slide');
  const heroDots = document.querySelectorAll('.hero-dot');
  const prevSlide = document.getElementById('prevSlide');
  const nextSlide = document.getElementById('nextSlide');
  const playPause = document.getElementById('playPause');
  let currentSlide = 0;
  let isPlaying = true;
  let slideInterval;

  function showSlide(index) {
    heroSlides.forEach(slide => slide.classList.remove('active'));
    heroDots.forEach(dot => dot.classList.remove('active'));
    
    if (heroSlides[index]) {
      heroSlides[index].classList.add('active');
    }
    if (heroDots[index]) {
      heroDots[index].classList.add('active');
    }
    currentSlide = index;
  }

  function nextSlideFunc() {
    currentSlide = (currentSlide + 1) % heroSlides.length;
    showSlide(currentSlide);
  }

  function prevSlideFunc() {
    currentSlide = (currentSlide - 1 + heroSlides.length) % heroSlides.length;
    showSlide(currentSlide);
  }

  function startSlideshow() {
    isPlaying = true;
    if (playPause) playPause.classList.add('playing');
    slideInterval = setInterval(nextSlideFunc, 6000);
  }

  function stopSlideshow() {
    isPlaying = false;
    if (playPause) playPause.classList.remove('playing');
    clearInterval(slideInterval);
  }

  if (heroSlides.length > 0) {
    startSlideshow();

    if (prevSlide) {
      prevSlide.addEventListener('click', function() {
        stopSlideshow();
        prevSlideFunc();
      });
    }

    if (nextSlide) {
      nextSlide.addEventListener('click', function() {
        stopSlideshow();
        nextSlideFunc();
      });
    }

    if (playPause) {
      playPause.addEventListener('click', function() {
        if (isPlaying) {
          stopSlideshow();
        } else {
          startSlideshow();
        }
      });
    }

    heroDots.forEach((dot, index) => {
      dot.addEventListener('click', function() {
        stopSlideshow();
        showSlide(index);
      });
    });
  }
});
