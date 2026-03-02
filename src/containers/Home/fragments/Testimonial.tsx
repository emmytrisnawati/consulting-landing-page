import Card, { CardContent } from "@/components/ui/Card";

export default function Testimonial() {
	const testimonials = [
		{
			quote:
				"Her strategic approach transformed our operational efficiency within 3 months.",
			name: "Startup Founder",
		},
		{
			quote:
				"Clear roadmap, measurable results, and strong execution guidance.",
			name: "Operations Director",
		},
		{
			quote:
				"A true partner in digital capability development.",
			name: "Business Owner",
		},
	];

	return (
		<section className="bg-gray-50 py-16 md:py-20 px-6">
			<div className="max-w-4xl mx-auto text-center">
				<h2 className="text-3xl md:text-[36px] font-bold text-secondary">
					What Clients Say
				</h2>
				<div className="mt-16 grid md:grid-cols-3 gap-8">
					{testimonials.map((testimonial, idx) => (
						<Card key={idx}>
							<CardContent>
								<p className="text-gray-700 leading-relaxed">
									“{testimonial.quote}”
								</p>
								<div className="mt-6 text-sm font-semibold text-secondary">
									{testimonial.name}
								</div>
							</CardContent>
						</Card>
					))}
				</div>
			</div>
		</section>
	);
}
