import Container from "@/components/ui/Container";

export default function Client() {
	return (
		<section className="py-20 md:py-24 px-6">
			<Container>
				<p className="text-sm uppercase tracking-widest text-gray-500">
					Trusted by Teams at
				</p>
				<div className="mt-10 grid grid-cols-2 md:grid-cols-5 gap-8 items-center opacity-70">
					{[1, 2, 3, 4, 5].map((i) => (
						<div
							key={i}
							className="h-12 flex items-center justify-center grayscale hover:grayscale-0 transition-all"
						>
							<svg
								viewBox="0 0 120 40"
								className="h-8 w-auto fill-current text-gray-500"
								xmlns="http://www.w3.org/2000/svg"
							>
								<rect x="0" y="10" width="120" height="20" rx="6" />
								<circle cx="2a0" cy="20" r="6" className="fill-white" />
								<rect x="35" y="15" width="60" height="10" className="fill-white" />
							</svg>
						</div>
					))}
				</div>
			</Container>
		</section>
	);
}
