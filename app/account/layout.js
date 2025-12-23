import SideNavigation from "../_components/SideNavigation";

export default function Layout({ children }) {
  return (
    <div className="grid gap-12 grid-cols-[16rem_1fr] h-full">
      <SideNavigation />
      <div className="py-1">{children}</div>
    </div>
  );
}
