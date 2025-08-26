import React from "react";
import { HomeView } from "./views/HomeView";
import { CategoryView } from "./views/CategoryView";
import { ItemDetailView } from "./views/ItemDetailView";
import { TicketSelectionView } from "./views/TicketSelectionView";
import { SwipeModeView } from "./views/SwipeModeView";
import { MatchesView } from "./views/MatchesView";
import { SceneView } from "./views/SceneView";
import { ProfileView } from "./views/ProfileView";
import { MapView } from "./views/MapView";
import { StoryView } from "./views/StoryView";
import { BottomNavBar } from "./BottomNavBar";

import {
	userProfileData,
	categories,
	categoryData,
	storiesData,
	profilesWithTickets,
	profilesLookingForSomeone,
} from "../data";

const SwyingApp = () => {
	// State Management
	const [currentView, setCurrentView] = React.useState("home");
	const [activeTab, setActiveTab] = React.useState("home");
	const [selectedCategory, setSelectedCategory] = React.useState(null);
	const [selectedItem, setSelectedItem] = React.useState(null);
	const [ticketStatus, setTicketStatus] = React.useState(null);
	const [currentProfileIndex, setCurrentProfileIndex] = React.useState(0);
	const [matches, setMatches] = React.useState([]);
	const [swipeDirection, setSwipeDirection] = React.useState(null);
	const [userLocation, setUserLocation] = React.useState(null);
	const [currentUserCoords, setCurrentUserCoords] = React.useState(null);
	const [isLocating, setIsLocating] = React.useState(true);
	const [activeStory, setActiveStory] = React.useState(null);
	const [userProfile, setUserProfile] = React.useState(userProfileData);

	// Location Effect
	React.useEffect(() => {
		if (navigator.geolocation) {
			navigator.geolocation.getCurrentPosition(
				(position) => {
					const { latitude, longitude } = position.coords;
					setCurrentUserCoords({ lat: latitude, lng: longitude });
					if (
						latitude > 12.8 &&
						latitude < 13.1 &&
						longitude > 77.5 &&
						longitude < 77.8
					) {
						setUserLocation({ city: "Bengaluru" });
					} else {
						setUserLocation({ city: "Mumbai" });
					}
					setIsLocating(false);
				},
				() => {
					setUserLocation({ city: "Bengaluru" });
					setCurrentUserCoords({ lat: 12.9716, lng: 77.5946 });
					setIsLocating(false);
				}
			);
		} else {
			setUserLocation({ city: "Bengaluru" });
			setCurrentUserCoords({ lat: 12.9716, lng: 77.5946 });
			setIsLocating(false);
		}
	}, []);

	// Helper Functions
	const getProfilesForTicketStatus = (status) => {
		return status === "have-tickets"
			? profilesWithTickets
			: profilesLookingForSomeone;
	};

	// Event Handlers
	const handleSwipe = (direction) => {
		setSwipeDirection(direction);
		setTimeout(() => {
			const currentProfiles = getProfilesForTicketStatus(ticketStatus);
			const currentProfile = currentProfiles[currentProfileIndex];
			if (direction === "right" && Math.random() > 0.3) {
				setMatches((prev) => [
					...prev,
					{ ...currentProfile, matchedAt: Date.now() },
				]);
			}
			if (currentProfileIndex < currentProfiles.length - 1) {
				setCurrentProfileIndex((prev) => prev + 1);
			} else {
				setCurrentView("matches");
			}
			setSwipeDirection(null);
		}, 400);
	};

	const handleTabClick = (tab) => {
		setActiveTab(tab);
		setCurrentView(tab);
	};

	// Render Logic
	const renderContent = () => {
		if (activeTab === "home") {
			switch (currentView) {
				case "home":
					return (
						<HomeView
							userLocation={userLocation}
							isLocating={isLocating}
							categories={categories}
							categoryData={categoryData}
							setSelectedCategory={setSelectedCategory}
							setSelectedItem={setSelectedItem}
							setCurrentView={setCurrentView}
							setActiveTab={setActiveTab}
						/>
					);
				case "category":
					return (
						<CategoryView
							selectedCategory={selectedCategory}
							userLocation={userLocation}
							isLocating={isLocating}
							categoryData={categoryData}
							setSelectedItem={setSelectedItem}
							setCurrentView={setCurrentView}
						/>
					);
				case "itemDetail":
					return (
						<ItemDetailView
							selectedItem={selectedItem}
							selectedCategory={selectedCategory}
							setCurrentView={setCurrentView}
						/>
					);
				case "ticketSelection":
					return (
						<TicketSelectionView
							setCurrentView={setCurrentView}
							setTicketStatus={setTicketStatus}
							setCurrentProfileIndex={setCurrentProfileIndex}
						/>
					);
				case "swipeMode":
					return (
						<SwipeModeView
							ticketStatus={ticketStatus}
							currentProfileIndex={currentProfileIndex}
							swipeDirection={swipeDirection}
							handleSwipe={handleSwipe}
							getProfilesForTicketStatus={getProfilesForTicketStatus}
							setCurrentView={setCurrentView}
						/>
					);
				case "matches":
					return (
						<MatchesView
							matches={matches}
							selectedItem={selectedItem}
							setCurrentView={setCurrentView}
							setActiveTab={setActiveTab}
						/>
					);
				default:
					return (
						<HomeView
							userLocation={userLocation}
							isLocating={isLocating}
							categories={categories}
							categoryData={categoryData}
							setSelectedCategory={setSelectedCategory}
							setSelectedItem={setSelectedItem}
							setCurrentView={setCurrentView}
							setActiveTab={setActiveTab}
						/>
					);
			}
		}
		if (activeTab === "map")
			return (
				<MapView
					userLocation={userLocation}
					currentUserCoords={currentUserCoords}
					categoryData={categoryData}
				/>
			);
		if (activeTab === "scene")
			return (
				<SceneView storiesData={storiesData} setActiveStory={setActiveStory} />
			);
		if (activeTab === "profile")
			return (
				<ProfileView
					userProfile={userProfile}
					setUserProfile={setUserProfile}
					setCurrentView={setCurrentView}
					setActiveTab={setActiveTab}
				/>
			);
		return (
			<HomeView
				userLocation={userLocation}
				isLocating={isLocating}
				categories={categories}
				categoryData={categoryData}
				setSelectedCategory={setSelectedCategory}
				setSelectedItem={setSelectedItem}
				setCurrentView={setCurrentView}
				setActiveTab={setActiveTab}
			/>
		);
	};

	return (
		<div style={{ fontFamily: "'Poppins', sans-serif" }}>
			<div className="pb-20">{renderContent()}</div>
			{activeStory && (
				<StoryView story={activeStory} onClose={() => setActiveStory(null)} />
			)}
			{currentView !== "swipeMode" && (
				<BottomNavBar activeTab={activeTab} onTabClick={handleTabClick} />
			)}
		</div>
	);
};

export default SwyingApp;
