import React from "react";
import { MapPin, Loader } from "lucide-react";

export const HomeView = ({
	userLocation,
	isLocating,
	categories = [],
	categoryData = {},
	setSelectedCategory,
	setSelectedItem,
	setCurrentView,
	setActiveTab,
}) => {
	const handleCategoryClick = (category) => {
		setSelectedCategory(category);
		setCurrentView("category");
	};

	const getRandomItems = (categoryId, count = 4) => {
		const items = categoryData[categoryId] || [];
		return items.slice(0, count);
	};

	const handleImageError = (e, itemTitle, fallbackUrl) => {
		console.log(`Image failed to load for: ${itemTitle}`);
		if (fallbackUrl) {
			console.log(`Trying fallback image for: ${itemTitle}`);
			e.target.src = fallbackUrl;
		} else {
			e.target.style.display = "none";
		}
	};

	const handleImageLoad = (itemTitle) => {
		console.log(`Image loaded successfully for: ${itemTitle}`);
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
			{/* Header */}
			<div className="bg-gray-900/95 backdrop-blur-sm shadow-2xl p-6 border-b border-gray-800/50">
				<h1 className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mb-2">
					Swying
				</h1>
				<p className="text-gray-300 mb-4">Your Ticket to Connection</p>

				{/* Location Display */}
				<div className="flex items-center text-gray-300">
					<MapPin className="w-4 h-4 mr-2 text-pink-400" />
					{isLocating ? (
						<div className="flex items-center">
							<Loader className="w-4 h-4 mr-2 animate-spin" />
							Locating...
						</div>
					) : (
						<span>{userLocation?.city || "Bengaluru"}</span>
					)}
				</div>
			</div>

			{/* Categories Grid */}
			<div className="p-6">
				<h2 className="text-2xl font-bold text-white mb-6">
					What are you looking for?
				</h2>

				<div className="grid grid-cols-2 gap-4 mb-8">
					{categories && categories.length > 0 ? (
						categories.map((category) => {
							const IconComponent = category.icon;
							const sampleItems = getRandomItems(category.id, 4);

							// Debug logging
							console.log(`Category: ${category.name}`, sampleItems);

							return (
								<div
									key={category.id}
									onClick={() => handleCategoryClick(category)}
									className="bg-gray-900/90 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden cursor-pointer transform hover:scale-105 transition-all duration-300 border border-gray-800/50 hover:border-pink-500/30"
								>
									{/* Category Header with Image */}
									<div className="relative h-32">
										{sampleItems.length > 0 && sampleItems[0].imageUrl ? (
											<img
												src={sampleItems[0].imageUrl}
												alt={category.name}
												className="w-full h-full object-cover"
												onLoad={() =>
													handleImageLoad(`${category.name} header`)
												}
												onError={(e) =>
													handleImageError(
														e,
														`${category.name} header`,
														sampleItems[0].fallbackImage
													)
												}
											/>
										) : (
											<div
												className={`w-full h-full bg-gradient-to-br ${category.color}`}
											/>
										)}
										<div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
										<div className="absolute top-3 left-3">
											<IconComponent className="w-8 h-8 text-white" />
										</div>
										<div className="absolute bottom-3 left-3">
											<h3 className="font-bold text-lg text-white">
												{category.name}
											</h3>
										</div>
									</div>

									{/* Sample Items Preview */}
									<div className="p-4">
										{sampleItems.length > 0 ? (
											<div className="space-y-2">
												{sampleItems.map((item, index) => (
													<div
														key={index}
														className="flex items-center space-x-2"
													>
														{item.imageUrl && (
															<img
																src={item.imageUrl}
																alt={item.title}
																className="w-8 h-8 rounded-lg object-cover flex-shrink-0"
																onLoad={() => handleImageLoad(item.title)}
																onError={(e) =>
																	handleImageError(
																		e,
																		item.title,
																		item.fallbackImage
																	)
																}
															/>
														)}
														<div className="flex-1 min-w-0">
															<div className="text-sm text-gray-300 font-medium truncate">
																{item.title}
															</div>
															<div className="text-xs text-gray-500">
																{item.date} • {item.price}
															</div>
														</div>
													</div>
												))}
											</div>
										) : (
											<div className="text-sm text-gray-500 italic">
												No events available
											</div>
										)}

										<div className="mt-3 text-xs text-pink-400 font-medium">
											Tap to explore →
										</div>
									</div>
								</div>
							);
						})
					) : (
						<div className="col-span-2 text-center py-8">
							<div className="text-gray-500">Loading categories...</div>
						</div>
					)}
				</div>

				{/* Quick Actions */}
				<div className="bg-gray-900/90 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-gray-800/50">
					<h3 className="text-xl font-bold text-white mb-4">Quick Actions</h3>
					<div className="grid grid-cols-2 gap-4">
						<button
							onClick={() => setCurrentView("ticketSelection")}
							className="bg-gradient-to-r from-pink-600 to-purple-600 text-white px-4 py-3 rounded-xl font-semibold hover:from-pink-700 hover:to-purple-700 transition-all duration-300"
						>
							Find Tickets
						</button>
						<button
							onClick={() =>
								setActiveTab ? setActiveTab("map") : setCurrentView("map")
							}
							className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300"
						>
							View Map
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};
