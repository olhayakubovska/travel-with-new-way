document.addEventListener('DOMContentLoaded', function() {
  const tabTriggers = document.querySelectorAll('.tab-trigger');
  const tabContents = document.querySelectorAll('.tab-content');
  const openConsultation = document.getElementById('openConsultation');
  const openBooking = document.getElementById('openBooking');
  const consultationDrawer = document.getElementById('consultationDrawer');
  const bookingDrawer = document.getElementById('bookingDrawer');
  const closeConsultation = document.getElementById('closeConsultation');
  const closeBooking = document.getElementById('closeBooking');

  tabTriggers.forEach(trigger => {
    trigger.addEventListener('click', function() {
      const targetTab = this.getAttribute('data-tab');
      
      tabTriggers.forEach(t => t.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      
      this.classList.add('active');
      const targetContent = document.getElementById(targetTab);
      if (targetContent) {
        targetContent.classList.add('active');
      }
    });
  });

  if (openConsultation && consultationDrawer) {
    openConsultation.addEventListener('click', function() {
      consultationDrawer.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  }

  if (openBooking && bookingDrawer) {
    openBooking.addEventListener('click', function() {
      bookingDrawer.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  }

  if (closeConsultation && consultationDrawer) {
    closeConsultation.addEventListener('click', function() {
      consultationDrawer.classList.remove('active');
      document.body.style.overflow = '';
    });

    consultationDrawer.querySelector('.drawer-overlay').addEventListener('click', function() {
      consultationDrawer.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  if (closeBooking && bookingDrawer) {
    closeBooking.addEventListener('click', function() {
      bookingDrawer.classList.remove('active');
      document.body.style.overflow = '';
    });

    bookingDrawer.querySelector('.drawer-overlay').addEventListener('click', function() {
      bookingDrawer.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  const consultationForm = consultationDrawer ? consultationDrawer.querySelector('form') : null;
  const bookingForm = bookingDrawer ? bookingDrawer.querySelector('form') : null;

  if (consultationForm) {
    consultationForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Thank you for your consultation request! We will contact you soon.');
      consultationDrawer.classList.remove('active');
      document.body.style.overflow = '';
      this.reset();
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Thank you for your booking! We will contact you to confirm the details.');
      bookingDrawer.classList.remove('active');
      document.body.style.overflow = '';
      this.reset();
    });
  }

  const galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach(item => {
    item.addEventListener('click', function() {
      const img = this.querySelector('img');
      if (img) {
        const modal = document.createElement('div');
        modal.className = 'gallery-modal';
        modal.innerHTML = `
          <div class="gallery-modal-overlay"></div>
          <div class="gallery-modal-content">
            <button class="gallery-modal-close">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
            <img src="${img.src}" alt="${img.alt}">
          </div>
        `;
        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';

        const closeModal = () => {
          modal.remove();
          document.body.style.overflow = '';
        };

        modal.querySelector('.gallery-modal-overlay').addEventListener('click', closeModal);
        modal.querySelector('.gallery-modal-close').addEventListener('click', closeModal);
      }
    });
  });
});
