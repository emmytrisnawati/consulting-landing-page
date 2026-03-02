import { Dispatch, SetStateAction } from "react";
import Modal from "../Modal";
import Button from "../Button";

interface ModalBookConsultationProps {
	open: boolean;
	setOpen: Dispatch<SetStateAction<boolean>>;
}

export default function ModalBookConsultation({
	open,
	setOpen,
}: ModalBookConsultationProps) {
	return (
		<Modal open={open} onClose={() => setOpen(false)}>
			<h3 className="text-xl font-semibold mb-4">
				Let&apos;s Discuss Your Project
			</h3>

			<form className="space-y-4">
				<input
					type="text"
					placeholder="Your Name"
					className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
				/>
				<input
					type="email"
					placeholder="Your Email"
					className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
				/>
				<textarea
					placeholder="Project Details"
					rows={4}
					className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
				/>
				<Button
					className="w-full"
					type="submit"
					color="primary"
					size="md"
					variant="solid"
				>
					Schedule Consultation
				</Button>
			</form>
		</Modal>
	);
}
