document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(btn => {
    btn.addEventListener('click', () => {
      const faqItem = btn.parentElement;
      const faqAnswer = btn.nextElementSibling;
      const isActive = faqItem.classList.contains('active');

      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
        if (item.querySelector('.faq-answer')) {
          item.querySelector('.faq-answer').style.maxHeight = null;
        }
      });

      if (!isActive) {
        faqItem.classList.add('active');
        faqAnswer.style.maxHeight = faqAnswer.scrollHeight + 'px';
      }
    });
  });

  const orderModal = document.getElementById('orderModal');
  const openModalBtn = document.getElementById('openModalBtn');
  const closeModalBtn = document.getElementById('closeModalBtn');

  if (openModalBtn && orderModal) {
    openModalBtn.addEventListener('click', () => {
      openOrderModal();
    });
  }

  if (closeModalBtn && orderModal) {
    closeModalBtn.addEventListener('click', () => {
      orderModal.classList.remove('active');
    });
  }

  window.addEventListener('click', (e) => {
    if (e.target === orderModal) {
      orderModal.classList.remove('active');
    }
  });
});

function openOrderModal(serviceName = '') {
  const orderModal = document.getElementById('orderModal');
  const serviceType = document.getElementById('serviceType');
  
  if (serviceName && serviceType) {
    if (serviceName.includes('Corset')) {
      serviceType.value = 'corset-dress';
    } else if (serviceName.includes('Runway') || serviceName.includes('RSVP')) {
      serviceType.value = 'runway-rsvp';
    }
  }

  if (orderModal) {
    orderModal.classList.add('active');
  }
}

function handleFormSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('clientName').value;
  alert('Thank you, ' + name + '! Your inquiry has been sent to RENSI Atelier.');
  document.getElementById('orderModal').classList.remove('active');
}
