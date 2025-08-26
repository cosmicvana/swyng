import React from "react";
import {
	ArrowLeft,
	Loader,
	TreePine,
	Clock,
	Calendar,
	MapPin,
	Star,
} from "lucide-react";

// This card shows the detailed view of an event or movie in a list.
const ItemCard = ({ item, onClick, selectedCategory }) => {
	// A helper to get a gradient based on the item type for visual flair.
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

	const handleImageError = (e) => {
		console.log(`Image failed to load for: ${item.title}`);
		// Hide the image and show gradient background instead
		e.target.style.display = "none";
	};

	const handleImageLoad = () => {
		console.log(`Image loaded successfully for: ${item.title}`);
	};

	return (
		<div className="bg-gray-900/90 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden mb-4 transform hover:scale-102 transition-all duration-300 border border-gray-800/50 hover:border-pink-500/30">
			<div className="w-full h-48 relative overflow-hidden">
				{/* Show actual image if available */}
				{item.imageUrl ? (
					<img
						src={item.imageUrl}
						alt={item.title}
						className="w-full h-full object-cover"
						onLoad={handleImageLoad}
						onError={handleImageError}
					/>
				) : (
					<div
						className={`w-full h-full bg-gradient-to-br ${getGradientForItem(
							item.type
						)}`}
					/>
				)}

				{/* Overlay for better text readability */}
				<div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

				{/* Type badge */}
				<div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm">
					{item.type}
				</div>

				{/* Title overlay on image */}
				<div className="absolute bottom-4 left-4">
					<h3 className="font-bold text-xl text-white mb-1">{item.title}</h3>
					{item.duration && (
						<div className="flex items-center text-gray-200 text-sm">
							<Clock className="w-4 h-4 mr-2 text-pink-400" />
							{item.duration}
						</div>
					)}
				</div>
			</div>

			<div className="p-4">
				{/* Show title again if not already shown on image */}
				{!item.imageUrl && (
					<h3 className="font-bold text-xl mb-2 text-white">{item.title}</h3>
				)}

				{/* Show duration again if not already shown on image */}
				{item.duration && !item.imageUrl && (
					<div className="flex items-center text-gray-300 text-sm mb-1">
						<Clock className="w-4 h-4 mr-2 text-pink-400" />
						{item.duration}
					</div>
				)}

				<div className="flex items-center text-gray-300 text-sm mb-1">
					<Calendar className="w-4 h-4 mr-2 text-purple-400" />
					{item.date} • {item.time}
				</div>
				<div className="flex items-center text-gray-300 text-sm mb-1">
					<MapPin className="w-4 h-4 mr-2 text-rose-400" />
					{item.venue}, {item.city}
				</div>
				<div className="flex items-center text-gray-300 text-sm mb-3">
					<Star className="w-4 h-4 mr-2 text-yellow-400" />
					{item.starRating} • {item.interestedCount} interested
				</div>
				<div className="flex justify-between items-center">
					<span className="font-bold text-lg text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
						{item.price}
					</span>
					<button
						onClick={onClick}
						className="bg-gradient-to-r from-pink-600 to-purple-600 text-white px-6 py-2 rounded-xl font-semibold hover:from-pink-700 hover:to-purple-700 transition-all duration-300"
					>
						{selectedCategory?.id === "movies" ? "Book Tickets" : "Book Now"}
					</button>
				</div>
			</div>
		</div>
	);
};

export const CategoryView = ({
	selectedCategory,
	userLocation,
	isLocating,
	categoryData,
	setSelectedItem,
	setCurrentView,
}) => {
	// Filter items based on the selected category and user's location.
	const filteredItems = userLocation
		? (categoryData[selectedCategory?.id] || []).filter(
				(item) => item.city === userLocation.city
		  )
		: [];

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
			<div className="bg-gray-900/95 backdrop-blur-sm shadow-2xl p-4 border-b border-gray-800/50 sticky top-0 z-20">
				<button
					onClick={() => setCurrentView("home")}
					className="flex items-center text-pink-400 mb-4"
				>
					<ArrowLeft className="w-5 h-5 mr-2" /> Back to Home
				</button>
				<div className="flex items-center">
					<div
						className={`w-12 h-12 bg-gradient-to-br ${selectedCategory?.color} rounded-2xl flex items-center justify-center mr-4`}
					>
						{selectedCategory && (
							<selectedCategory.icon className="w-6 h-6 text-white" />
						)}
					</div>
					<div>
						<h1 className="text-2xl font-bold text-white">
							{selectedCategory?.name}
						</h1>
						<p className="text-gray-400">
							{filteredItems?.length || 0} options in {userLocation?.city}
						</p>
					</div>
				</div>
			</div>
			<div className="p-4">
				{isLocating ? (
					<div className="text-center py-20">
						<Loader className="w-8 h-8 mx-auto animate-spin" />
					</div>
				) : filteredItems.length > 0 ? (
					filteredItems.map((item) => (
						<ItemCard
							key={item.id}
							item={item}
							selectedCategory={selectedCategory}
							onClick={() => {
								setSelectedItem(item);
								setCurrentView("itemDetail");
							}}
						/>
					))
				) : (
					<div className="text-center py-20 px-4 text-gray-400">
						<TreePine className="w-16 h-16 mx-auto text-cyan-400 mb-4" />
						<h2 className="text-xl font-bold text-white mb-2">
							Nothing to see here... yet!
						</h2>
						<p>
							There are currently no {selectedCategory?.name.toLowerCase()}{" "}
							listed in {userLocation?.city}.
						</p>
					</div>
				)}
			</div>
		</div>
	);
};
