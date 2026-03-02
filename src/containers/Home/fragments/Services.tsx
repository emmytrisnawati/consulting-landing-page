import Container from "@/components/ui/Container";
import Card, {
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/Card";
import Reveal from "@/components/ui/Reveal/Reveal";
import Stagger from "@/components/ui/Stagger";

type Service = {
	title: string;
	description: string;
	items: string[];
}

export default function Services() {
	const itemServices: Service[] = [
		{
			title: "Digital Strategy",
			description:
				"Transform your business with data-driven digital strategies that align technology with your organizational goals and market opportunities.",
			items: [
				"Market positioning",
				"Growth roadmap",
				"Digital transformation",
			],
		},
		{
			title: "Process Optimization",
			description:
				"Streamline operations and eliminate inefficiencies through systematic analysis and implementation of best practices for sustainable growth.",
			items: [
				"Workflow analysis",
				"Efficiency metrics",
				"Automation solutions",
			],
		},
		{
			title: "Capability Development",
			description:
				"Empower your teams with targeted training and development programs that build essential skills and drive organizational excellence.",
			items: [
				"Leadership training",
				"Skill assessment",
				"Performance coaching",
			],
		},
	];

	return (
		<section id="services" className="py-20 md:py-24 px-6">
			<Container className="max-w-7xl">
				<Reveal direction="up" distance={24}>
					<h2 className="text-3xl md:text-[36px] font-bold text-center text-secondary">
						Services
					</h2>
				</Reveal>

				<div className="mt-16 grid md:grid-cols-3 gap-8">
					<Stagger stagger={120}>
						{itemServices.map((service: Service, idx: number) => (
							<Reveal key={idx} direction="up" distance={28}>
								<Card className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
									<CardHeader>
										<CardTitle>{service.title}</CardTitle>
										<CardDescription>{service.description}</CardDescription>
									</CardHeader>
									<CardContent>
										<ul className="text-sm text-muted space-y-2">
											{service.items.map((item: string, itemIdx: number) => (
												<li key={itemIdx}>• {item}</li>
											))}
										</ul>
									</CardContent>
								</Card>
							</Reveal>
						))}
					</Stagger>
				</div>
			</Container>
		</section>
	);
}
