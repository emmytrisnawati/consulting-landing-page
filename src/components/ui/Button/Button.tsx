import { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonColor = 'accent' | 'primary' | 'secondary';
type ButtonSize = 'sm' | 'md' | 'lg';
type ButtonVariant = 'solid' | 'outline' | 'text';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	children: ReactNode;
	className?: string;
	color?: ButtonColor;
	size?: ButtonSize;
	variant?: ButtonVariant;
}

export default function Button({
	children,
	className = '',
	color = 'primary',
	size = 'md',
	variant = 'solid',
	...props
}: ButtonProps) {
	const colorClasses: Record<ButtonColor, Record<ButtonVariant, string>> = {
		accent: {
			solid: 'bg-accent hover:bg-accent-hover text-white',
			outline: 'bg-transparent border-2 border-accent text-accent hover:bg-gray-50',
			text: 'bg-transparent text-accent hover:text-accent-hover'
		},
		primary: {
			solid: 'bg-primary hover:bg-primary-hover text-white',
			outline: 'bg-transparent border-2 border-primary text-primary hover:bg-gray-50',
			text: 'bg-transparent text-primary hover:text-primary-hover'
		},
		secondary: {
			solid: 'bg-secondary hover:bg-secondary-hover text-white',
			outline: 'bg-transparent border-2 border-secondary text-secondary hover:bg-gray-50',
			text: 'bg-transparent text-secondary hover:text-secondary-light'
		}
	};

	const sizeClasses: Record<ButtonSize, string> = {
		sm: 'px-4 py-2 text-sm',
		md: 'px-6 py-3 text-base',
		lg: 'px-8 py-4 text-lg',
	};

	const colorClass = colorClasses[color]?.[variant] || colorClasses.primary.solid;

	return (
		<button
			className={[
				colorClass,
				sizeClasses[size],
				'rounded-2xl font-semibold tracking-wide focus:outline-none transition-all duration-200',
				className
			].join(' ')}
			{...props}
		>
			{children}
		</button>
	);
}
