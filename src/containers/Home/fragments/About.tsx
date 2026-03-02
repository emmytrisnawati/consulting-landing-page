import Container from "@/components/ui/Container";

export default function About() {
	return (
		<section id="about" className="bg-gray-50 py-20 md:py-24 px-6">
			<Container className="max-w-4xl text-center">
				<h2 className="text-3xl md:text-[36px] font-bold text-secondary">
					About Me
				</h2>
				<p className="mt-8 text-gray-600 leading-relaxed">
					I am a Digital Business Consultant specializing in capability
					development, digital transformation, and operational optimization.
					With a strong analytical and strategic mindset, I help
					organizations bridge the gap between business goals and technology
					execution.
				</p>
			</Container>
		</section>
	);
}