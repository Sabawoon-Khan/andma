import { useEffect, useState } from 'react';

import andmaField from '../../images/slides/real/andma-field.jpg';
import heratLandscape from '../../images/slides/real/herat-landscape.jpg';
import mountainsAfg from '../../images/slides/real/mountains-afg.jpg';
import villageValley from '../../images/slides/real/panjshir.jpg';
import AfghanistanHazardMap from './AfghanistanHazardMap';
import { portalPhotos, type PortalPhotoKey } from './portal-media';

type Slide =
    | { id: string; kind: 'photo'; src: string; effect: 'drift' | 'pan' | 'rise' | 'soft' | 'pulse' }
    | { id: string; kind: 'map' };

const homeSlides: Slide[] = [
    { id: 'field', kind: 'photo', src: andmaField, effect: 'drift' },
    { id: 'hazard-map', kind: 'map' },
    { id: 'mountains', kind: 'photo', src: mountainsAfg, effect: 'pan' },
    { id: 'valley', kind: 'photo', src: villageValley, effect: 'rise' },
    { id: 'herat', kind: 'photo', src: heratLandscape, effect: 'soft' },
];

const INTERVAL_MS = 7500;

export default function HeroSlideshow({
    photo = 'home',
    imageSrc,
    rotating = false,
}: {
    photo?: PortalPhotoKey;
    imageSrc?: string;
    rotating?: boolean;
}) {
    const slides: Slide[] = rotating
        ? homeSlides
        : [{ id: 'single', kind: 'photo', src: imageSrc ?? portalPhotos[photo], effect: 'drift' }];
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        if (!rotating || slides.length < 2 || paused) return;

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduceMotion) return;

        const id = window.setInterval(() => {
            setActive((current) => (current + 1) % slides.length);
        }, INTERVAL_MS);

        return () => window.clearInterval(id);
    }, [paused, rotating, slides.length]);

    return (
        <div
            className="absolute inset-0"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                    setPaused(false);
                }
            }}
        >
            {slides.map((slide, index) => {
                const isActive = index === active;

                if (slide.kind === 'map') {
                    return (
                        <div
                            key={slide.id}
                            className={`hero-slide hero-slide-map absolute inset-0 ${isActive ? 'hero-slide-active' : ''}`}
                            aria-hidden={!isActive}
                        >
                            <div className="afg-map-backdrop absolute inset-0" />
                            <AfghanistanHazardMap active={isActive} />
                        </div>
                    );
                }

                return (
                    <img
                        key={slide.id}
                        src={slide.src}
                        alt=""
                        width="1920"
                        height="1080"
                        fetchPriority={index === 0 ? 'high' : 'low'}
                        className={`hero-slide hero-effect-${slide.effect} absolute inset-0 h-full w-full object-cover object-[center_42%] ${
                            isActive ? 'hero-slide-active' : ''
                        }`}
                        draggable={false}
                        aria-hidden={!isActive}
                    />
                );
            })}

            {rotating && slides.length > 1 ? (
                <div className="absolute inset-x-0 bottom-5 z-20 flex justify-center gap-2 sm:bottom-7">
                    {slides.map((slide, index) => (
                        <button
                            key={slide.id}
                            type="button"
                            aria-label={
                                slide.kind === 'map' ? 'Show Afghanistan hazard map' : `Show image ${index + 1}`
                            }
                            aria-current={index === active ? 'true' : undefined}
                            className={`focus-ring h-1.5 rounded-full transition-all duration-300 ${
                                index === active ? 'w-8 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'
                            }`}
                            onClick={() => setActive(index)}
                        />
                    ))}
                </div>
            ) : null}
        </div>
    );
}
