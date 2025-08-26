import React from "react";
import { ArrowLeft, X, Heart } from "lucide-react";

export const SwipeModeView = ({
	ticketStatus,
	currentProfileIndex,
	swipeDirection,
	handleSwipe,
	getProfilesForTicketStatus,
	setCurrentView,
}) => {
	const currentProfiles = getProfilesForTicketStatus(ticketStatus);
	const profile = currentProfiles[currentProfileIndex];

	const swipeAnimation =
		swipeDirection === "right"
			? "animate-swipe-right"
			: swipeDirection === "left"
			? "animate-swipe-left"
			: "";

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex flex-col p-4 text-white">
			<div className="flex-shrink-0">
				<button
					onClick={() => setCurrentView("ticketSelection")}
					className="flex items-center text-pink-400 mb-4"
				>
					<ArrowLeft className="w-5 h-5 mr-2" /> Back
				</button>
			</div>
			<div className="flex-grow flex flex-col items-center justify-center relative">
				{profile ? (
					<div
						className={`w-full max-w-sm relative transition-transform duration-300 ${swipeAnimation}`}
					>
						<div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-gray-800/50">
							<img
								src={profile.image}
								alt={profile.name}
								className="w-full h-auto object-cover"
								onError={(e) => {
									e.target.onerror = null;
									e.target.src =
										"https://placehold.co/400x600/222/FFF?text=Image+Error";
								}}
							/>
							<div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
							<div className="absolute bottom-0 left-0 p-6 text-white w-full">
								<h2 className="text-3xl font-bold">
									{profile.name}, {profile.age}
								</h2>
								<p className="text-gray-300 mb-3">{profile.distance}</p>
								<p className="mb-4 text-white/90 italic">"{profile.bio}"</p>
								<div className="flex flex-wrap gap-2">
									{profile.interests.map((interest) => (
										<span
											key={interest}
											className="bg-white/20 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full"
										>
											{interest}
										</span>
									))}
								</div>
							</div>
						</div>
					</div>
				) : (
					<div className="text-center text-gray-400">
						<p className="text-xl">No more profiles for now.</p>
						<button
							onClick={() => setCurrentView("matches")}
							className="mt-4 bg-pink-600 text-white px-6 py-2 rounded-lg"
						>
							See Your Matches
						</button>
					</div>
				)}
			</div>
			{profile && (
				<div className="flex-shrink-0 flex justify-center items-center space-x-8 py-6">
					<button
						onClick={() => handleSwipe("left")}
						className="w-20 h-20 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 text-rose-400 flex items-center justify-center shadow-lg"
					>
						<X size={40} />
					</button>
					<button
						onClick={() => handleSwipe("right")}
						className="w-24 h-24 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 text-white flex items-center justify-center shadow-2xl shadow-pink-500/30"
					>
						<Heart size={48} fill="currentColor" />
					</button>
				</div>
			)}
		</div>
	);
};
