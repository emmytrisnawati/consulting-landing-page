'use client'

import { useRevealObserver } from '@/hooks/useRevealObserver';
import { ReactNode, useRef, useState } from 'react';

const DEFAULT_DURATION = 500;
const DEFAULT_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

type Direction = 'up' | 'down' | 'left' | 'right';

type RevealProps = {
	children: ReactNode
	className?: string
	delay?: number
	duration?: number
	direction?: Direction
	distance?: number
	scale?: number
	once?: boolean
}

export default function Reveal({
	children,
	className = '',
	delay = 0,
	duration = DEFAULT_DURATION,
	direction = 'up',
	distance = 24,
	scale = 1,
	once = true,
}: RevealProps) {
	const ref = useRef<HTMLDivElement | null>(null);
	const [isVisible, setIsVisible] = useState(false);

	useRevealObserver(ref, () => setIsVisible(true), once);

	const prefersReducedMotion =
		typeof window !== 'undefined' &&
		window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	if (prefersReducedMotion) {
		return <div className={className}>{children}</div>;
	}

	const isLowPerformance =
		typeof navigator !== 'undefined' &&
		navigator.hardwareConcurrency &&
		navigator.hardwareConcurrency <= 4;

	const finalDistance = isLowPerformance ? distance * 0.6 : distance
	const finalDuration = isLowPerformance ? duration * 0.7 : duration
	const finalScale = isLowPerformance ? 1 : scale

	let translateX = 0;
	let translateY = 0;

	if (direction === 'up') translateY = finalDistance;
	if (direction === 'down') translateY = -finalDistance;
	if (direction === 'left') translateX = finalDistance;
	if (direction === 'right') translateX = -finalDistance;

	const hiddenTransform = `
    translateX(${translateX}px)
    translateY(${translateY}px)
    scale(${finalScale})
  `;

	const visibleTransform = `
    translateX(0px)
    translateY(0px)
    scale(1)
  `;

	return (
		<div
			ref={ref}
			className={className}
			style={{
				opacity: isVisible ? 1 : 0,
				transform: isVisible ? visibleTransform : hiddenTransform,
				transition: `
          opacity ${finalDuration}ms ${DEFAULT_EASE} ${delay}ms,
          transform ${finalDuration}ms ${DEFAULT_EASE} ${delay}ms
        `,
				willChange: 'transform, opacity',
				backfaceVisibility: 'hidden',
			}}
		>
			{children}
		</div>
	);
}
