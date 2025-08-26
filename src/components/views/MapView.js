import React from "react";

export const MapView = ({ userLocation, currentUserCoords, categoryData }) => {
	const mapRef = React.useRef(null);
	const [map, setMap] = React.useState(null);

	// Google Maps API key
	const GOOGLE_MAPS_API_KEY = "AIzaSyAj2voUdjvXtSZo7lmw3wxe_jkggXdV7Xw";

	React.useEffect(() => {
		// Dark mode styles for Google Maps
		const mapStyles = [
			{ elementType: "geometry", stylers: [{ color: "#242136" }] },
			{ elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
			{ elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
			{
				featureType: "administrative.locality",
				elementType: "labels.text.fill",
				stylers: [{ color: "#d59563" }],
			},
			{
				featureType: "poi",
				elementType: "labels.text.fill",
				stylers: [{ color: "#d59563" }],
			},
			{
				featureType: "poi.park",
				elementType: "geometry",
				stylers: [{ color: "#263c3f" }],
			},
			{
				featureType: "poi.park",
				elementType: "labels.text.fill",
				stylers: [{ color: "#6b9a76" }],
			},
			{
				featureType: "road",
				elementType: "geometry",
				stylers: [{ color: "#38414e" }],
			},
			{
				featureType: "road",
				elementType: "geometry.stroke",
				stylers: [{ color: "#212a37" }],
			},
			{
				featureType: "road",
				elementType: "labels.text.fill",
				stylers: [{ color: "#9ca5b3" }],
			},
			{
				featureType: "road.highway",
				elementType: "geometry",
				stylers: [{ color: "#746855" }],
			},
			{
				featureType: "road.highway",
				elementType: "geometry.stroke",
				stylers: [{ color: "#1f2835" }],
			},
			{
				featureType: "road.highway",
				elementType: "labels.text.fill",
				stylers: [{ color: "#f3d19c" }],
			},
			{
				featureType: "transit",
				elementType: "geometry",
				stylers: [{ color: "#2f3948" }],
			},
			{
				featureType: "transit.station",
				elementType: "labels.text.fill",
				stylers: [{ color: "#d59563" }],
			},
			{
				featureType: "water",
				elementType: "geometry",
				stylers: [{ color: "#17263c" }],
			},
			{
				featureType: "water",
				elementType: "labels.text.fill",
				stylers: [{ color: "#515c6d" }],
			},
			{
				featureType: "water",
				elementType: "labels.text.stroke",
				stylers: [{ color: "#17263c" }],
			},
		];

		// Function to initialize the map
		const initMap = () => {
			if (mapRef.current && userLocation) {
				const mapCenter = currentUserCoords || { lat: 12.9716, lng: 77.5946 }; // Default to Bengaluru
				const newMap = new window.google.maps.Map(mapRef.current, {
					center: mapCenter,
					zoom: 14,
					styles: mapStyles,
					disableDefaultUI: true,
				});
				setMap(newMap);
			}
		};

		// Load the Google Maps script
		if (!window.google && GOOGLE_MAPS_API_KEY !== "YOUR_API_KEY_HERE") {
			const script = document.createElement("script");
			script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}`;
			script.async = true;
			document.head.appendChild(script);
			script.onload = initMap;
		} else if (window.google) {
			initMap();
		}
	}, [userLocation, currentUserCoords, GOOGLE_MAPS_API_KEY]);

	// Effect to add markers to the map once it's initialized
	React.useEffect(() => {
		if (map) {
			// Add a marker for the user's current location
			if (currentUserCoords) {
				new window.google.maps.Marker({
					position: currentUserCoords,
					map: map,
					title: "Your Location",
					icon: {
						path: window.google.maps.SymbolPath.CIRCLE,
						scale: 8,
						fillColor: "#4285F4",
						fillOpacity: 1,
						strokeWeight: 2,
						strokeColor: "white",
					},
				});
			}

			// Add markers for various points of interest
			const itemsOnMap = userLocation
				? [
						...(categoryData.restaurants || []),
						...(categoryData.bars || []),
						...(categoryData.malls || []),
						...(categoryData.cafes || []),
				  ].filter((item) => item.city === userLocation.city)
				: [];

			itemsOnMap.forEach((item) => {
				new window.google.maps.Marker({
					position: item.coords,
					map: map,
					title: item.title,
				});
			});

			// Mock "nearby users" as small dot markers around the user
			if (currentUserCoords) {
				const randomNearby = Array.from({ length: 20 }).map((_, idx) => ({
					lat: currentUserCoords.lat + (Math.random() - 0.5) * 0.02,
					lng: currentUserCoords.lng + (Math.random() - 0.5) * 0.02,
				}));
				randomNearby.forEach((pos) => {
					new window.google.maps.Marker({
						position: pos,
						map,
						icon: {
							path: window.google.maps.SymbolPath.CIRCLE,
							scale: 5,
							fillColor: "#f472b6",
							fillOpacity: 0.9,
							strokeWeight: 0,
						},
						title: "Active user",
					});
				});
			}
		}
	}, [map, currentUserCoords, userLocation, categoryData]);

	return (
		<div className="min-h-screen bg-gray-900 text-white">
			<div className="bg-gray-900/95 backdrop-blur-sm shadow-2xl p-4 border-b border-gray-800/50">
				<h1 className="text-2xl font-bold">WYA!</h1>
				<p className="text-gray-400">Discover what's happening around you</p>
			</div>
			<div ref={mapRef} className="h-[calc(100vh-150px)] w-full" />
		</div>
	);
};
