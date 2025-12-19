import { Routes, Route } from "react-router-dom";
import "./index.css";

// Pages
import HomePage from "@/pages/HomePage";
import PageNotFound from "@/pages/PageNotFound";
import AboutPage from "@/pages/AboutPage";
import ProjectPage from "@/pages/ProjectPage";
import ContactPage from "@/pages/ContactPage";
import AppLayout from "./layout/AppLayout";
import ProjectDetailsPage from "./pages/ProjectDetailsPage";

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/projects" element={<ProjectPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/projects/:id" element={<ProjectDetailsPage/>}/>

        <Route path="*" element={<PageNotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
