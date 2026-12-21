import { cn } from "@/lib/utils";
import { CloudAlertIcon, CloudUploadIcon, ImageIcon, Loader2Icon, XIcon } from "lucide-react";
import { Button } from "../ui/button";
import Image from "next/image";

export function RenderEmptyState({ isDragActive }: { isDragActive: boolean; }) {
    return (
        <div className="text-center">
            <div className="flex items-center mx-auto justify-center size-16 rounded-xl bg-muted mb-4">
                <CloudUploadIcon className={cn("size-10 text-muted-foreground",
                    isDragActive && "text-primary"
                )} />
            </div>
            <p className="mb-4">
                Drag and drop files here or click to upload a file
            </p>
            <Button type="button" className="w-full">
                Upload
            </Button>
        </div>
    );
}

export function RenderErrorState() {
    return (
        <div className="text-center">
            <div className="flex items-center mx-auto justify-center size-16 rounded-xl bg-destructive/10 mb-4">
                <CloudAlertIcon className="size-10 text-destructive" />
            </div>
            <p className="mb-4">
                Failed to upload the image. Please try again.
            </p>
            <Button type="button" className="w-full">
                Try Again
            </Button>
        </div>
    );
}

export function RenderUploadedState({ previewUrl, isDeleting, handleRemoveFile, fileType }: { previewUrl: string; isDeleting: boolean; handleRemoveFile: () => void; fileType: "image" | "video"; }) {
    return (
        <div className="relative w-full h-full flex items-center justify-center">
            {fileType === "video" ? (
                <video src={previewUrl} controls className="rounded-md w-full h-full"></video>
            ) : (
                <Image src={previewUrl} alt="Uploaded File" fill className="object-contain" />
            )}
            <Button variant="destructive" size="icon" className={cn("absolute top-0 right-0")} onClick={handleRemoveFile} disabled={isDeleting}>
                {isDeleting ? (
                    <Loader2Icon className="size-4 animate-spin" />
                ) : (
                    <XIcon className="size-4" />
                )}
            </Button>
        </div>
    );
}

export function RenderUploadingState({ progress, file }: { progress: number; file: File; }) {
    return (
        <div className="text-center flex justify-center items-center flex-col">
            <p>{progress} %</p>
            <p className="mt-2 text-sm font-medium text-foreground">
                Uploading...
            </p>
            <p className="mt-1 text-xs text-muted-foreground truncate max-w-xs">
                {file.name}
            </p>
        </div>
    );
}