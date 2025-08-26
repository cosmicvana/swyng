import React from "react";
import {
	ArrowLeft,
	Clock,
	Calendar,
	MapPin,
	Users,
	Star,
	Flame,
} from "lucide-react";

export const ItemDetailView = ({
	selectedItem,
	selectedCategory,
	setCurrentView,
}) => {
	// Helper to get a gradient based on the item type.
	const getGradientForItem = (itemType) => {
		const gradients = {
			"Action/Thriller": "from-red-600 to-pink-600",
			"Biography/Drama": "from-blue-600 to-purple-600",
			Concert: "from-purple-600 to-fuchsia-600",
			Comedy: "from-yellow-600 to-red-600",
			Adventure: "from-emerald-600 to-cyan-600",
			Creative: "from-pink-600 to-violet-600",
			Sports: "from-orange-600 to-rose-600",
			"Food & Drink": "from-yellow-600 to-pink-600",
		};
		return gradients[itemType] || "from-gray-600 to-gray-800";
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
			<div className="bg-gray-900/95 backdrop-blur-sm shadow-2xl p-4 border-b border-gray-800/50 sticky top-0 z-20">
				<button
					onClick={() => setCurrentView("category")}
					className="flex items-center text-pink-400 mb-4"
				>
					<ArrowLeft className="w-5 h-5 mr-2" /> Back to{" "}
					{selectedCategory?.name}
				</button>
				<h1 className="text-3xl font-bold text-white">{selectedItem?.title}</h1>
			</div>
			<div className="p-4">
				<div className="bg-gray-900/90 backdrop-blur-sm rounded-2xl p-6 mb-4 shadow-2xl border border-gray-800/50">
					<div
						className={`w-full h-64 bg-gradient-to-br ${getGradientForItem(
							selectedItem?.type
						)} rounded-2xl mb-6 flex items-center justify-center relative`}
					>
						<div className="text-center text-white">
							{selectedCategory?.icon && (
								<selectedCategory.icon className="w-16 h-16 mx-auto mb-3" />
							)}
							<p className="text-xl font-semibold">{selectedItem?.type}</p>
						</div>
					</div>
					<div className="space-y-4 mb-8 text-gray-300">
						{selectedItem?.duration && (
							<div className="flex items-center">
								<Clock className="w-5 h-5 mr-3 text-pink-400" />
								<span>{selectedItem.duration}</span>
							</div>
						)}
						<div className="flex items-center">
							<Calendar className="w-5 h-5 mr-3 text-purple-400" />
							<span>
								{selectedItem?.date} • {selectedItem?.time}
							</span>
						</div>
						<div className="flex items-center">
							<MapPin className="w-5 h-5 mr-3 text-rose-400" />
							<span>
								{selectedItem?.venue}, {selectedItem?.city}
							</span>
						</div>
						<div className="flex items-center">
							<Users className="w-5 h-5 mr-3 text-fuchsia-400" />
							<span>{selectedItem?.interestedCount} people interested</span>
						</div>
						<div className="flex items-center">
							<Star className="w-5 h-5 mr-3 text-yellow-400" />
							<span>{selectedItem?.starRating}/5 rating</span>
						</div>
					</div>
					<div className="border-t border-gray-800/50 pt-6 space-y-4">
						<button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-2xl font-semibold text-lg">
							{selectedCategory?.id === "movies" ? "Book Tickets" : "Book Now"}{" "}
							- {selectedItem?.price}
						</button>
						<button
							onClick={() => setCurrentView("ticketSelection")}
							className="w-full bg-gradient-to-r from-pink-600 to-purple-600 text-white py-4 rounded-2xl font-semibold flex items-center justify-center text-lg"
						>
							<Flame className="w-6 h-6 mr-3 animate-pulse" /> Let's Swying for
							this event?
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};
