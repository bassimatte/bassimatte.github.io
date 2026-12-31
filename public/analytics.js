(function () {
  'use strict';

  const PORTFOLIO_ANALYTICS_HOST = 'bassimatte.github.io';
  const PORTFOLIO_ANALYTICS_TAG = 'portfolio';
  const PORTFOLIO_ANALYTICS_EVENT_PREFIX = 'portfolio_';
  const PORTFOLIO_UMAMI_WEBSITE_ID = 'b2300e0b-bc69-49d7-ad05-06f980b5ed38';
  const PORTFOLIO_UMAMI_SCRIPT_URL = 'https://cloud.umami.is/script.js';
  const PORTFOLIO_PROJECTS = ['mantice', 'glorb', 'campana', 'maresono', 'filigrana'];

  if (window.location.hostname !== PORTFOLIO_ANALYTICS_HOST) return;

  // Umami already records the page path, including the /it/ language prefix.
  const pendingEvents = [];

  function sendAnalyticsEvent(eventName, properties) {
    if (typeof window.umami?.track !== 'function') return false;
    window.umami.track(`${PORTFOLIO_ANALYTICS_EVENT_PREFIX}${eventName}`, properties);
    return true;
  }

  function track(eventName, properties) {
    if (sendAnalyticsEvent(eventName, properties)) return;
    if (pendingEvents.length < 24) pendingEvents.push({ eventName, properties });
  }

  function placementFor(element) {
    const section = element.closest('section[id]');
    if (section) return section.id;
    if (element.closest('header')) return 'header';
    return 'footer';
  }

  function isPageAnchor(url) {
    return url.hash.length > 0 && url.origin === window.location.origin && url.pathname === window.location.pathname;
  }

  function projectFor(element, url) {
    const selector = '.project-card, .officina-card';
    const card = element.closest(selector) ||
      (isPageAnchor(url) ? document.getElementById(url.hash.slice(1))?.closest(selector) : null);
    const identifier = card?.id || card?.getAttribute('aria-labelledby');
    if (identifier) return identifier.replace(/-title$/, '').replace(/-vst3$/, '');

    const pageProject = element.closest('[data-portfolio-project]')?.getAttribute('data-portfolio-project');
    if (pageProject) return pageProject;

    const segments = url.pathname.split('/');
    return PORTFOLIO_PROJECTS.find(name => segments.includes(name) || segments.includes(`${name}-vst3`));
  }

  function filenameFor(url) {
    const filename = url.pathname.split('/').pop();
    try {
      return decodeURIComponent(filename);
    } catch {
      return filename;
    }
  }

  function trackProjectLink(element, url, project, placement) {
    const properties = { project, placement };
    const file = filenameFor(url);
    if (file && (element.hasAttribute('download') || /\.(zip|amxd)$/i.test(file))) {
      track('download_clicked', { ...properties, file });
      return;
    }

    const isGitHub = url.hostname === 'github.com';
    const release = isGitHub && url.pathname.match(/^\/[^/]+\/([^/]+)\/releases(?:\/(?:latest|tag\/[^/]+))?\/?$/);
    if (release) {
      track('release_opened', { ...properties, package: release[1] });
      return;
    }

    if (isPageAnchor(url)) {
      track('project_opened', { ...properties, destination: 'card' });
    } else if (/\.(png|jpe?g|webp|svg)$/i.test(file)) {
      track('project_opened', { ...properties, destination: 'preview', file });
    } else if (/\.(md|txt)$/i.test(file)) {
      track('project_opened', { ...properties, destination: 'documentation', file });
    } else {
      track('project_opened', { ...properties, destination: isGitHub ? 'source' : 'play' });
    }
  }

  function handleClick(event) {
    if (!(event.target instanceof Element)) return;
    const element = event.target.closest('a[href], button[data-email-link]');
    if (!element) return;

    const placement = placementFor(element);
    if (element.matches('button[data-email-link]')) {
      track('contact_opened', { channel: 'email', placement });
      return;
    }

    const url = new URL(element.href, window.location.href);
    const aliseoAction = element.dataset.aliseoAction;
    if (aliseoAction === 'discover') {
      track('aliseo_opened', { placement });
      return;
    }
    if (aliseoAction === 'testflight' || aliseoAction === 'discussion') {
      track('aliseo_beta_opened', { destination: aliseoAction, placement });
      return;
    }

    if (element.matches('[data-support-checkout="paypal"]')) {
      track('support_checkout_opened');
      return;
    }

    const project = projectFor(element, url);
    if (project) {
      trackProjectLink(element, url, project, placement);
      return;
    }

    if (url.hostname === 'freesound.org') {
      const soundMatch = url.pathname.match(/\/sounds\/(\d+)\//);
      if (soundMatch) {
        track('archive_sound_opened', { sound: soundMatch[1], placement });
      } else {
        track('profile_opened', { profile: 'freesound', placement });
      }
    } else if (url.hostname === 'github.com') {
      track('profile_opened', { profile: 'github', placement });
    } else if (url.hostname === 't.me') {
      track('contact_opened', { channel: 'telegram', placement });
    } else if (url.hostname === 'wa.me' || url.hostname === 'api.whatsapp.com') {
      track('contact_opened', { channel: 'whatsapp', placement });
    }
  }

  document.addEventListener('click', handleClick);
  document.addEventListener('auxclick', function (event) {
    if (event.button === 1 && event.target instanceof Element && event.target.closest('a[href]')) handleClick(event);
  });

  document.addEventListener('portfolio:sample-started', function (event) {
    const detail = event.detail || {};
    if (detail.project === 'archive') {
      track('archive_sample_started', { sound: detail.sample });
      return;
    }
    if (!PORTFOLIO_PROJECTS.includes(detail.project)) return;
    track('sample_started', { project: detail.project, sample: detail.sample });
  });

  if ('IntersectionObserver' in window) {
    const sections = ['instruments', 'aliseo', 'sounds', 'about', 'contact', 'workflow', 'details', 'beta'];
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.35) return;
        const section = entry.target.id;
        if (sections.includes(section)) track('section_viewed_' + section);
        observer.unobserve(entry.target);
      });
    }, { threshold: [0.35] });

    document.querySelectorAll(sections.map(id => '#' + id).join(', ')).forEach(function (section) {
      observer.observe(section);
    });
  }

  const script = document.createElement('script');
  script.defer = true;
  script.src = PORTFOLIO_UMAMI_SCRIPT_URL;
  script.dataset.websiteId = PORTFOLIO_UMAMI_WEBSITE_ID;
  script.dataset.domains = PORTFOLIO_ANALYTICS_HOST;
  script.dataset.tag = PORTFOLIO_ANALYTICS_TAG;
  script.dataset.excludeSearch = 'true';
  script.dataset.excludeHash = 'true';
  script.dataset.doNotTrack = 'true';
  script.dataset.portfolioAnalytics = 'umami';
  script.addEventListener('load', function () {
    pendingEvents.splice(0).forEach(function (event) {
      sendAnalyticsEvent(event.eventName, event.properties);
    });
  });
  document.head.appendChild(script);
})();
