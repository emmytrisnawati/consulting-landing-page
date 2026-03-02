import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal/Reveal";
import Stagger from "@/components/ui/Stagger/Stagger";

type Step = {
	title: string;
	description: string;
}

export default function Process() {
	const steps: Step[] = [
		{
			title: "Discover",
			description: "Deep dive into your business challenges, goals, and current state through comprehensive stakeholder interviews and data analysis."
		},
		{
			title: "Analyze",
			description: "Identify gaps, opportunities, and root causes using proven frameworks and methodologies to uncover actionable insights."
		},
		{
			title: "Strategize",
			description: "Develop tailored solutions and roadmaps that align with your vision, resources, and timeline for maximum impact."
		},
		{
			title: "Execute",
			description: "Implement strategies with hands-on support, continuous monitoring, and agile adjustments to ensure sustainable results."
		}
	];

	return (
		<section id="process" className="bg-gray-50 py-16 md:py-20 px-6">
			<Container>
				<Reveal direction="up" distance={24}>
					<h2 className="text-3xl md:text-[36px] font-bold text-center text-secondary">
						My Process
					</h2>
				</Reveal>

				<div className="mt-16 grid md:grid-cols-4 gap-8 text-center">
					<Stagger stagger={140} initialDelay={100}>
						{steps.map((step: Step, idx: number) => (
							<div key={idx}>
								<Reveal
									direction="up"
									distance={16}
									scale={0.9}
									delay={120}
								>
									<div className="w-14 h-14 mx-auto bg-primary text-white flex items-center justify-center rounded-full font-bold">
										{idx + 1}
									</div>
									<h3 className="mt-6 text-xl font-semibold">{step.title}</h3>
									<p className="mt-4 text-gray-600 text-sm">
										{step.description}
									</p>
								</Reveal>
							</div>
						))}
					</Stagger>
				</div>
			</Container>
		</section>
	);
}