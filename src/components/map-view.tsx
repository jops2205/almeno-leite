import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

export function MapView() {
	const position: [number, number] = [41.5503, -8.14524];

	return (
		<MapContainer
			center={position}
			zoom={13}
			style={{ height: "662px", width: "50%" }}>
			<TileLayer
				attribution="&copy; OpenStreetMap contributors"
				url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
			/>
			<Marker position={position}>
				<Popup>Meu marcador no mapa</Popup>
			</Marker>
		</MapContainer>
	);
}
