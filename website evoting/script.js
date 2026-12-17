const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Buka navigasi' : 'Tutup navigasi');
  mainNav.classList.toggle('open', !isOpen);
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Buka navigasi');
    mainNav.classList.remove('open');
  });
});

const shortDescription = document.getElementById('short-description');
const shortCount = document.getElementById('short-count');
shortCount.textContent = `${shortDescription.textContent.length}/80 karakter`;

const longDescription = document.getElementById('long-description');
const longCount = document.getElementById('long-count');
const longText = longDescription.innerText.replace(/\n{2,}/g, '\n\n').trim();
longCount.textContent = `${longText.length} karakter`;

async function copyText(text, button) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const temporaryInput = document.createElement('textarea');
    temporaryInput.value = text;
    temporaryInput.setAttribute('readonly', '');
    temporaryInput.style.position = 'fixed';
    temporaryInput.style.opacity = '0';
    document.body.append(temporaryInput);
    temporaryInput.select();
    document.execCommand('copy');
    temporaryInput.remove();
  }

  const originalLabel = button.innerHTML;
  button.innerHTML = '<span aria-hidden="true">✓</span> Tersalin';
  button.classList.add('copied');
  const feedback = document.querySelector('.copy-feedback');
  if (feedback) feedback.textContent = 'Teks berhasil disalin. Silakan sesuaikan dengan informasi resmi kampus.';
  window.setTimeout(() => {
    button.innerHTML = originalLabel;
    button.classList.remove('copied');
    if (feedback) feedback.textContent = '';
  }, 2400);
}

document.querySelectorAll('[data-copy]').forEach((button) => {
  button.addEventListener('click', () => {
    const target = document.getElementById(button.dataset.copy);
    const text = button.dataset.copy === 'long-description'
      ? target.innerText.replace(/\n{2,}/g, '\n\n').trim()
      : target.textContent.trim();
    copyText(text, button);
  });
});
