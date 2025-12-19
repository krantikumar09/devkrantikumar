import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

const ProjectLoadingSkeleton = () => {
  const skeletonCards = Array.from({ length: 4 });
  return (
    <>
      {skeletonCards.map((_, index) => (
        <div key={index} className="w-full space-y-3">
          <Skeleton className="h-[400px] w-full  rounded-[30px]" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-[80%]" />
            <Skeleton className="h-10 w-[40%] rounded-full" />
          </div>
        </div>
      ))}
    </>
  );
};

export default ProjectLoadingSkeleton;
