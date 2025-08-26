import React from "react";
import { ArrowLeft, MessageSquare, Sparkles } from "lucide-react";

export const MatchesView = ({
	matches,
	selectedItem,
	setCurrentView,
	setActiveTab,
}) => (
	<div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
		<div className="bg-gray-900/95 backdrop-blur-sm shadow-2xl p-4 border-b border-gray-800/50 sticky top-0 z-20">
			<button
				onClick={() => {
					setActiveTab("home");
					setCurrentView("home");
				}}
				className="flex items-center text-pink-400 mb-4"
			>
				<ArrowLeft className="w-5 h-5 mr-2" /> Back to Home
			</button>
			<h1 className="text-2xl font-bold">Your Connections</h1>
			<p className="text-gray-400">
				It's a match! Time to start a conversation.
			</p>
		</div>
		<div className="p-4">
			{matches.length > 0 ? (
				<div className="space-y-4">
					{matches.map((match) => (
						<div
							key={match.id}
							className="bg-gray-800/80 p-4 rounded-2xl flex items-center shadow-lg border border-gray-700/50"
						>
							<img
								src={match.image}
								alt={match.name}
								className="w-20 h-20 rounded-full object-cover border-2 border-pink-500"
								onError={(e) => {
									e.target.onerror = null;
									e.target.src = "https://placehold.co/80x80/222/FFF?text=...";
								}}
							/>
							<div className="ml-4 flex-grow">
								<h3 className="font-bold text-lg text-white">{match.name}</h3>
								<p className="text-sm text-gray-400">
									You matched for {selectedItem?.title}
								</p>
							</div>
							<button className="bg-gradient-to-r from-pink-600 to-purple-600 text-white p-3 rounded-full">
								<MessageSquare size={20} />
							</button>
						</div>
					))}
				</div>
			) : (
				<div className="text-center py-20 px-4">
					<Sparkles className="w-16 h-16 mx-auto text-purple-400 mb-4" />
					<h2 className="text-xl font-bold text-white mb-2">
						No Connections Yet
					</h2>
					<p className="text-gray-400">
						Keep swiping to find your perfect match!
					</p>
				</div>
			)}
		</div>
	</div>
);
