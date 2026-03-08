// ============================================================
// MapView.js — Reusable Leaflet map wrapper
// ============================================================
import { nagariStyle, nagariHighlightStyle, createNagariPopup, darkTileUrl, darkTileAttribution } from '../utils/mapHelpers.js';

let mapInstances = {};

export function createMap(containerId, options = {}) {
    const {
        center = [-0.95, 100.35],
        zoom = 10,
        geojsonData = null,
        onFeatureClick = null,
        showPopups = true,
        height = null,
        mini = false,
    } = options;

    // Destroy existing instance
    if (mapInstances[containerId]) {
        mapInstances[containerId].remove();
        delete mapInstances[containerId];
    }

    const container = document.getElementById(containerId);
    if (!container) return { map: null };
    if (height) container.style.height = height;

    const map = L.map(containerId, {
        center,
        zoom,
        zoomControl: !mini,
        attributionControl: !mini,
    });

    L.tileLayer(darkTileUrl, {
        attribution: darkTileAttribution,
        maxZoom: 18,
    }).addTo(map);

    let geojsonLayer = null;
    if (geojsonData) {
        geojsonLayer = L.geoJSON(geojsonData, {
            style: nagariStyle,
            onEachFeature: (feature, layer) => {
                if (showPopups) {
                    layer.bindPopup(createNagariPopup(feature.properties), {
                        maxWidth: 280,
                        className: 'sigab-popup',
                    });
                }

                layer.on({
                    mouseover: (e) => {
                        e.target.setStyle(nagariHighlightStyle(feature));
                        e.target.bringToFront();
                    },
                    mouseout: (e) => {
                        geojsonLayer.resetStyle(e.target);
                    },
                    click: (e) => {
                        if (onFeatureClick) {
                            onFeatureClick(feature, e);
                        }
                    }
                });
            }
        }).addTo(map);

        // Fit bounds
        if (!mini) {
            map.fitBounds(geojsonLayer.getBounds().pad(0.2));
        }
    }

    mapInstances[containerId] = map;

    // Fix rendering after layout
    setTimeout(() => map.invalidateSize(), 200);

    return { map, geojsonLayer };
}

export function addMarker(map, lat, lng, options = {}) {
    const { color = '#00d4aa', label = '', popup = '' } = options;

    const icon = L.divIcon({
        html: `<div style="
      width: 12px; height: 12px;
      background: ${color};
      border-radius: 50%;
      border: 2px solid white;
      box-shadow: 0 0 8px ${color}80;
    "></div>`,
        className: 'custom-marker',
        iconSize: [12, 12],
        iconAnchor: [6, 6],
    });

    const marker = L.marker([lat, lng], { icon }).addTo(map);
    if (popup) marker.bindPopup(popup);
    return marker;
}

export function destroyMap(containerId) {
    if (mapInstances[containerId]) {
        mapInstances[containerId].remove();
        delete mapInstances[containerId];
    }
}
