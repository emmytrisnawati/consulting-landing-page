'use client';

import { useState } from "react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Stagger from "@/components/ui/Stagger";
import ModalBookConsultation from "@/components/ui/ModalBookConsultation";

export default function HeroBanner() {
	const [open, setOpen] = useState(false);

	const handleViewServices = () => {
		const servicesSection = document.getElementById("services");

		if (servicesSection) {
			servicesSection.scrollIntoView({ behavior: "smooth" });
		}
	};

	return (
		<section className="bg-white py-24 md:py-32 px-6">
			<Container className="grid md:grid-cols-2 gap-16 items-center">
				<div>
					<Stagger stagger={120}>
						<Reveal direction="up" distance={32} scale={0.96}>
							<h1 className="text-4xl md:text-[56px] font-bold leading-tight text-secondary">
								Helping Businesses Scale with Strategic Digital Solutions
							</h1>
						</Reveal>

						<Reveal direction="up" distance={24}>
							<p className="mt-8 text-lg text-gray-600 max-w-xl">
								I help startups and growing companies optimize operations, improve
								digital capabilities, and drive measurable business impact.
							</p>
						</Reveal>

						<Reveal direction="up" distance={24}>
							<div className="mt-10 flex gap-4">
								<Button
									color="accent"
									size="md"
									variant="solid"
									onClick={() => setOpen(true)}
								>
									Book a Free Consultation
								</Button>
								<Button
									color="secondary"
									size="md"
									variant="outline"
									onClick={handleViewServices}
								>
									View Services
								</Button>
							</div>
						</Reveal>
					</Stagger>
				</div>

				<Reveal direction="right" distance={40} delay={200}>
					<div className="bg-gray-100 h-80 rounded-2xl" />
				</Reveal>
			</Container>
			<ModalBookConsultation open={open} setOpen={setOpen} />
		</section>
	);
}
