/// <reference types="react-scripts" />

interface LeafletMap {
  setView(coordinates: [number, number], zoom: number): LeafletMap;
}

interface LeafletLayer {
  addTo(map: LeafletMap): LeafletLayer;
}

interface LeafletMarker {
  addTo(map: LeafletMap): LeafletMarker;
  bindPopup(content: string): LeafletMarker;
  openPopup(): LeafletMarker;
}

declare const L: {
  map(id: string): LeafletMap;
  tileLayer(url: string): LeafletLayer;
  marker(coordinates: [number, number]): LeafletMarker;
};
