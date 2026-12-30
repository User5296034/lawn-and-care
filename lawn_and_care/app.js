document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Quote form: prepare an email for the visitor to review and send.
  const form = document.getElementById('quoteForm');
  if (!form) return;

  const serviceSelect = form.elements.namedItem('service');
  const serviceParam = new URLSearchParams(window.location.search).get('service');
  const serviceMap = {
    mowing: 'Lawn mowing',
    trimming: 'Line trimming and edging',
    hedge_trimming: 'Hedge trimming',
    leaf_collection: 'Leaf collection',
    garden_cleanups: 'Garden clean-up',
    scarifying: 'Lawn scarifying',
    pressure_washing: 'Pressure washing'
  };

  if (serviceParam && serviceSelect && serviceMap[serviceParam]) {
    serviceSelect.value = serviceMap[serviceParam];
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const recipient = 'lawnandcare.services@protonmail.com';
    const status = document.getElementById('form-status');

    if (!status) return;

    if (recipient === 'REPLACE_WITH_BUSINESS_EMAIL') {
      status.textContent =
        'The form layout is working. Before publishing, add the business email address in app.js.';
      return;
    }

    const subject = `Lawn & Care quote enquiry - ${data.get('service')}`;
    const body = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Service: ${data.get('service')}`,
      '',
      'Job details:',
      data.get('message')
    ].join('\n');

    window.location.href =
      `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    status.textContent =
      'Your email application should open with the enquiry prepared. Please review and send it there.';
  });
});
