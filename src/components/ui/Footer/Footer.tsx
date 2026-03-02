import Container from '../Container';

export default function Footer() {
	return (
		<footer className="bg-gray-100 border-t border-gray-200 py-16 md:py-20">
			<Container className="grid md:grid-cols-3 gap-10 text-sm text-gray-600">
				<div>
					<div className="font-semibold text-secondary text-base">
						Digital Consultant
					</div>
					<p className="mt-4 leading-relaxed">
						Strategic digital advisory for modern businesses seeking
						sustainable growth.
					</p>
				</div>

				<div>
					<div className="font-semibold text-secondary">Navigation</div>
					<ul className="mt-4 space-y-2">
						<li><a href="#about" className="hover:text-primary">About</a></li>
						<li><a href="#services" className="hover:text-primary">Services</a></li>
						<li><a href="#process" className="hover:text-primary">Process</a></li>
						<li><a href="#pricing" className="hover:text-primary">Pricing</a></li>
					</ul>
				</div>

				<div>
					<div className="font-semibold text-secondary">Contact</div>
					<p className="mt-4">email@example.com</p>
					<p>+62 812 3456 7890</p>
				</div>
			</Container>

			<div className="mt-12 text-center text-xs text-gray-500">
				© {new Date().getFullYear()} Digital Business Consultant. All rights reserved.
			</div>
		</footer>
	);
}