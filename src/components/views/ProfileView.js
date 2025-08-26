import React from "react";
import { Home, Edit, Verified, X, Save, Plus } from "lucide-react";

// Sub-component for viewing the profile
const ViewProfile = ({ profile, onEdit, onHomeClick }) => (
	<div>
		<div className="p-4 flex justify-between items-center bg-black/80 backdrop-blur-sm sticky top-0 z-10">
			<button onClick={onHomeClick}>
				<Home className="w-6 h-6 text-gray-400" />
			</button>
			<h1 className="text-xl font-bold">Profile</h1>
			<button onClick={onEdit}>
				<Edit className="w-6 h-6 text-gray-400" />
			</button>
		</div>
		<div className="p-4 space-y-6">
			<div className="relative">
				<div className="w-full h-96 bg-gray-800 rounded-2xl flex items-center justify-center">
					<span className="text-3xl font-bold text-gray-500">Add a photo!</span>
				</div>
				<div className="absolute bottom-0 left-0 p-4 bg-gradient-to-t from-black/80 to-transparent w-full rounded-b-2xl">
					<div className="flex items-center">
						<h2 className="text-3xl font-bold">
							{profile.name}, {profile.age}
						</h2>
						{profile.isVerified && (
							<Verified
								className="w-6 h-6 text-blue-400 ml-2"
								fill="currentColor"
							/>
						)}
					</div>
				</div>
			</div>
			<div className="bg-gray-900/80 p-4 rounded-2xl">
				<h3 className="font-bold text-lg mb-2">About Me</h3>
				<p className="text-gray-300">{profile.bio}</p>
			</div>
			{/* ... other sections like interests, etc. ... */}
		</div>
	</div>
);

// Sub-component for editing the profile
const EditProfile = ({ profile, onSave, onCancel }) => {
	const [editedProfile, setEditedProfile] = React.useState(profile);

	const handleChange = (e) => {
		setEditedProfile({ ...editedProfile, [e.target.name]: e.target.value });
	};

	return (
		<div>
			<div className="p-4 flex justify-between items-center bg-black/80 backdrop-blur-sm sticky top-0 z-10">
				<button onClick={onCancel}>
					<X className="w-6 h-6 text-gray-400" />
				</button>
				<h1 className="text-xl font-bold">Edit Profile</h1>
				<button onClick={() => onSave(editedProfile)}>
					<Save className="w-6 h-6 text-pink-400" />
				</button>
			</div>
			<div className="p-4 space-y-6">
				<div className="grid grid-cols-3 gap-2">
					{[...Array(6)].map((_, index) => (
						<div key={index} className="relative">
							<label className="bg-gray-800 rounded-2xl w-full aspect-[3/4] flex items-center justify-center cursor-pointer">
								<input type="file" accept="image/*" className="hidden" />
								<Plus className="w-8 h-8 text-gray-500" />
							</label>
						</div>
					))}
				</div>
				<div className="bg-gray-900/80 p-4 rounded-2xl">
					<h3 className="font-bold text-lg mb-2">About Me</h3>
					<textarea
						name="bio"
						value={editedProfile.bio}
						onChange={handleChange}
						className="w-full bg-gray-800/80 p-2 rounded-lg text-white"
						rows="4"
					></textarea>
				</div>
				{/* ... other editable sections ... */}
			</div>
		</div>
	);
};

export const ProfileView = ({
	userProfile,
	setUserProfile,
	setCurrentView,
	setActiveTab,
}) => {
	const [profileMode, setProfileMode] = React.useState("view"); // 'view' or 'edit'

	const handleSave = (updatedProfile) => {
		setUserProfile(updatedProfile);
		setProfileMode("view");
	};

	return (
		<div className="min-h-screen bg-black text-white">
			{profileMode === "view" ? (
				<ViewProfile
					profile={userProfile}
					onEdit={() => setProfileMode("edit")}
					onHomeClick={() => {
						setActiveTab("home");
						setCurrentView("home");
					}}
				/>
			) : (
				<EditProfile
					profile={userProfile}
					onSave={handleSave}
					onCancel={() => setProfileMode("view")}
				/>
			)}
		</div>
	);
};
