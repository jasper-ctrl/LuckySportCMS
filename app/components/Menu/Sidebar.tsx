import React from "react";
type MenuItem =
  | { label: string; path: string; img: string }
  | { label: string; path: string; Icon: React.ComponentType<{ color?: string; className?: string }> };

//   const menuItems: MenuItem[] = [
//     { label: "SPORTS", path: "/sports", Icon: GiSoccerBall },
//     { label: "SETTINGS", path: "/setting", Icon: VscSettings },
//     { label: "STYLING", path: "/styling", Icon: MdOutlineFormatColorFill },
// ];

const Sidebar = () => {
  return (
    <div
      className="flex flex-col bg-secondary-1000 flex-shrink-0 transition-all duration-300 overflow-hidden relative"
      style={{ width: 80 }}
    >
      <div className="absolute top-0 right-0 h-full w-[2px] bg-red-600" />
      Sidebar!!
    </div>
  );
};

export default Sidebar;
