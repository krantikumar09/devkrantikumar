import { useQuery } from "@tanstack/react-query";
import {
  getAllProjects,
  getFeaturedProjects,
  getProjectDetails,
} from "../services/projectServices";

export const useFeaturedProjects = () => {
  return useQuery({
    queryKey: ["featuredProjects"],
    queryFn: getFeaturedProjects,
    staleTime: 1000 * 60 * 5,
    keepPreviousData: true,
    retry: 1,
  });
};

export const useAllProjects = () => {
  return useQuery({
    queryKey: ["allProjects"],
    queryFn: getAllProjects,
    staleTime: 1000 * 6 * 5,
    keepPreviousData: true,
    retry: 1,
  });
};

// export const useProjectDetails = (id) => {
//   return useQuery({
//     queryKey: ["project", id],
//     queryFn: getProjectDetails(id),
//     staleTime: 1000 * 6 * 5,
//     keepPreviousData: true,
//     retry: 1,
//   });
// };
