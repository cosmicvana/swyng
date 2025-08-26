import React from "react";
import { X } from "lucide-react";

export const StoryView = ({ story, onClose }) => {
	// Automatically close the story after 5 seconds.
	React.useEffect(() => {
		const timer = setTimeout(() => {
			onClose();
		}, 5000);

		return () => clearTimeout(timer);
	}, [onClose]);

	return (
		<div className="fixed inset-0 bg-black z-50 flex flex-col">
			<img
				src={story.imageUrl}
				alt="Story"
				className="absolute inset-0 w-full h-full object-cover"
			/>
			<div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
			<div className="relative z-10 p-4 flex-grow flex flex-col justify-between">
				<div>
					<div className="h-1 bg-white/30 rounded-full overflow-hidden mb-2">
						<div className="h-full bg-white animate-story-progress"></div>
					</div>
					<div className="flex items-center justify-between">
						<div className="flex items-center">
							<div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-2xl mr-3">
								{story.userAvatar}
							</div>
							<div>
								<p className="font-bold text-white">{story.userHandle}</p>
								<p className="text-xs text-gray-300">{story.locationName}</p>
							</div>
						</div>
						<button onClick={onClose} className="text-white">
							<X size={28} />
						</button>
					</div>
				</div>
				<div className="text-center text-white pb-8">
					<p className="text-lg font-semibold drop-shadow-lg">
						{story.postText}
					</p>
				</div>
			</div>
		</div>
	);
};
