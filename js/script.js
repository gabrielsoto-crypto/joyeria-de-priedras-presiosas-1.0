// ==============================================
// NAVEGACIÓN (páginas y sub-pestañas)
// ==============================================
const pages = document.querySelectorAll('.page');
const navBtns = document.querySelectorAll('.nav-btn[data-page]');
const gotoBtns = document.querySelectorAll('[data-goto]');
const subBtnsInSubmenu = document.querySelectorAll('.submenu button[data-sub]');
const subtabBtns = document.querySelectorAll('.subtab-btn');
const subpages = document.querySelectorAll('.subpage');

function showPage(id, sub){
  pages.forEach(p => p.classList.toggle('active', p.id === 'page-' + id));
  navBtns.forEach(b => b.classList.toggle('active', b.dataset.page === id));
  if(sub){ showSub(sub); }
  window.scrollTo({top:0, behavior:'smooth'});
  document.getElementById('navList').classList.remove('open');
  if(window.ScrollTrigger){ setTimeout(()=>ScrollTrigger.refresh(), 400); }
}
function showSub(sub){
  subpages.forEach(p => p.classList.toggle('active', p.id === 'sub-' + sub));
  subtabBtns.forEach(b => b.classList.toggle('active', b.dataset.sub === sub));
}
navBtns.forEach(b => b.addEventListener('click', () => showPage(b.dataset.page)));
gotoBtns.forEach(b => b.addEventListener('click', () => showPage(b.dataset.goto)));
subBtnsInSubmenu.forEach(b => b.addEventListener('click', () => showPage(b.dataset.page, b.dataset.sub)));
subtabBtns.forEach(b => b.addEventListener('click', () => { showSub(b.dataset.sub); window.scrollTo({top:0,behavior:'smooth'}); }));

// ==============================================
// ACORDEONES (MOF / ROF)
// ==============================================
document.querySelectorAll('.acc-head').forEach(h => {
  h.addEventListener('click', () => {
    const item = h.parentElement;
    const wasOpen = item.classList.contains('open');
    item.parentElement.querySelectorAll('.acc-item').forEach(i => i.classList.remove('open'));
    if(!wasOpen) item.classList.add('open');
  });
});

// ==============================================
// MENÚ MÓVIL
// ==============================================
const burger = document.getElementById('burgerBtn');
const navList = document.getElementById('navList');
burger.addEventListener('click', () => navList.classList.toggle('open'));
document.querySelectorAll('.nav-list > li').forEach(li=>{
  const btn = li.querySelector('.nav-btn');
  if(li.querySelector('.submenu')){
    btn.addEventListener('click', (e)=>{
      if(window.innerWidth <= 760){
        e.stopPropagation();
        li.classList.toggle('open');
      }
    });
  }
});

// ==============================================
// EFECTO PARALLAX CON GSAP + SCROLLTRIGGER
// Cada imagen escala de 0.7 a 1.2 y de opacidad 0 a 1
// a lo largo de 600px de recorrido (ease power2.out),
// y se desplaza verticalmente un 20% más lento que el
// scroll para dar sensación de profundidad.
// ==============================================
gsap.registerPlugin(ScrollTrigger);

document.querySelectorAll('.parallax-item').forEach((item) => {
  const img = item.querySelector('.parallax-img');

  // Escala + opacidad a lo largo de 600px de scroll
  gsap.fromTo(img,
    { scale: 0.7, opacity: 0 },
    {
      scale: 1.2,
      opacity: 1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: item,
        start: 'top bottom',
        end: '+=600',
        scrub: true
      }
    }
  );

  // Desplazamiento vertical al 20% de la velocidad del scroll (profundidad)
  gsap.to(img, {
    yPercent: -20,
    ease: 'none',
    scrollTrigger: {
      trigger: item,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  });
});
