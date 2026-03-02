"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Card, {
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import ModalBookConsultation from "@/components/ui/ModalBookConsultation";

type Plan = {
	name: string;
	price: string;
	features: string[];
}

export default function Pricing() {
	const [isModalOpen, setIsModalOpen] = useState(false);

	const plans: Plan[] = [
		{
			name: "Starter",
			price: "$2,500",
			features: [
				"Initial consultation & assessment",
				"Strategic roadmap document",
				"2 revision rounds",
				"Email support"
			],
		},
		{
			name: "Growth",
			price: "$5,000",
			features: [
				"Everything in Starter",
				"Process optimization analysis",
				"Implementation guidance",
				"Monthly check-ins (3 months)",
				"Priority email & call support"
			],
		},
		{
			name: "Enterprise",
			price: "Custom",
			features: [
				"Everything in Growth",
				"Dedicated project manager",
				"Team training & workshops",
				"Ongoing support (6 months)",
				"Custom solution development",
				"Executive reporting"
			],
		},
	];

	return (
		<section id="pricing" className="py-20 md:py-24 px-6">
			<Container>
				<h2 className="text-3xl md:text-[36px] font-bold text-center text-secondary">
					Pricing
				</h2>
				<div className="mt-16 grid md:grid-cols-3 gap-8">
					{plans.map((plan: Plan, idx: number) => (
						<Card key={idx} variant={idx === 1 ? "featured" : undefined} className="scale-105">
							<CardHeader>
								<CardTitle>{plan.name}</CardTitle>
								<CardDescription>{plan.price}</CardDescription>
							</CardHeader>
							<CardContent>
								<ul className="text-sm text-muted space-y-2">
									{plan.features.map((feature: string, itemIdx: number) => (
										<li key={itemIdx} className="flex items-center">
											<span className="mr-2 text-accent">✔</span>
											{feature}
										</li>
									))}
								</ul>
								<Button
									className="mt-8 w-full"
									color="accent"
									onClick={() => setIsModalOpen(true)}
								>
									Choose Plan
								</Button>
							</CardContent>
						</Card>
					))}
				</div>
			</Container>
			<ModalBookConsultation open={isModalOpen} setOpen={setIsModalOpen} />
		</section>
	);
}
