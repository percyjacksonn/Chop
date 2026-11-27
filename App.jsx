import { Route, Routes } from "react-router-dom";
import Shell from "./components/Shell.jsx";
import Home from "./pages/Home.jsx";
import Roadmap from "./pages/Roadmap.jsx";
import Projects from "./pages/Projects.jsx";
import Advanced from "./pages/Advanced.jsx";
import Library from "./pages/Library.jsx";
import Sources from "./pages/Sources.jsx";
export default function App() {
  return (
    <Shell>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/roadmap" element={<Roadmap />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/advanced" element={<Advanced />} />
        <Route path="/library" element={<Library />} />
        <Route path="/sources" element={<Sources />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </Shell>
  );
}
