'use client';

import { useEffect, ReactNode } from 'react';
import { createPortal } from 'react-dom';

type ModalProps = {
	open: boolean;
	onClose: () => void;
	children: ReactNode;
}

export default function Modal({ open, onClose, children }: ModalProps) {
	useEffect(() => {
		if (!open) return;

		const handleEsc = (e: KeyboardEvent) => {
			if (e.key === 'Escape') onClose();
		}

		document.addEventListener('keydown', handleEsc);
		document.body.style.overflow = 'hidden';

		return () => {
			document.removeEventListener('keydown', handleEsc);
			document.body.style.overflow = '';
		}
	}, [open, onClose]);

	if (!open) return null;

	return createPortal(
		<div
			className="fixed inset-0 z-50 flex items-center justify-center"
			role="dialog"
			aria-modal="true"
		>
			{/* Overlay */}
			<div
				onClick={onClose}
				className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-200"
			/>

			{/* Panel */}
			<div
				className="
          relative bg-white w-full max-w-lg mx-4
          rounded-2xl shadow-xl
          p-8
          transform transition-all duration-300
          translate-y-4 opacity-0
          animate-modal-in
        "
			>
				{children}
			</div>
		</div>,
		document.body
	);
}
