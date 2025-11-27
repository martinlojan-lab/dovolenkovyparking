import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function ProfileNav() {
  const [activeTab, setActiveTab] = useState("posts");

  const tabs = [
    { id: "posts", label: "Příspěvky" },
    { id: "about", label: "Informace" },
    { id: "friends", label: "Přátelé" },
    { id: "photos", label: "Fotky" },
    { id: "videos", label: "Videa" },
    { id: "more", label: "Další", icon: ChevronDown },
  ];

  return (
    <div className="bg-white border-b sticky top-[60px] z-40">
      <div className="max-w-[1440px] mx-auto px-4">
        <nav className="flex gap-2 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 flex items-center gap-1 border-b-4 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-600 hover:bg-gray-100"
              }`}
            >
              {tab.label}
              {tab.icon && <tab.icon className="w-4 h-4" />}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
