'use client'

import { useEffect, RefObject } from 'react';


type RevealEntry = {
  callback: () => void;
  once: boolean;
}

const elementMap = new Map<Element, RevealEntry>();

let observer: IntersectionObserver | null = null;

// function getObserver(
// 	// eslint-disable-next-line
// 	callback: (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => void
// ) {
// 	if (!observer) {
// 		observer = new IntersectionObserver(callback, {
// 			threshold: 0.12,
// 			rootMargin: '0px 0px -15% 0px',
// 		});
// 	}
// 	return observer;
// }

function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const record = elementMap.get(entry.target);
          if (!record) return;

          if (entry.isIntersecting) {
            record.callback();

            if (record.once) {
              observer?.unobserve(entry.target);
              elementMap.delete(entry.target);
            }
          }
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -15% 0px',
      }
    );
  }

  return observer
}

export function useRevealObserver(
	ref: RefObject<Element | null>,
	onReveal: () => void,
	once: boolean
) {
	useEffect(() => {
		const element = ref.current;
    if (!element) return;

    const obs = getObserver();

    elementMap.set(element, { callback: onReveal, once });
    obs.observe(element);

    return () => {
      obs.unobserve(element);
      elementMap.delete(element);
    }
	}, [ref, onReveal, once]);
}
