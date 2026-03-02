'use client';

import { useState } from 'react';
import Container from '../Container';
import Button from '../Button';
import Icon from '../Icon';
import ModalBookConsultation from '../ModalBookConsultation';

export default function Navbar() {
	const [isOpen, setIsOpen] = useState(false);
	const [isModalOpen, setIsModalOpen] = useState(false);

	return (
		<header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-200">
			<Container className="h-20 flex items-center justify-between">
				<a href="#">
					<div className="text-xl font-bold text-secondary">
						Digital Consultant
					</div>
				</a>

				<nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
					<a href="#about" className="hover:text-primary transition-colors">About</a>
					<a href="#services" className="hover:text-primary transition-colors">Services</a>
					<a href="#process" className="hover:text-primary transition-colors">Process</a>
					<a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
				</nav>

				<div className="hidden md:block">
					<Button color="accent" onClick={() => setIsModalOpen(true)}>
						Book Call
					</Button>
				</div>

				<button
					className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg border border-gray-300"
					onClick={() => setIsOpen(!isOpen)}
				>
					<Icon icon={isOpen ? "lucide:x" : "lucide:menu"} width={24} height={24} />
				</button>
			</Container>

			<div
				className={[
					'md:hidden absolute top-20 left-0 right-0 overflow-hidden transition-all duration-300 ease-in-out bg-white border-t border-gray-200 shadow-lg',
					isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
				].join(' ')}
			>
				<Container className="py-6 flex flex-col gap-6 text-gray-700 font-medium">
					<a href="#about" onClick={() => setIsOpen(false)}>About</a>
					<a href="#services" onClick={() => setIsOpen(false)}>Services</a>
					<a href="#process" onClick={() => setIsOpen(false)}>Process</a>
					<a href="#pricing" onClick={() => setIsOpen(false)}>Pricing</a>
					<Button color="accent" className="mt-4" onClick={() => setIsModalOpen(true)}>
						Book Call
					</Button>
				</Container>
			</div>
			<ModalBookConsultation open={isModalOpen} setOpen={setIsModalOpen} />
		</header>
	);
}
