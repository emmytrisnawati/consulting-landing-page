import Card, {
	CardContent,
	CardHeader,
	CardTitle
} from "@/components/ui/Card";
import Container from "@/components/ui/Container";

type Benefit = {
	title: string;
	description: string;
}

export default function Benefits() {
	const benefits: Benefit[] = [
		{
			title: "Data-Driven Decisions",
			description: "Leverage analytics and insights to make informed choices that minimize risk and maximize return on investment."
		},
		{
			title: "Scalable Solutions",
			description: "Future-proof strategies that grow with your business, adapting to changing market demands and organizational needs."
		},
		{
			title: "Business-Focused Execution",
			description: "Practical implementation that prioritizes measurable outcomes and delivers tangible value from day one."
		}
	];

	return (
		<section className="py-20 md:py-24 px-6">
			<Container>
				<h2 className="text-3xl md:text-[36px] font-bold text-secondary text-center">
					Why Work With Me
				</h2>
				<div className="mt-16 grid md:grid-cols-3 gap-8">
					{benefits.map((benefit: Benefit, idx: number) => (
						<Card key={idx}>
							<CardHeader>
								<CardTitle>{benefit.title}</CardTitle>
							</CardHeader>
							<CardContent>{benefit.description}</CardContent>
						</Card>
					))}
				</div>
			</Container>
		</section>
	);
}