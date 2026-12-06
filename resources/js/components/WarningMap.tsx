import { useEffect, useId, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

import {
    warningSeverityLabels,
    warningSeverityTone,
    warningTypeLabels,
    type WarningRecord,
    type WarningSeverity,
    type WarningType,
} from './warning';

const AFGHANISTAN_CENTER: L.LatLngExpression = [33.9, 67.7];
const AFGHANISTAN_BOUNDS = L.latLngBounds(
    [29.2, 60.3],
    [38.6, 75.1],
);

const typeGlyphs: Record<WarningType, string> = {
    flood: 'M2 7c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 13c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 19c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2',
    earthquake: 'M2 12h3l2-7 3 14 3-10 2 5h7',
    storm: 'M7 15H6a4 4 0 1 1 1-7.9 5.5 5.5 0 0 1 10.5 1.4A3.5 3.5 0 1 1 18 15h-2M13 12l-4 5h4l-2 5',
    landslide: 'M2 20 9 5l5 8M2 20h12M16 9l2-2 2 2-2 2ZM17 16l2-2 3 2-2 3Z',
    drought: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
    mine: 'M12 22c5-3 8-7 8-12V5l-8-3-8 3v5c0 5 3 9 8 12Zm-3-10 2 2 4-4',
    other: 'M12 9v4m0 4h.01M10.3 4.9 2.8 18a1.5 1.5 0 0 0 1.3 2.2h15.8a1.5 1.5 0 0 0 1.3-2.2L13.7 4.9a2 2 0 0 0-3.4 0Z',
};

type Props = {
    warnings?: WarningRecord[];
    selectedId?: number | null;
    onSelect?: (id: number) => void;
    pickable?: boolean;
    latitude?: number | null;
    longitude?: number | null;
    onPick?: (lat: number, lng: number) => void;
    className?: string;
    heightClassName?: string;
    ariaLabel: string;
    showLegend?: boolean;
    fitOnChange?: boolean;
};

function escapeHtml(value: string) {
    return value
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}

function cleanTitle(title: string) {
    return title.replace(/^\[Demo\]\s*/i, '');
}

function isUrgent(severity: WarningSeverity) {
    return severity === 'emergency' || severity === 'warning';
}

function markerHtml(item: WarningRecord, active: boolean, index: number, animateIn: boolean) {
    const color = warningSeverityTone[item.severity];
    const glyph = typeGlyphs[item.warning_type];
    const urgent = isUrgent(item.severity);
    const classes = [
        'warning-map-pin',
        `severity-${item.severity}`,
        `type-${item.warning_type}`,
        active ? 'is-active' : '',
        urgent ? 'is-urgent' : '',
        animateIn ? 'is-enter' : 'is-settled',
    ]
        .filter(Boolean)
        .join(' ');

    return `
        <span class="${classes}" style="--pin-color:${color};--pin-delay:${0.04 + index * 0.05}s">
            <span class="warning-map-pin-pulse" aria-hidden="true"></span>
            <span class="warning-map-pin-ring" aria-hidden="true"></span>
            <span class="warning-map-pin-body" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
                    <path d="${glyph}"></path>
                </svg>
            </span>
        </span>
    `;
}

function makeMarkerIcon(item: WarningRecord, active: boolean, index: number, animateIn = false) {
    const size = active ? 52 : isUrgent(item.severity) ? 44 : 38;
    return L.divIcon({
        className: 'warning-map-marker',
        html: markerHtml(item, active, index, animateIn),
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
        tooltipAnchor: [0, -size / 2 + 4],
    });
}

export default function WarningMap({
    warnings = [],
    selectedId = null,
    onSelect,
    pickable = false,
    latitude = null,
    longitude = null,
    onPick,
    className = '',
    heightClassName = 'h-[22rem] sm:h-[28rem]',
    ariaLabel,
    showLegend = false,
    fitOnChange = true,
}: Props) {
    const mapRef = useRef<HTMLDivElement>(null);
    const mapInstance = useRef<L.Map | null>(null);
    const markersLayer = useRef<L.LayerGroup | null>(null);
    const markersById = useRef(new Map<number, L.Marker>());
    const pickMarker = useRef<L.CircleMarker | null>(null);
    const onSelectRef = useRef(onSelect);
    const onPickRef = useRef(onPick);
    const fittedKey = useRef('');
    const legendId = useId();
    onSelectRef.current = onSelect;
    onPickRef.current = onPick;

    useEffect(() => {
        if (!mapRef.current || mapInstance.current) return;

        const map = L.map(mapRef.current, {
            center: AFGHANISTAN_CENTER,
            zoom: 6,
            minZoom: 5,
            maxZoom: 12,
            maxBounds: AFGHANISTAN_BOUNDS.pad(0.18),
            maxBoundsViscosity: 0.85,
            scrollWheelZoom: false,
            zoomControl: false,
            attributionControl: true,
        });

        L.control.zoom({ position: 'bottomright' }).addTo(map);

        L.tileLayer('https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png', {
            attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
            subdomains: 'abcd',
            maxZoom: 12,
        }).addTo(map);

        L.tileLayer('https://{s}.basemaps.cartocdn.com/light_only_labels/{z}/{x}/{y}{r}.png', {
            subdomains: 'abcd',
            maxZoom: 12,
            pane: 'overlayPane',
            opacity: 0.9,
        }).addTo(map);

        markersLayer.current = L.layerGroup().addTo(map);
        mapInstance.current = map;

        const resize = () => map.invalidateSize();
        requestAnimationFrame(resize);
        window.addEventListener('resize', resize);

        return () => {
            window.removeEventListener('resize', resize);
            map.remove();
            mapInstance.current = null;
            markersLayer.current = null;
            markersById.current.clear();
            pickMarker.current = null;
        };
    }, []);

    useEffect(() => {
        const map = mapInstance.current;
        if (!map || !pickable) return;

        const onClick = (event: L.LeafletMouseEvent) => {
            onPickRef.current?.(event.latlng.lat, event.latlng.lng);
        };

        map.on('click', onClick);
        map.getContainer().style.cursor = 'crosshair';

        return () => {
            map.off('click', onClick);
            map.getContainer().style.cursor = '';
        };
    }, [pickable]);

    useEffect(() => {
        const map = mapInstance.current;
        const layer = markersLayer.current;
        if (!map || !layer || pickable) return;

        const nextIds = new Set(warnings.map((item) => item.id));

        for (const [id, marker] of markersById.current) {
            if (!nextIds.has(id)) {
                layer.removeLayer(marker);
                markersById.current.delete(id);
            }
        }

        warnings.forEach((item, index) => {
            const active = selectedId === item.id;
            const existing = markersById.current.get(item.id);

            if (existing) {
                existing.setLatLng([item.latitude, item.longitude]);
                existing.setIcon(makeMarkerIcon(item, active, index, false));
                existing.setZIndexOffset(active ? 800 : isUrgent(item.severity) ? 200 : 0);
                existing.setTooltipContent(
                    `<span class="warning-map-tooltip-title">${escapeHtml(cleanTitle(item.title))}</span><span class="warning-map-tooltip-meta">${escapeHtml(warningTypeLabels[item.warning_type])} · ${escapeHtml(item.location)}</span>`,
                );
                return;
            }

            const marker = L.marker([item.latitude, item.longitude], {
                icon: makeMarkerIcon(item, active, index, true),
                zIndexOffset: active ? 800 : isUrgent(item.severity) ? 200 : 0,
                riseOnHover: true,
            });

            marker.bindTooltip(
                `<span class="warning-map-tooltip-title">${escapeHtml(cleanTitle(item.title))}</span><span class="warning-map-tooltip-meta">${escapeHtml(warningTypeLabels[item.warning_type])} · ${escapeHtml(item.location)}</span>`,
                {
                    direction: 'top',
                    offset: [0, -14],
                    opacity: 1,
                    className: 'warning-map-tooltip',
                },
            );

            marker.on('click', () => onSelectRef.current?.(item.id));
            marker.addTo(layer);
            markersById.current.set(item.id, marker);
        });

        requestAnimationFrame(() => map.invalidateSize());
    }, [pickable, warnings, selectedId]);

    useEffect(() => {
        const map = mapInstance.current;
        if (!map || pickable || !fitOnChange) return;

        const key = warnings.map((item) => item.id).join(',');
        if (key === fittedKey.current) return;
        fittedKey.current = key;

        if (warnings.length === 1) {
            map.setView([warnings[0].latitude, warnings[0].longitude], 8, { animate: true });
        } else if (warnings.length > 1) {
            const bounds = L.latLngBounds(
                warnings.map((item) => [item.latitude, item.longitude] as [number, number]),
            );
            map.fitBounds(bounds.pad(0.28), { animate: true, maxZoom: 8 });
        } else {
            map.setView(AFGHANISTAN_CENTER, 6, { animate: true });
        }
    }, [pickable, warnings, fitOnChange]);

    useEffect(() => {
        const map = mapInstance.current;
        if (!map || pickable || selectedId == null) return;

        const selected = warnings.find((item) => item.id === selectedId);
        if (!selected) return;

        map.flyTo([selected.latitude, selected.longitude], Math.max(map.getZoom(), 7), {
            animate: true,
            duration: 0.55,
        });
    }, [pickable, selectedId, warnings]);

    useEffect(() => {
        const map = mapInstance.current;
        if (!map || !pickable) return;

        if (latitude == null || longitude == null) {
            pickMarker.current?.remove();
            pickMarker.current = null;
            map.setView(AFGHANISTAN_CENTER, 6, { animate: false });
            return;
        }

        if (!pickMarker.current) {
            pickMarker.current = L.circleMarker([latitude, longitude], {
                radius: 10,
                color: '#ffffff',
                weight: 3,
                fillColor: '#e84848',
                fillOpacity: 1,
            }).addTo(map);
        } else {
            pickMarker.current.setLatLng([latitude, longitude]);
        }

        map.setView([latitude, longitude], Math.max(map.getZoom(), 8), { animate: false });
        requestAnimationFrame(() => map.invalidateSize());
    }, [pickable, latitude, longitude]);

    const severities = Object.entries(warningSeverityTone) as Array<[WarningSeverity, string]>;

    return (
        <div className={`warning-map-shell relative overflow-hidden ${className}`}>
            <div
                ref={mapRef}
                className={`warning-map-canvas w-full ${heightClassName}`}
                role="img"
                aria-label={ariaLabel}
                aria-describedby={showLegend ? legendId : undefined}
            />
            {showLegend ? (
                <div id={legendId} className="warning-map-legend">
                    <p className="warning-map-legend-label">Severity</p>
                    <ul className="warning-map-legend-list">
                        {severities.map(([key, color]) => (
                            <li key={key}>
                                <span style={{ backgroundColor: color }} aria-hidden />
                                {warningSeverityLabels[key]}
                            </li>
                        ))}
                    </ul>
                </div>
            ) : null}
        </div>
    );
}
