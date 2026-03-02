import { HTMLAttributes, ReactNode } from 'react';

type CardVariant = 'default' | 'elevated' | 'outline' | 'featured';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
	children: ReactNode;
	className?: string;
	variant?: CardVariant;
}

export default function Card({
	children,
	className = '',
	variant = 'default',
	...props
}: CardProps) {
	const variantClasses: Record<CardVariant, string> = {
		default: 'bg-white border border-gray-200 shadow-sm',
		elevated: 'bg-white border border-gray-200 shadow-md',
		outline: 'bg-white border border-gray-300',
		featured: 'bg-white border-2 border-primary shadow-lg'
	};

	return (
		<div className={[
			'rounded-xl p-6 transition-all duration-200',
			// 'hover:shadow-lg hover:-translate-y-1 transition-all duration-300',
			variantClasses[variant],
			className
		].join(' ')}
			{...props}
		>
			{children}
		</div>
	);
}

interface CardChildProps {
	children: ReactNode;
}

export function CardHeader({ children }: CardChildProps) {
	return <div className="mb-4">{children}</div>
}

export function CardTitle({ children }: CardChildProps) {
	return (
		<h3 className="text-xl font-semibold text-secondary">
			{children}
		</h3>
	)
}

export function CardDescription({ children }: CardChildProps) {
	return (
		<p className="mt-2 text-muted text-sm leading-relaxed">
			{children}
		</p>
	)
}

export function CardContent({ children }: CardChildProps) {
	return <div className="mt-4">{children}</div>
}
