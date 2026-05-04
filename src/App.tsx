import AllRoutes from "./routes/AllRoutes";

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#0a0a0f]">
      {/* Background mesh gradient */}
      <div className="mesh-gradient" />
      {/* Content */}
      <div className="relative z-10">
        <AllRoutes />
      </div>
    </div>
  );
}