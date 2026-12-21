"use client";

import { Button } from "@/components/ui/button";
import { InfoIcon } from "lucide-react";
import { useEffect, useId, useRef } from "react";

const STORAGE_KEY = "elitementor:demo-notice-dismissed";

export function DemoNoticeDialog() {
	const dialogRef = useRef<HTMLDialogElement>(null);
	const titleId = useId();
	const descriptionId = useId();

	useEffect(() => {
		const dialog = dialogRef.current;
		if (!dialog) return;

		try {
			if (window.sessionStorage.getItem(STORAGE_KEY) === "1") {
				return;
			}
		} catch {
			// Ignore sessionStorage errors in restricted browsing contexts.
		}

		if (!dialog.open) {
			dialog.showModal();
		}

		// Light-dismiss fallback for browsers without native dialog closedby="any" (e.g. Safari).
		if (!("closedBy" in HTMLDialogElement.prototype)) {
			const isOutside = (event: PointerEvent) => {
				const rect = dialog.getBoundingClientRect();
				return (
					event.clientX < rect.left ||
					event.clientX > rect.right ||
					event.clientY < rect.top ||
					event.clientY > rect.bottom
				);
			};

			let pressedOutside = false;
			const handlePointerDown = (event: PointerEvent) => {
				pressedOutside = isOutside(event);
			};
			const handlePointerUp = (event: PointerEvent) => {
				if (pressedOutside && isOutside(event)) {
					dialog.close();
				}
				pressedOutside = false;
			};

			dialog.addEventListener("pointerdown", handlePointerDown);
			dialog.addEventListener("pointerup", handlePointerUp);
			return () => {
				dialog.removeEventListener("pointerdown", handlePointerDown);
				dialog.removeEventListener("pointerup", handlePointerUp);
			};
		}
	}, []);

	function handleClose() {
		const dialog = dialogRef.current;
		if (dialog) {
			dialog.returnValue = "";
		}
		try {
			window.sessionStorage.setItem(STORAGE_KEY, "1");
		} catch {
			// Ignore sessionStorage errors in restricted browsing contexts.
		}
	}

	return (
		<dialog
			ref={dialogRef}
			aria-labelledby={titleId}
			aria-describedby={descriptionId}
			onClose={handleClose}
			{...({ closedby: "any" } as Record<string, string>)}
			className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl border border-border bg-card p-6 text-card-foreground shadow-xl"
		>
			<div className="space-y-4">
				<div className="flex items-start gap-3">
					<div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-muted text-foreground">
						<InfoIcon className="size-5" />
					</div>
					<div className="space-y-1.5">
						<h1 id={titleId} className="text-lg font-semibold leading-snug text-foreground">
							Notice
						</h1>
						<p id={descriptionId} className="text-sm text-muted-foreground leading-relaxed">
							This website is for demonstration purposes only. None of its features are functional.
						</p>
					</div>
				</div>

				<form method="dialog" className="flex justify-end pt-2">
					<Button type="submit" value="acknowledge" autoFocus>
						I understand
					</Button>
				</form>
			</div>
		</dialog>
	);
}
