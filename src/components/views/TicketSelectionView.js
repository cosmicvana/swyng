import React from "react";
import { ArrowLeft, Ticket, UserCheck, Sparkles } from "lucide-react";

export const TicketSelectionView = ({
	setCurrentView,
	setTicketStatus,
	setCurrentProfileIndex,
}) => {
	const handleSelection = (status) => {
		setTicketStatus(status);
		setCurrentProfileIndex(0); // Reset profile index for the new stack
		setCurrentView("swipeMode");
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
			<div className="bg-gray-900/95 backdrop-blur-sm shadow-2xl p-4 border-b border-gray-800/50 sticky top-0 z-20">
				<button
					onClick={() => setCurrentView("itemDetail")}
					className="flex items-center text-pink-400 mb-4"
				>
					<ArrowLeft className="w-5 h-5 mr-2" /> Back to Event
				</button>
				<h1 className="text-2xl font-bold">Choose Your Intentions</h1>
				<p className="text-gray-400">Let's find your perfect companion</p>
			</div>
			<div className="p-4 space-y-6">
				<div
					onClick={() => handleSelection("have-tickets")}
					className="bg-gradient-to-br from-gray-800 to-black/90 rounded-2xl p-6 shadow-2xl cursor-pointer border border-emerald-500/30 hover:border-emerald-400/50"
				>
					<div className="flex items-center mb-4">
						<div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center">
							<Ticket className="w-8 h-8 text-white" />
						</div>
						<div className="ml-4">
							<h3 className="font-bold text-xl text-white">I'm Ready to Go!</h3>
							<p className="text-gray-400">Seeking someone to join me</p>
						</div>
					</div>
				</div>
				<div
					onClick={() => handleSelection("looking-for-someone")}
					className="bg-gradient-to-br from-gray-800 to-black/90 rounded-2xl p-6 shadow-2xl cursor-pointer border border-purple-500/30 hover:border-purple-400/50"
				>
					<div className="flex items-center mb-4">
						<div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center">
							<UserCheck className="w-8 h-8 text-white" />
						</div>
						<div className="ml-4">
							<h3 className="font-bold text-xl text-white">
								Seeking Someone Special
							</h3>
							<p className="text-gray-400">Let's plan this evening together</p>
						</div>
					</div>
				</div>
				<div className="bg-gray-800/50 p-6 rounded-2xl text-center border border-gray-700/50">
					<Sparkles className="w-8 h-8 text-white mx-auto mb-4" />
					<h3 className="text-lg font-bold text-white">
						The Ultimate Experience Awaits
					</h3>
					<p className="text-gray-400">
						Your choice determines who you'll meet. Choose wisely!
					</p>
				</div>
			</div>
		</div>
	);
};
