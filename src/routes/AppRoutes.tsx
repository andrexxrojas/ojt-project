// routes/AppRoutes.tsx
import { Routes, Route } from "react-router-dom";
import Layout from "../components/Layouts/Layout";
import Dashboard from "../pages/Dashboard/Dashboard";
import Projects from "../pages/Projects/Projects";
import Components from "../pages/Components/Components";
import Explore from "../pages/Explore/Explore";

export default function AppRoutes() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/components" element={<Components />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </Layout>
  );
}
