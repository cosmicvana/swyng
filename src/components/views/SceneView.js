import React, { useState } from "react";
import { Plus, Heart, MessageCircle, Send, Share2 } from "lucide-react";

export const SceneView = ({ storiesData, setActiveStory }) => {
	const [posts, setPosts] = useState(storiesData);
	const [showComments, setShowComments] = useState({});
	const [newComment, setNewComment] = useState({});

	const now = new Date();
	const archivedPosts = posts; // keep timeline below showing all posts (sorted implicitly by createdAt later if needed)

	// Group posts by location into pseudo accounts (use latest post regardless of age)
	const byLocation = Object.values(
		posts.reduce((acc, story) => {
			const key = story.locationId || story.locationName;
			if (!acc[key]) {
				acc[key] = {
					locationId: story.locationId,
					locationName: story.locationName,
					stories: [],
					latest: story,
				};
			}
			acc[key].stories.push(story);
			if (new Date(story.createdAt) > new Date(acc[key].latest.createdAt)) {
				acc[key].latest = story;
			}
			return acc;
		}, {})
	)
		// Sort by most recently updated location
		.sort(
			(a, b) => new Date(b.latest.createdAt) - new Date(a.latest.createdAt)
		);

	const formatPostTimestamp = (timestamp) => {
		const diffInHours = (now - new Date(timestamp)) / (1000 * 60 * 60);
		if (diffInHours < 1) return "Just now";
		if (diffInHours < 24) return `${Math.floor(diffInHours)}h ago`;
		return `${Math.floor(diffInHours / 24)}d ago`;
	};

	const handleLike = (postId) => {
		setPosts((prevPosts) =>
			prevPosts.map((post) =>
				post.id === postId
					? {
							...post,
							isLiked: !post.isLiked,
							likes: post.isLiked ? post.likes - 1 : post.likes + 1,
					  }
					: post
			)
		);
	};

	const handleComment = (postId) => {
		setShowComments((prev) => ({
			...prev,
			[postId]: !prev[postId],
		}));
	};

	const handleShare = (postId) => {
		const post = posts.find((p) => p.id === postId);
		if (navigator.share) {
			navigator.share({
				title: `${post.userHandle}'s post`,
				text: post.postText,
				url: window.location.href,
			});
		} else {
			navigator.clipboard.writeText(`${post.userHandle}: ${post.postText}`);
			alert("Post link copied to clipboard!");
		}
	};

	const addComment = (postId) => {
		if (!newComment[postId]?.trim()) return;

		const comment = {
			id: Date.now(),
			user: "@you",
			text: newComment[postId],
			timestamp: "Just now",
		};

		setPosts((prevPosts) =>
			prevPosts.map((post) =>
				post.id === postId
					? {
							...post,
							comments: post.comments + 1,
							commentsList: [...post.commentsList, comment],
					  }
					: post
			)
		);

		setNewComment((prev) => ({ ...prev, [postId]: "" }));
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
			<div className="bg-gray-900/95 backdrop-blur-sm shadow-2xl p-4 border-b border-gray-800/50">
				<h1 className="text-2xl font-bold">Live Scene</h1>
				<p className="text-gray-400">See what's happening right now</p>
			</div>
			<div className="p-4">
				<h2 className="text-xl font-bold mb-4 text-pink-400">My Scene</h2>
				<div className="flex items-center space-x-4 pb-4">
					<div className="flex-shrink-0 text-center cursor-pointer">
						<div className="w-20 h-20 rounded-full bg-gray-800 flex items-center justify-center">
							<Plus className="w-8 h-8 text-gray-500" />
						</div>
						<p className="text-sm mt-2">Add Your Scene</p>
					</div>
				</div>

				<h2 className="text-xl font-bold mb-4 text-cyan-400">
					Scenes At The Moment
				</h2>
				<div className="flex overflow-x-auto space-x-4 pb-4">
					{byLocation.map((loc) => (
						<div
							key={loc.locationId || loc.locationName}
							className="flex-shrink-0 text-center cursor-pointer"
							onClick={() => setActiveStory(loc.latest)}
						>
							<div className="relative w-20 h-20 rounded-full overflow-hidden ring-2 ring-pink-500/60">
								<img
									src={loc.latest.imageUrl}
									alt={loc.locationName}
									className="w-full h-full object-cover"
								/>
								<div className="absolute -top-1 -right-1 bg-pink-600 text-white text-[10px] px-1.5 py-0.5 rounded-full">
									{loc.stories.length}
								</div>
							</div>
							<p className="text-sm mt-2 truncate w-20">{loc.locationName}</p>
							<p className="text-[10px] text-gray-500 -mt-1">
								updated {formatPostTimestamp(loc.latest.createdAt)}
							</p>
						</div>
					))}
				</div>

				<h2 className="text-2xl font-bold my-6 text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-400">
					What's Happening Now
				</h2>
				<div className="space-y-4">
					{archivedPosts.map((post) => (
						<div key={post.id} className="bg-gray-900/80 p-4 rounded-2xl">
							<div className="flex items-center mb-3">
								<div className="text-2xl mr-3">{post.userAvatar}</div>
								<div className="flex-1">
									<p className="font-bold">{post.userHandle}</p>
									<p className="text-xs text-gray-400">
										{formatPostTimestamp(post.createdAt)} at {post.locationName}
									</p>
								</div>
							</div>
							<p className="text-gray-300 mb-4">{post.postText}</p>
							<img
								src={post.imageUrl}
								alt="Post"
								className="rounded-lg w-full h-64 object-cover mb-4"
							/>

							{/* Interactive Actions */}
							<div className="flex justify-between items-center mb-4 text-gray-400">
								<button
									className={`flex items-center space-x-2 transition-colors ${
										post.isLiked ? "text-pink-500" : "hover:text-pink-400"
									}`}
									onClick={() => handleLike(post.id)}
								>
									<Heart
										className={`w-5 h-5 ${post.isLiked ? "fill-current" : ""}`}
									/>
									<span>{post.likes}</span>
								</button>
								<button
									className="flex items-center space-x-2 hover:text-cyan-400 transition-colors"
									onClick={() => handleComment(post.id)}
								>
									<MessageCircle className="w-5 h-5" />
									<span>{post.comments}</span>
								</button>
								<button
									className="flex items-center space-x-2 hover:text-emerald-400 transition-colors"
									onClick={() => handleShare(post.id)}
								>
									<Share2 className="w-5 h-5" />
									<span>{post.shares}</span>
								</button>
								<button className="hover:text-white transition-colors">
									<Send className="w-5 h-5" />
								</button>
							</div>

							{/* Comments Section */}
							{showComments[post.id] && (
								<div className="border-t border-gray-700 pt-4">
									<h4 className="text-sm font-semibold text-gray-300 mb-3">
										Comments
									</h4>
									<div className="space-y-3 mb-4">
										{post.commentsList.map((comment) => (
											<div
												key={comment.id}
												className="flex items-start space-x-2"
											>
												<div className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center text-xs">
													{comment.user.charAt(1)}
												</div>
												<div className="flex-1">
													<p className="text-sm">
														<span className="font-semibold text-gray-200">
															{comment.user}
														</span>
														<span className="text-gray-300 ml-2">
															{comment.text}
														</span>
													</p>
													<p className="text-xs text-gray-500 mt-1">
														{comment.timestamp}
													</p>
												</div>
											</div>
										))}
									</div>

									{/* Add Comment */}
									<div className="flex space-x-2">
										<input
											type="text"
											placeholder="Add a comment..."
											value={newComment[post.id] || ""}
											onChange={(e) =>
												setNewComment((prev) => ({
													...prev,
													[post.id]: e.target.value,
												}))
											}
											className="flex-1 bg-gray-800 text-white px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
										/>
										<button
											onClick={() => addComment(post.id)}
											className="bg-pink-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-pink-700 transition-colors"
										>
											Post
										</button>
									</div>
								</div>
							)}
						</div>
					))}
				</div>
			</div>
		</div>
	);
};
