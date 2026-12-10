// ===== Генерация летающих частиц (Искры) =====
function createParticles() {
  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed'; canvas.style.top = '0'; canvas.style.left = '0';
  canvas.style.width = '100%'; canvas.style.height = '100%'; canvas.style.pointerEvents = 'none'; canvas.style.zIndex = '-1';
  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  for (let i = 0; i < 50; i++) {
    particles.push({
      x: Math.random() * width, y: Math.random() * height,
      radius: Math.random() * 2 + 0.5,
      speedX: (Math.random() - 0.5) * 0.5, speedY: (Math.random() - 0.5) * 0.5 - 0.2,
      opacity: Math.random() * 0.5 + 0.1
    });
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.x += p.speedX; p.y += p.speedY;
      if (p.x < 0) p.x = width; if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height; if (p.y > height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 26, 26, ${p.opacity})`;
      ctx.shadowBlur = 10; ctx.shadowColor = '#ff1a1a';
      ctx.fill();
    });
    requestAnimationFrame(animate);
  }
  animate();
}
createParticles();

// ===== Скролл-анимации =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.fade-in-scroll').forEach((el) => observer.observe(el));

// ===== Логика формы =====
const form = document.getElementById('questionsForm');
const resultBlock = document.getElementById('resultBlock');
const copyBtn = document.getElementById('copyBtn');
const downloadBtn = document.getElementById('downloadBtn');
const statusMsg = document.getElementById('statusMsg');
let finalText = "";

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    
    finalText = `Ответы:\n\n1. Как ты сейчас?\n→ ${data.get('q1')}\n\n2. Ты счастлива?\n→ ${data.get('q2')}\n\n3. Что ты чувствуешь?\n→ ${data.get('q3') || '—'}\n\n4. Напоследок?\n→ ${data.get('q4') || '—'}`;

    form.style.display = 'none';
    resultBlock.style.display = 'block';
    const h2 = document.querySelector('.questions h2');
    if(h2) { h2.textContent = 'ответы готовы'; h2.style.color = '#ff1a1a'; }
  });

  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(finalText).then(() => { statusMsg.textContent = 'Скопировано! Вставь в ЛС.'; });
  });

  downloadBtn.addEventListener('click', () => {
    const blob = new Blob([finalText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'Ответы.txt'; a.click();
    URL.revokeObjectURL(url);
    statusMsg.textContent = 'Файл скачан!';
  });
}

// ===== Полноэкранный просмотр фото (Lightbox) =====
document.addEventListener('DOMContentLoaded', () => {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  const lightboxImg = document.getElementById('lightbox-img');
  const closeBtn = document.querySelector('.close-lightbox');
  const galleryImages = document.querySelectorAll('.media-card img');

  galleryImages.forEach(img => {
    img.addEventListener('click', (e) => {
      const src = e.target.getAttribute('src');
      if (src.includes('placeholder.com')) return; // Не открываем заглушки
      
      lightboxImg.src = src;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden'; // Блокируем скролл страницы
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => { lightboxImg.src = ''; }, 300);
  };

  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox(); });
});