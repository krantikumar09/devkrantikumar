import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { AppProvider } from "@/context/AppContext.jsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import SmoothScroll from "@/components/animation/SmoothScroll.jsx";
import ScrollToTop from "@/components/animation/ScrollToTop.jsx";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <SmoothScroll>
    <BrowserRouter>
      <ScrollToTop />
      <AppProvider>
        <QueryClientProvider client={queryClient}>
          <App />
        </QueryClientProvider>
      </AppProvider>
    </BrowserRouter>
  </SmoothScroll>
);
