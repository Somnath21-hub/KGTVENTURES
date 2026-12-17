import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const calmMotion = '(prefers-reduced-motion: no-preference)';
const finePointer = `${calmMotion} and (min-width: 900px) and (hover: hover) and (pointer: fine)`;

function isBelowViewport(element) {
  return element.getBoundingClientRect().top > window.innerHeight + 24;
}

function bindPointer(area, move, reset) {
  let bounds;

  function enter() {
    bounds = area.getBoundingClientRect();
  }

  function update(event) {
    if (!bounds || event.pointerType === 'touch') return;
    move(
      gsap.utils.clamp(-0.5, 0.5, (event.clientX - bounds.left) / bounds.width - 0.5),
      gsap.utils.clamp(-0.5, 0.5, (event.clientY - bounds.top) / bounds.height - 0.5),
    );
  }

  function leave() {
    bounds = undefined;
    reset();
  }

  area.addEventListener('pointerenter', enter);
  area.addEventListener('pointermove', update, { passive: true });
  area.addEventListener('pointerleave', leave);
  area.addEventListener('pointercancel', leave);

  return () => {
    area.removeEventListener('pointerenter', enter);
    area.removeEventListener('pointermove', update);
    area.removeEventListener('pointerleave', leave);
    area.removeEventListener('pointercancel', leave);
  };
}

export function setupEditorialMotion(scope) {
  const media = gsap.matchMedia();

  media.add(calmMotion, () => {
    const counters = [];
    for (const element of scope.querySelectorAll('[data-reveal], [data-image-reveal], [data-word-reveal]')) {
      if (!isBelowViewport(element)) continue;

      const words = element.querySelectorAll('[data-word]');
      const picture = element.hasAttribute('data-image-reveal');
      gsap.fromTo(
        words.length ? words : element,
        { y: picture ? 0 : 18, opacity: picture ? 1 : 0.82, ...(picture && { clipPath: 'inset(4% 0 4% 0)' }) },
        {
          y: 0,
          opacity: 1,
          ...(picture && { clipPath: 'inset(0% 0 0% 0)' }),
          duration: 0.68,
          stagger: words.length ? 0.075 : 0,
          clearProps: 'transform,opacity,clipPath',
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: { trigger: element, start: 'top 92%', once: true },
        },
      );
    }

    for (const counter of scope.querySelectorAll('[data-counter]')) {
      if (!isBelowViewport(counter)) continue;

      const value = counter.dataset.counter;
      const count = { current: 0 };
      counters.push([counter, value]);
      gsap.to(count, {
        current: Number(value),
        ease: 'power2.out',
        duration: 0.65,
        scrollTrigger: { trigger: counter, start: 'top 88%', once: true },
        onUpdate() {
          counter.textContent = String(Math.round(count.current)).padStart(value.length, '0');
        },
      });
    }

    return () => {
      for (const [counter, value] of counters) counter.textContent = value;
    };
  });

  media.add(finePointer, () => {
    const hero = scope.querySelector('[data-hero]');
    const light = hero.querySelector('[data-hero-light]');
    const image = hero.querySelector('[data-hero-image]');
    const tokens = hero.querySelectorAll('[data-hero-token]');
    const thread = hero.querySelector('[data-hero-thread]');
    const listeners = [];

    const glideX = gsap.quickTo(light, 'x', { duration: 0.95, ease: 'power3.out' });
    const glideY = gsap.quickTo(light, 'y', { duration: 0.95, ease: 'power3.out' });
    listeners.push(bindPointer(hero, (x, y) => {
      glideX(x * 95);
      glideY(y * 70);
    }, () => {
      glideX(0);
      glideY(0);
    }));

    gsap.to(image, {
      yPercent: 9,
      ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
    });

    const atmosphere = gsap.timeline({ paused: true });
    atmosphere.to(light, { opacity: 0.48, duration: 4.8, ease: 'sine.inOut', yoyo: true, repeat: -1 }, 0);
    tokens.forEach((token, index) => {
      atmosphere.to(token, {
        x: index % 2 ? 7 : -9,
        y: -9 - index * 3,
        rotationY: 28 + index * 11,
        rotationZ: 6 - index * 5,
        yoyo: true,
        repeat: -1,
        duration: 2.9 + index * 0.7,
        ease: 'sine.inOut',
      }, index * 0.2);
    });

    if (hero.getBoundingClientRect().top > -80 && !document.hidden) {
      gsap.fromTo(thread, { strokeDashoffset: 0.65 }, {
        strokeDashoffset: 0, duration: 1.9, ease: 'power2.out',
      });
    }

    let sceneVisible = false;
    function syncAtmosphere() {
      atmosphere.paused(!sceneVisible || document.hidden);
    }

    const observer = new IntersectionObserver(([entry]) => {
      sceneVisible = entry.isIntersecting;
      syncAtmosphere();
    }, { threshold: 0.12 });
    observer.observe(hero);
    document.addEventListener('visibilitychange', syncAtmosphere);

    for (const target of scope.querySelectorAll('[data-magnetic]')) {
      const button = target.firstElementChild;
      const xTo = gsap.quickTo(button, 'x', { duration: 0.4, ease: 'power3.out' });
      const yTo = gsap.quickTo(button, 'y', { duration: 0.4, ease: 'power3.out' });
      listeners.push(bindPointer(target, (x, y) => {
        xTo(x * 12);
        yTo(y * 9);
      }, () => {
        xTo(0);
        yTo(0);
      }));
    }

    for (const frame of scope.querySelectorAll('.venture-card[data-status="live"] .venture-image')) {
      const photo = frame.querySelector('img');
      const pitch = gsap.quickTo(photo, 'rotationX', { duration: 0.55, ease: 'power3.out' });
      const yaw = gsap.quickTo(photo, 'rotationY', { duration: 0.55, ease: 'power3.out' });
      listeners.push(bindPointer(frame, (x, y) => {
        pitch(y * -5);
        yaw(x * 6);
      }, () => {
        pitch(0);
        yaw(0);
      }));
    }

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncAtmosphere);
      listeners.forEach((remove) => remove());
    };
  });

  return () => media.revert();
}
