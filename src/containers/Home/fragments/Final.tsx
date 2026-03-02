"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import ModalBookConsultation from "@/components/ui/ModalBookConsultation";

export default function Final() {
	const [isModalOpen, setIsModalOpen] = useState(false);

	return (
		<section className="bg-secondary text-white py-24 md:py-32 px-6 text-center">
			<h2 className="text-3xl md:text-[36px] font-bold">
				Ready to Elevate Your Digital Strategy?
			</h2>
			<p className="mt-6 text-gray-300">
				Let’s build a scalable digital roadmap tailored to your business goals.
			</p>
			<Button
				className="mt-10"
				color="accent"
				onClick={() => setIsModalOpen(true)}
			>
				Schedule Consultation
			</Button>
			<ModalBookConsultation open={isModalOpen} setOpen={setIsModalOpen} />
		</section>
	);
}
