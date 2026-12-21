import { PlusCircleIcon, TriangleAlertIcon } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "../ui/button";

interface EmptyStateProps {
    title: string;
    description: string;
    buttonText: string;
    href: string;
}

export function EmptyState({ title, description, buttonText, href }: EmptyStateProps) {
    return (
        <div className="flex flex-col flex-1 h-full items-center justify-center rounded-md border-dashed border p-8 text-center animate-in fade-in-50">
            <div className="flex size-20 items-center justify-center rounded-xl bg-primary/10">
                <TriangleAlertIcon className="size-10 text-primary" />
            </div>
            <h2 className="text-2xl mt-4">
                {title}
            </h2>
            <p className="text-sm text-muted-foreground mt-2">
                {description}
            </p>
            <Link href={href} className={buttonVariants({ className: "mt-6 flex items-center gap-2" })}>
                <PlusCircleIcon className="size-4" />
                {buttonText}
            </Link>
        </div>
    );
}