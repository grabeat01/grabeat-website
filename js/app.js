(() => {
  'use strict';

  const navigation = document.getElementById('siteNav');
  const menuToggle = document.getElementById('menuToggle');

  function setMenu(open) {
    navigation.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  }

  menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
  window.matchMedia('(max-width: 50rem)').addEventListener('change', () => setMenu(false));
  document.addEventListener('click', event => {
    if (navigation.contains(event.target) || !event.target.closest('.header-inner')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuToggle.focus();
    }
  });

  const hero = document.querySelector('.hero');
  if (!hero) return;

  const config = window.GRABEAT_CONFIG || {};
  const panels = Array.from(hero.querySelectorAll('.hero-panel'));
  const screens = Array.from(hero.querySelectorAll('[data-screen]'));
  const dots = Array.from(hero.querySelectorAll('[data-page]'));
  const mainLinks = document.querySelectorAll('.site-nav a, .header-cta');
  const preview = document.getElementById('phonePreview');
  const announcement = document.getElementById('slideStatus');
  const toast = document.getElementById('toast');
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

  const labels = ['Welcome', 'How it works', 'Get the app'];
  const descriptions = [
    'GrabEat’s dark purple splash screen with the logo centred',
    'GrabEat app preview showing jollof rice and a burger from campus kitchens',
    'GrabEat app preview showing a takeaway bag and the welcome message',
  ];
  let activeIndex = 0;
  let toastTimer;
  let swipeStart = null;

  function indexForRoute(route) {
    const destination = route === 'about' ? 'how-it-works' : route;
    return panels.findIndex(panel => panel.id === destination);
  }

  function setCurrentLink(route) {
    for (const link of mainLinks) {
      if (link.hash === '#' + route) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
  }

  function showSlide(index) {
    const changed = index !== activeIndex;
    activeIndex = index;
    hero.dataset.active = panels[index].id;
    for (const [i, panel] of panels.entries()) {
      const selected = i === index;
      panel.hidden = !selected;
      screens[i].hidden = !selected;
      panel.classList.toggle('is-entering', selected && changed);
      screens[i].classList.toggle('is-entering', selected && changed);
      if (selected) dots[i].setAttribute('aria-current', 'true');
      else dots[i].removeAttribute('aria-current');
    }
    preview.setAttribute('aria-label', descriptions[index]);
    setCurrentLink(panels[index].id);
    if (changed) announcement.textContent = 'Slide ' + (index + 1) + ' of ' + panels.length + '. ' + labels[index] + '.';
  }

  function navigate(index, route = panels[index].id, returnToTop = false) {
    showSlide(index);
    if (window.location.hash !== '#' + route) {
      try {
        window.history.pushState(null, '', '#' + route);
      } catch {
        window.location.hash = route;
      }
    }
    if (returnToTop && window.scrollY > 40) {
      window.scrollTo({top: 0, behavior: motionPreference.matches ? 'instant' : 'smooth'});
    }
  }

  function moveBy(step) {
    const next = (activeIndex + step + panels.length) % panels.length;
    navigate(next);
  }

  function notify(message) {
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add('show');
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('show');
      toast.textContent = '';
    }, 4500);
  }

  function webAddress(value) {
    if (!value) return '';
    try {
      const url = new URL(value);
      return url.protocol === 'https:' ? url.href : '';
    } catch {
      return '';
    }
  }

  function configureStores() {
    const stores = {
      googlePlay: {name: 'Google Play', url: webAddress(config.googlePlayUrl), lead: 'Get it on'},
      appStore: {name: 'the App Store', url: webAddress(config.appStoreUrl), lead: 'Download on the'},
    };
    const available = [];
    for (const badge of hero.querySelectorAll('[data-store]')) {
      const store = stores[badge.dataset.store];
      if (!store.url) {
        badge.addEventListener('click', () => notify('GrabEat is coming to ' + store.name + '. The download link will appear here at launch.'));
        continue;
      }
      const link = document.createElement('a');
      link.href = store.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = badge.className;
      link.setAttribute('aria-label', 'Download GrabEat on ' + store.name);
      while (badge.firstChild) link.append(badge.firstChild);
      link.querySelector('small').textContent = store.lead;
      badge.replaceWith(link);
      available.push(store.name);
    }
    const description = document.getElementById('downloadDescription');
    if (available.length === 2) {
      description.textContent = 'Download GrabEat for Android or iPhone and explore the kitchens around your campus.';
    } else if (available.length === 1) {
      const upcoming = Object.values(stores).find(store => !store.url);
      description.textContent = 'GrabEat is available on ' + available[0] + ' and coming soon to ' + upcoming.name + '.';
    }
    return {android: Boolean(stores.googlePlay.url), ios: Boolean(stores.appStore.url)};
  }

  function syncLocation() {
    const route = window.location.hash.slice(1) || 'home';
    const index = indexForRoute(route);
    if (index >= 0) showSlide(index);
    else if (route === 'contact') setCurrentLink('contact');
    setMenu(false);
  }

  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const link = event.target.closest('a[data-go]');
    if (link) {
      event.preventDefault();
      setMenu(false);
      const route = link.dataset.go;
      const previousPanel = panels[activeIndex];
      const focusHeading = previousPanel.contains(link) || link.closest('.questions') || link.closest('.site-footer') || navigation.contains(link) && menuToggle.offsetWidth > 0;
      const next = indexForRoute(route);
      if (next >= 0) {
        navigate(next, route, true);
        if (focusHeading) {
          const heading = panels[next].querySelector('h1');
          heading.tabIndex = -1;
          heading.focus({preventScroll: true});
        }
      }
      return;
    }
  });

  document.getElementById('prevSlide').addEventListener('click', () => moveBy(-1));
  document.getElementById('nextSlide').addEventListener('click', () => moveBy(1));
  for (const [i, dot] of dots.entries()) dot.addEventListener('click', () => navigate(i));

  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || menuToggle.getAttribute('aria-expanded') === 'true') return;
    if (event.target !== document.body && !hero.contains(event.target)) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const fromDot = dots.includes(document.activeElement);
    const fromPanel = panels[activeIndex].contains(document.activeElement);
    moveBy(event.key === 'ArrowRight' ? 1 : -1);
    if (fromDot) dots[activeIndex].focus({preventScroll: true});
    if (fromPanel) {
      const heading = panels[activeIndex].querySelector('h1');
      heading.tabIndex = -1;
      heading.focus({preventScroll: true});
    }
  });

  hero.addEventListener('touchstart', event => {
    swipeStart = null;
    if (event.touches.length !== 1 || event.target.closest('button, a, summary')) return;
    swipeStart = {x: event.touches[0].clientX, y: event.touches[0].clientY};
  }, {passive: true});
  hero.addEventListener('touchend', event => {
    if (!swipeStart || !event.changedTouches.length) return;
    const horizontal = event.changedTouches[0].clientX - swipeStart.x;
    const vertical = event.changedTouches[0].clientY - swipeStart.y;
    swipeStart = null;
    if (Math.abs(horizontal) > 55 && Math.abs(horizontal) > Math.abs(vertical) * 1.35) {
      moveBy(horizontal < 0 ? 1 : -1);
    }
  }, {passive: true});
  hero.addEventListener('touchcancel', () => { swipeStart = null; }, {passive: true});

  function configureContact() {
    const address = String(config.contactEmail || 'grabeat01@gmail.com').trim();
    const validEmail = /^[^@\s?#]+@[^@\s?#]+\.[^@\s?#]+$/.test(address);
    const subject = 'GrabEat Feedback';
    const encodedSubject = encodeURIComponent(subject);
    const mailtoUrl = validEmail ? 'mailto:' + address + '?subject=' + encodedSubject : '';
    // Gmail's own compose URL: reliably fills in To + Subject on desktop web.
    const gmailWebUrl = validEmail
      ? 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(address) +
        '&su=' + encodedSubject
      : '';

    function getDeviceType() {
      const ua = navigator.userAgent || '';
      const isAndroid = /Android/i.test(ua);
      const isIOS =
        /iPhone|iPad|iPod/i.test(ua) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      return {isAndroid, isIOS, isMobile: isAndroid || isIOS};
    }

    function openCompose(event) {
      if (!validEmail) return;
      const {isAndroid, isIOS, isMobile} = getDeviceType();

      if (isAndroid) {
        if (event) event.preventDefault();
        let opened = false;
        const markOpened = () => { opened = true; };
        document.addEventListener('visibilitychange', markOpened, {once: true});
        window.addEventListener('pagehide', markOpened, {once: true});
        window.addEventListener('blur', markOpened, {once: true});
        // Plain mailto: is handled by Android itself, not by Chrome's intent:// parser,
        // so it isn't blocked by a mail app's compose screen lacking "BROWSABLE", and it
        // carries the subject the standard way every mail app reads it.
        window.location.href = mailtoUrl;
        window.setTimeout(() => {
          document.removeEventListener('visibilitychange', markOpened);
          window.removeEventListener('pagehide', markOpened);
          window.removeEventListener('blur', markOpened);
          if (!opened && document.visibilityState === 'visible') {
            window.location.href = gmailWebUrl;
          }
        }, 1500);
        return;
      }

      if (isIOS) {
        if (event) event.preventDefault();
        let opened = false;
        const markOpened = () => { opened = true; };
        document.addEventListener('visibilitychange', markOpened, {once: true});
        window.addEventListener('pagehide', markOpened, {once: true});
        window.addEventListener('blur', markOpened, {once: true});
        window.location.href =
          'googlegmail:///co?to=' + encodeURIComponent(address) +
          '&subject=' + encodedSubject;
        // Gmail app not installed: nothing took over, so use the Gmail website.
        window.setTimeout(() => {
          document.removeEventListener('visibilitychange', markOpened);
          window.removeEventListener('pagehide', markOpened);
          window.removeEventListener('blur', markOpened);
          if (!opened && document.visibilityState === 'visible') {
            window.location.href = gmailWebUrl;
          }
        }, 2200);
        return;
      }

      if (!isMobile && !event) {
        window.open(gmailWebUrl, '_blank', 'noopener,noreferrer');
      }
    }

    const profiles = config.socialLinks || {};
    const activeChannels = [];
    for (const icon of document.querySelectorAll('[data-channel]')) {
      const label = icon.getAttribute('aria-label');
      const href = webAddress(profiles[icon.dataset.channel]);
      const control = document.createElement(href ? 'a' : 'button');
      control.className = icon.className;
      control.title = label;
      if (href) {
        activeChannels.push(label);
        control.href = href;
        control.target = '_blank';
        control.rel = 'noopener noreferrer';
        control.setAttribute('aria-label', 'GrabEat on ' + label);
      } else {
        control.type = 'button';
        control.setAttribute('aria-label', label + ' contact information');
        control.addEventListener('click', () => {
          notify('GrabEat hasn’t linked its ' + label + ' profile.' + (validEmail ? ' You can reach us through the Gmail icon.' : ''));
        });
      }
      control.append(...icon.childNodes);
      icon.replaceWith(control);
    }

    const gmail = document.getElementById('gmail-contact');
    gmail.parentElement.hidden = !validEmail;
    if (validEmail) {
      const {isMobile} = getDeviceType();
      gmail.href = isMobile ? mailtoUrl : gmailWebUrl;
      if (isMobile) {
        gmail.removeAttribute('target');
        gmail.removeAttribute('rel');
      } else {
        gmail.target = '_blank';
        gmail.rel = 'noopener noreferrer';
      }
      gmail.addEventListener('click', openCompose);
    }

    document.getElementById('contactButton').addEventListener('click', () => {
      if (validEmail) {
        openCompose();
      } else {
        notify(activeChannels.length ? 'Reach GrabEat on ' + activeChannels.join(', ') + ' using the icons below Contact.'
          : 'You can ask about GrabEat in the support chat.');
      }
    });

    return {
      contactEmail: validEmail ? address : '',
      mailtoUrl,
      gmailWebUrl,
      openCompose,
      contactChannels: validEmail ? ['email', ...activeChannels] : activeChannels,
    };
  }

  function configureQuestions(service) {
    if (typeof GrabEatAnswers === 'undefined') return;
    const chat = document.getElementById('ask-chat');
    const log = document.getElementById('chat-log');
    const greeting = log.firstElementChild.cloneNode(true);
    const suggestions = document.getElementById('chat-suggestions');
    const form = document.getElementById('chat-form');
    const input = document.getElementById('chat-question');
    const send = form.querySelector('button[type="submit"]');
    const reset = document.getElementById('chat-reset');
    let topic = null;
    let pendingReply = null;

    function showSuggestions(questions) {
      suggestions.replaceChildren(...questions.map(question => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = question;
        return button;
      }));
    }

    function addMessage(visitor, paragraphs, links = []) {
      const bubble = document.createElement('div');
      bubble.className = visitor ? 'chat-message is-visitor' : 'chat-message';
      const speaker = document.createElement('span');
      speaker.className = 'sr-only';
      speaker.textContent = visitor ? 'You. ' : 'GrabEat. ';
      bubble.append(speaker);
      for (const text of paragraphs) {
        const paragraph = document.createElement('p');
        const address = service.contactEmail;
        const emailStart = !visitor && address ? text.indexOf(address) : -1;
        if (emailStart < 0) {
          paragraph.textContent = text;
        } else {
          const link = document.createElement('a');
          const isMobile =
            /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '') ||
            (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
          link.href = isMobile ? (service.mailtoUrl || ('mailto:' + address)) : (service.gmailWebUrl || ('mailto:' + address));
          if (!isMobile && service.gmailWebUrl) {
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
          }
          link.textContent = address;
          if (service.openCompose) link.addEventListener('click', service.openCompose);
          paragraph.append(text.slice(0, emailStart), link, text.slice(emailStart + address.length));
        }
        bubble.append(paragraph);
      }
      if (links.length) {
        const group = document.createElement('div');
        group.className = 'chat-links';
        for (const {label, href, slide} of links) {
          const link = document.createElement('a');
          link.textContent = label;
          link.href = href;
          if (slide) link.dataset.go = slide;
          group.append(link);
        }
        bubble.append(group);
      }
      log.append(bubble);
      return bubble;
    }

    function addTypingIndicator() {
      const bubble = document.createElement('div');
      bubble.className = 'chat-message is-typing';
      const status = document.createElement('span');
      status.className = 'sr-only';
      status.textContent = 'GrabEat is typing';
      const typingDots = document.createElement('span');
      typingDots.className = 'typing-dots';
      typingDots.setAttribute('aria-hidden', 'true');
      typingDots.append(
        document.createElement('span'),
        document.createElement('span'),
        document.createElement('span')
      );
      bubble.append(status, typingDots);
      log.append(bubble);
      return bubble;
    }

    function clearPendingReply(deliver) {
      if (!pendingReply) return;
      const current = pendingReply;
      pendingReply = null;
      window.clearTimeout(current.timer);
      current.indicator.remove();
      if (deliver) current.deliver();
    }

    function replyDelay(paragraphs) {
      if (motionPreference.matches) return 300;
      const characters = paragraphs.reduce((sum, text) => sum + text.length, 0);
      return Math.min(1200, Math.max(550, 420 + characters * 3.5));
    }

    function ask(question) {
      const text = question.trim();
      if (!text) return;
      clearPendingReply(true);
      const answer = GrabEatAnswers.reply(text, topic, service);
      topic = answer.topic;
      chat.classList.add('has-messages');
      reset.hidden = false;
      addMessage(true, [text]);
      const indicator = addTypingIndicator();
      log.scrollTop = log.scrollHeight;

      const deliver = () => {
        const response = addMessage(false, answer.paragraphs, answer.links);
        showSuggestions(answer.suggestions);
        const top = response.getBoundingClientRect().top - log.getBoundingClientRect().top + log.scrollTop - 8;
        log.scrollTop = top;
      };

      const timer = window.setTimeout(() => clearPendingReply(true), replyDelay(answer.paragraphs));
      pendingReply = {timer, indicator, deliver};
    }

    input.addEventListener('input', () => { send.disabled = !input.value.trim(); });
    form.addEventListener('submit', event => {
      event.preventDefault();
      ask(input.value);
      input.value = '';
      send.disabled = true;
      input.focus({preventScroll: true});
    });
    suggestions.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      ask(button.textContent);
      log.focus({preventScroll: true});
    });
    reset.addEventListener('click', () => {
      clearPendingReply(false);
      topic = null;
      log.replaceChildren(greeting.cloneNode(true));
      chat.classList.remove('has-messages');
      input.value = '';
      send.disabled = true;
      reset.hidden = true;
      showSuggestions(GrabEatAnswers.starters);
      input.focus({preventScroll: true});
    });
    showSuggestions(GrabEatAnswers.starters);
    chat.hidden = false;
  }

  function initImageSkeletons() {
    for (const img of document.querySelectorAll('img[src]')) {
      const clear = () => img.classList.remove('is-skeleton');
      if (img.complete) {
        clear();
        continue;
      }
      img.classList.add('is-skeleton');
      img.addEventListener('load', clear, {once: true});
      img.addEventListener('error', clear, {once: true});
    }
  }
  document.getElementById('year').textContent = String(new Date().getFullYear());
  initImageSkeletons();
  
  const stores = configureStores();
  const contact = configureContact();
  configureQuestions({...stores, ...contact});
  showSlide(0);
  syncLocation();
  window.addEventListener('hashchange', syncLocation);
})();