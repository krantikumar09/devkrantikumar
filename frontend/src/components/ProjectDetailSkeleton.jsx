import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

const ProjectDetailSkeleton = () => {
  return (
    <>
      <div className="container section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <Skeleton className="aspect-square" />

          <div className="space-y-5">
            <Skeleton className="h-4  w-[10%]" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-[80%]" />
            <Skeleton className="h-8 w-[20%]" />
          </div>
        </div>
      </div>
    </>
  );
};

export default ProjectDetailSkeleton;
