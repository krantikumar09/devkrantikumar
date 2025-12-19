import axios from "axios";

const baseUrl = import.meta.env.VITE_BACKEND_URL;

export const getFeaturedProjects = async () => {
  const res = await axios.get(`${baseUrl}/api/project/featured`);
  return res.data.featuredProjects;
};

export const getAllProjects = async () => {
  const res = await axios.get(`${baseUrl}/api/project/`);
  return res.data.allProjects;
};

export const getProjectDetails = async (id) => {
  const res = await axios.get(`${baseUrl}/api/project/${id}`);
  return res.data.project;
};
