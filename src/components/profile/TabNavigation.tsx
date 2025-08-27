import React from "react";

interface TabNavigationProps {
  activeTab: "links" | "about";
  setActiveTab: (tab: "links" | "about") => void;
  tabClasses?: string;
  activeTabClasses?: string;
}

const TabNavigation: React.FC<TabNavigationProps> = ({
  activeTab,
  setActiveTab,
  tabClasses = "px-7 py-3 rounded-lg font-semibold transition-all duration-300 text-slate-600 hover:-translate-y-1 bg-white/50 backdrop-blur-sm",
  activeTabClasses = "text-white bg-gradient-to-r from-slate-700 to-slate-600 shadow-lg",
}) => (
  <div className="flex gap-2">
    <button
      className={`${tabClasses} ${
        activeTab === "links" ? activeTabClasses : ""
      }`}
      onClick={() => setActiveTab("links")}
      type="button"
    >
      Links
    </button>
    <button
      className={`${tabClasses} ${
        activeTab === "about" ? activeTabClasses : ""
      }`}
      onClick={() => setActiveTab("about")}
      type="button"
    >
      About
    </button>
  </div>
);

export default TabNavigation;
