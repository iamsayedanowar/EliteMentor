import { AdminCoursesType } from "@/app/data/admin/admin-get-courses";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { useConstructUrl } from "@/hooks/use-construct-url";
import { ArrowRightIcon, ClockIcon, EyeIcon, IndianRupeeIcon, InfoIcon, MoreVerticalIcon, PencilIcon, School, SwatchBookIcon, Trash2Icon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface iAppProps {
    data: AdminCoursesType;
}

export function AdminCourseCard({ data }: iAppProps) {
    const thumbnailUrl = useConstructUrl(data.fileKey);
    return (
        <Card className="group relative py-0 gap-0">
            <div className="absolute top-2 right-2 z-10">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="secondary" size="icon">
                            <MoreVerticalIcon className="size-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-36">
                        <DropdownMenuItem asChild>
                            <Link href={`/admin/courses/${data.id}/edit`}>
                                <PencilIcon className="size-4 mr-2" />
                                Edit
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                            <Link href={`/courses/${data.slug}`}>
                                <EyeIcon className="size-4 mr-2" />
                                Preview
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                            <Link href={`/admin/courses/${data.id}/delete`} className="text-destructive">
                                <Trash2Icon className="size-4 mr-2" />
                                Delete
                            </Link>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
            <Image width={600} height={400} src={thumbnailUrl} alt="Image" className="w-full h-full object-cover rounded-t-lg aspect-video" />
            <CardContent className="p-4">
                <h3 className="font-medium text-lg line-clamp-2">
                    {data.title}
                </h3>
                <p className="line-clamp-2 text-sm text-muted-foreground leading-tight mt-1">
                    {data.smallDescription}
                </p>
                <div className="mt-5 flex items-center gap-x-5">
                    <div className="flex items-center gap-x-2">
                        <SwatchBookIcon className="size-6 p-1 rounded-md text-primary bg-primary/10" />
                        <p className="text-sm text-muted-foreground">
                            {data.category}
                        </p>
                    </div>
                    <div className="flex items-center gap-x-2">
                        <School className="size-6 p-1 rounded-md text-primary bg-primary/10" />
                        <p className="text-sm text-muted-foreground">
                            {data.level}
                        </p>
                    </div>
                    <div className="flex items-center gap-x-2">
                        <ClockIcon className="size-6 p-1 rounded-md text-primary bg-primary/10" />
                        <p className="text-sm text-muted-foreground">
                            {data.duration} hours
                        </p>
                    </div>
                    <div className="flex items-center gap-x-2">
                        <IndianRupeeIcon className="size-6 p-1 rounded-md text-primary bg-primary/10" />
                        <p className="text-sm text-muted-foreground">
                            {data.price}
                        </p>
                    </div>
                    <div className="flex items-center gap-x-2">
                        <InfoIcon className="size-6 p-1 rounded-md text-primary bg-primary/10" />
                        <p className="text-sm text-muted-foreground">
                            {data.status}
                        </p>
                    </div>
                </div>
                <Link href={`/admin/courses/${data.id}/edit`} className={buttonVariants({ className: "w-full mt-4" })}>
                    Edit Course <ArrowRightIcon className="size-4" />
                </Link>
            </CardContent>
        </Card>
    );
}

export function AdminCourseCardSkeleton() {
    return (
        <Card className="group relative py-0 gap-0">
            <div className="w-full relative h-fit">
                <Skeleton className="w-full rounded-t-lg aspect-video h-100 object-cover" />
            </div>
            <CardContent className="p-4">
                <Skeleton className="h-6 w-3/4 mb-2 rounded" />
                <Skeleton className="h-4 w-full mb-4 rounded" />
                <div className="mt-4 flex items-center gap-x-5">
                    <div className="flex items-center gap-x-2">
                        <Skeleton className="size-6 rounded-md" />
                        <Skeleton className="h-4 w-10 rounded" />
                    </div>
                    <div className="flex items-center gap-x-2">
                        <Skeleton className="size-6 rounded-md" />
                        <Skeleton className="h-4 w-10 rounded" />
                    </div>
                    <div className="flex items-center gap-x-2">
                        <Skeleton className="size-6 rounded-md" />
                        <Skeleton className="h-4 w-10 rounded" />
                    </div>
                    <div className="flex items-center gap-x-2">
                        <Skeleton className="size-6 rounded-md" />
                        <Skeleton className="h-4 w-10 rounded" />
                    </div>
                </div>
                <Skeleton className="mt-4 h-10 w-full rounded" />
            </CardContent>
        </Card>
    );
}