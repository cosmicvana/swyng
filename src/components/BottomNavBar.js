import React from "react";
import { Home, Map, Sparkles, User } from "lucide-react";

export const BottomNavBar = ({ activeTab, onTabClick }) => {
	const navItems = [
		{ id: "home", label: "Home", icon: Home },
		{ id: "map", label: "WYA!", icon: Map },
		{ id: "scene", label: "Scene", icon: Sparkles },
		{ id: "profile", label: "Profile", icon: User },
	];

	return (
		<div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-gray-900/80 backdrop-blur-lg border-t border-gray-700/50 flex justify-around items-center p-2 z-50">
			{navItems.map((item) => (
				<button
					key={item.id}
					onClick={() => onTabClick(item.id)}
					className={`flex flex-col items-center justify-center w-full p-2 rounded-lg transition-colors duration-300 ${
						activeTab === item.id
							? "text-pink-400"
							: "text-gray-400 hover:text-white"
					}`}
				>
					<item.icon className="w-6 h-6 mb-1" />
					<span className="text-xs font-medium">{item.label}</span>
				</button>
			))}
		</div>
	);
};
