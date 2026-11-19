(() => {
  'use strict';
  const config = window.GRABEAT_CONFIG || {};
  const slides = [
    {
      id: 'home',
      label: 'Welcome',
      kicker: 'FOOD DELIVERY, MADE EASY',
      title: 'Welcome to <span>GrabEat</span>',
      description: 'Your campus food delivery companion.<br>Fast, simple, and made for your everyday cravings.',
      phone: 'welcome',
    },
    {
      id: 'how-it-works',
      label: 'Our aim and operations',
      kicker: 'ABOUT GRABEAT',
      title: 'Good food. <span>Zero stress.</span>',
      description: 'We connect students to nearby food vendors and delivery riders, making everyday meals easier, quicker, and more convenient.',
      phone: 'discover',
    },
    {
      id: 'get-the-app',
      label: 'Where to get the app',
      kicker: 'YOUR NEXT MEAL IS ALMOST HERE',
      title: 'GrabEat, <span>on your phone.</span>',
      description: 'Your favourite campus meals, all in one app. GrabEat is coming to Google Play and the Apple App Store.',
      phone: 'download',
    },
  ];

  const slideContent = document.querySelector('#slideContent');
  const phoneScreen = document.querySelector('#phoneScreen');
  const phoneStatus = document.querySelector('#phoneStatus');
  const dots = [...document.querySelectorAll('.slide-dot')];
  const navLinks = [...document.querySelectorAll('.site-nav .nav-link')];
  const menuToggle = document.querySelector('#menuToggle');
  const siteNav = document.querySelector('#siteNav');
  const toast = document.querySelector('#toast');
  let activeIndex = 0;
  let toastTimer;
  let startTouchX = null;

  const storeButtons = () => `
    <div class="store-buttons" aria-label="App stores">
      <button class="store-button" type="button" data-store="googlePlay" aria-label="Get it on Google Play">
        <svg viewBox="0 0 24 26" aria-hidden="true"><path fill="#33BB80" d="M2 1.7v22.6l12.3-11.3z"/><path fill="#20A6F3" d="m2 1.7 15.6 9-3.3 2.3z"/><path fill="#F6BF28" d="m14.3 13 3.3-2.3 4 2.3-4 2.3z"/><path fill="#EF4B4E" d="m2 24.3 15.6-9-3.3-2.3z"/></svg>
        <span><small>COMING SOON ON</small><strong>Google Play</strong></span>
      </button>
      <button class="store-button" type="button" data-store="appStore" aria-label="Download on the App Store">
        <svg viewBox="0 0 24 28" fill="currentColor" aria-hidden="true"><path d="M16.9 14.9c0-2.6 2.1-3.9 2.2-4-1.2-1.8-3-2.1-3.6-2.1-1.6-.2-3.1 1-3.9 1-.8 0-2-1-3.3-1-1.7 0-3.2 1-4.1 2.5-1.8 3.1-.5 7.8 1.2 10.3.8 1.2 1.7 2.5 2.9 2.5 1.2 0 1.7-.8 3.2-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.1-1.2 2.9-2.4 1-1.4 1.3-2.6 1.4-2.6-2.6-1-3.1-3-3.1-4.1ZM14.5 6.5c.7-.9 1.1-2.1 1-3.3-1.1.1-2.4.8-3.2 1.7-.7.8-1.3 2.1-1.1 3.2 1.2.1 2.5-.7 3.3-1.6Z"/></svg>
        <span><small>COMING SOON ON THE</small><strong>App Store</strong></span>
      </button>
    </div>`;

  function phoneHtml(type) {
    if (type === 'welcome') return `
      <div class="phone-welcome">
        <div class="phone-splash-orbit orbit-one"></div>
        <div class="phone-splash-orbit orbit-two"></div>
        <img class="phone-splash-logo" src="assets/grabeat-phone.svg" alt="GrabEat logo" />
      </div>`;

    if (type === 'discover') return `
      <div class="phone-discover">
        <div class="app-top">
          <div class="app-location"><span class="location-pin">●</span> <span><small>Deliver to</small><strong>Your Campus⌄</strong></span></div>
          <span class="app-avatar">G</span>
        </div>
        <h3>What are you<br><span>craving today?</span></h3>
        <div class="app-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/></svg> Search meals & restaurants</div>
        <div class="app-title-line"><strong>Popular right now</strong><span>See all</span></div>
        <div class="app-food-row">
          <div class="food-card"><div class="food-emoji food-emoji-rice">🍚</div><strong>Jollof Rice</strong><small>Campus Kitchen</small><b>₦2,500</b></div>
          <div class="food-card"><div class="food-emoji food-emoji-burger">🍔</div><strong>Classic Burger</strong><small>Food Corner</small><b>₦3,000</b></div>
        </div>
        <div class="app-title-line restaurants-heading"><strong>Nearby spots</strong><span>See all</span></div>
        <div class="app-restaurant"><span>🍗</span><div><strong>Fresh meals near you</strong><small>Explore restaurants</small></div><b>→</b></div>
        <div class="app-bottom-tabs"><span class="selected">⌂<small>Home</small></span><span>⌕<small>Search</small></span><span>▣<small>Orders</small></span><span>◯<small>Profile</small></span></div>
      </div>`;

    return `
      <div class="phone-download">
        <div class="download-phone-top"><span class="download-mini-mark">G</span><span>GrabEat</span></div>
        <div class="download-art">
          <div class="download-ring ring-a"></div><div class="download-ring ring-b"></div>
          <div class="download-bag">🛍️</div>
          <div class="download-floating food-a">🍔</div><div class="download-floating food-b">🍜</div>
        </div>
        <div class="download-phone-copy"><span>GOOD FOOD, ZERO STRESS</span><h3>Your next meal<br>starts here.</h3><p>Discover. Order. Enjoy.</p></div>
        <div class="download-phone-cta">Get started <span>→</span></div>
        <div class="download-phone-foot">Made for campus life 💜</div>
      </div>`;
  }

  function ctaHtml(index) {
    if (index === 0) return `
      <div class="slide-actions"><button class="primary-button" type="button" data-slide="2">
        Download App <span class="arrow-right" aria-hidden="true">→</span>
      </button></div>`;
    if (index === 1) return `
      <div class="operation-steps" aria-label="How GrabEat works">
        <span><b>01</b> Explore meals</span><span class="step-divider"></span>
        <span><b>02</b> Place your order</span><span class="step-divider"></span>
        <span><b>03</b> Get delivery</span>
      </div>
      <div class="slide-actions"><button class="primary-button" type="button" data-slide="2">Get the App <span class="arrow-right" aria-hidden="true">→</span></button></div>`;
    return `${storeButtons()}<p class="launch-note"><span class="small-spark">✦</span> Official download links will be added when GrabEat launches.</p>`;
  }

  function showSlide(index, opts={}) {
    activeIndex = (index + slides.length) % slides.length;
    const slide = slides[activeIndex];
    slideContent.innerHTML = `
      <div class="slide-inner" role="group" aria-label="Slide ${activeIndex+1} of 3: ${slide.label}">
        <p class="eyebrow">${slide.kicker}</p>
        <h1>${slide.title}</h1>
        <p class="hero-description">${slide.description}</p>
        ${ctaHtml(activeIndex)}
      </div>`;
    phoneScreen.innerHTML = phoneHtml(slide.phone);
    phoneScreen.className = `phone-screen phone-screen--${slide.phone}`;
    phoneStatus.classList.toggle('is-dark', slide.phone !== 'welcome');
    dots.forEach((dot,i) => {
      dot.classList.toggle('active', i === activeIndex);
      dot.setAttribute('aria-selected', String(i===activeIndex));
      dot.tabIndex = i===activeIndex ? 0 : -1;
    });
    navLinks.forEach(link => {
      const destination=link.getAttribute('href');
      const active=(activeIndex===0 && destination==='#home') || (activeIndex===1 && destination==='#how-it-works');
      link.classList.toggle('active',active);
      if(active && destination!=='#about') link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    });
    document.body.dataset.slide = String(activeIndex);
    if(opts.updateHash) {
      try { window.history.replaceState({}, '', `#${slide.id}`); } catch (_) { /* Local-file browsers may restrict history changes. */ }
    }
    if(opts.scrollIntoView) document.querySelector('main').scrollIntoView({behavior:'smooth',block:'start'});
  }

  function notify(message) {
    toast.textContent=message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer=setTimeout(()=>toast.classList.remove('show'),4500);
  }

  function openStore(name) {
    const url = name==='googlePlay' ? config.googlePlayUrl : config.appStoreUrl;
    if(url && /^https:\/\//.test(url)) window.open(url,'_blank','noopener,noreferrer');
    else notify('GrabEat is coming soon! The official download link will be available here at launch.');
  }

  function closeMenu() {
    siteNav.classList.remove('open');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded','false');
    menuToggle.setAttribute('aria-label','Open navigation');
  }

  document.addEventListener('click',ev => {
    const button=ev.target.closest('[data-store]');
    if(button) {openStore(button.dataset.store); return;}
    const trigger=ev.target.closest('[data-slide]');
    if(trigger){
      ev.preventDefault();
      showSlide(Number(trigger.dataset.slide),{updateHash:true,scrollIntoView:true});
      closeMenu();
    }
  });
  document.querySelector('#prevSlide').addEventListener('click',()=>showSlide(activeIndex-1,{updateHash:true}));
  document.querySelector('#nextSlide').addEventListener('click',()=>showSlide(activeIndex+1,{updateHash:true}));
  menuToggle.addEventListener('click',()=>{
    const open=siteNav.classList.toggle('open');
    menuToggle.classList.toggle('open',open);
    menuToggle.setAttribute('aria-expanded',String(open));
    menuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  });
  document.querySelector('#contactButton').addEventListener('click',()=>{
    if(config.contactEmail && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(config.contactEmail)) {
      window.location.href=`mailto:${config.contactEmail}`;
    } else notify('GrabEat’s official contact information will be published before launch.');
  });
  document.querySelector('#year').textContent = new Date().getFullYear();

  document.addEventListener('keydown',ev=>{
    if(['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName))return;
    if(ev.key==='ArrowLeft') showSlide(activeIndex-1,{updateHash:true});
    if(ev.key==='ArrowRight') showSlide(activeIndex+1,{updateHash:true});
    if(ev.key==='Escape') closeMenu();
  });
  const hero=document.querySelector('.hero');
  hero.addEventListener('touchstart',ev=>{startTouchX=ev.changedTouches[0]?.screenX ?? null;},{passive:true});
  hero.addEventListener('touchend',ev=>{
    if(startTouchX===null)return;
    const distance=(ev.changedTouches[0]?.screenX ?? startTouchX)-startTouchX;
    if(Math.abs(distance)>55) showSlide(activeIndex+(distance<0?1:-1),{updateHash:true});
    startTouchX=null;
  },{passive:true});

  const routes={'#home':0,'#how-it-works':1,'#about':1,'#get-the-app':2};
  showSlide(routes[window.location.hash] ?? 0);
  window.addEventListener('hashchange',()=>{
    if(Object.prototype.hasOwnProperty.call(routes,window.location.hash)) showSlide(routes[window.location.hash]);
  });
})();
