import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

import type { LocaleCode } from '../types/page';

export type ProvinceContact = {
    id: string;
    province: { en: string; dr: string; ps: string };
    phone: string;
    lat: number;
    lng: number;
};

type Props = {
    contacts: readonly ProvinceContact[];
    selectedId: string | null;
    onSelect: (id: string) => void;
    locale: LocaleCode;
    hint: string;
};

const AFGHANISTAN_CENTER: L.LatLngExpression = [33.9, 67.7];
const AFGHANISTAN_BOUNDS = L.latLngBounds(
    [29.2, 60.3],
    [38.6, 75.1],
);

export default function ProvinceContactsMap({
    contacts,
    selectedId,
    onSelect,
    locale,
    hint,
}: Props) {
    const mapRef = useRef<HTMLDivElement>(null);
    const mapInstance = useRef<L.Map | null>(null);
    const markersRef = useRef<Map<string, L.CircleMarker>>(new Map());
    const onSelectRef = useRef(onSelect);
    onSelectRef.current = onSelect;

    useEffect(() => {
        if (!mapRef.current || mapInstance.current) return;

        const map = L.map(mapRef.current, {
            center: AFGHANISTAN_CENTER,
            zoom: 6,
            minZoom: 5,
            maxZoom: 12,
            maxBounds: AFGHANISTAN_BOUNDS.pad(0.15),
            maxBoundsViscosity: 0.8,
            scrollWheelZoom: false,
            attributionControl: true,
        });

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        }).addTo(map);

        mapInstance.current = map;

        const resize = () => map.invalidateSize();
        requestAnimationFrame(resize);
        window.addEventListener('resize', resize);

        return () => {
            window.removeEventListener('resize', resize);
            map.remove();
            mapInstance.current = null;
            markersRef.current.clear();
        };
    }, []);

    useEffect(() => {
        const map = mapInstance.current;
        if (!map) return;

        markersRef.current.forEach((marker) => marker.remove());
        markersRef.current.clear();

        contacts.forEach((item) => {
            const marker = L.circleMarker([item.lat, item.lng], {
                radius: 7,
                color: '#ffffff',
                weight: 2,
                fillColor: '#3850a0',
                fillOpacity: 1,
            });

            marker.bindTooltip(item.province[locale], {
                direction: 'top',
                offset: [0, -6],
                opacity: 0.95,
            });

            marker.on('click', () => onSelectRef.current(item.id));
            marker.addTo(map);
            markersRef.current.set(item.id, marker);
        });
    }, [contacts, locale]);

    useEffect(() => {
        markersRef.current.forEach((marker, id) => {
            const active = id === selectedId;
            marker.setStyle({
                radius: active ? 10 : 7,
                fillColor: active ? '#e84848' : '#3850a0',
                weight: active ? 3 : 2,
            });
            if (active) {
                marker.bringToFront();
            }
        });
    }, [selectedId]);

    return (
        <div className="overflow-hidden rounded-[1.75rem] border border-[var(--brand-border)] bg-white">
            <div
                ref={mapRef}
                className="h-[22rem] w-full sm:h-[28rem]"
                role="img"
                aria-label={hint}
            />
        </div>
    );
}
