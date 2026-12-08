import SpaceBackground from "@/components/SpaceBackground";

export default function AppLayout({ children }) {
  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-space-void text-star-ink">
      <SpaceBackground />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
