import { Link } from '@inertiajs/react';

import logo from '../../images/andma-web/andma-logo-nav.png';

export default function BrandMark({
    href = '/',
    active = false,
    onNavigate,
}: {
    href?: string;
    active?: boolean;
    onNavigate?: () => void;
}) {
    return (
        <Link
            href={href}
            onClick={onNavigate}
            aria-label="ANDMA home"
            aria-current={active ? 'page' : undefined}
            className={`brand-mark focus-ring andma-front-action group inline-flex items-center gap-2.5 rounded-md ${
                active ? 'brand-mark-active' : ''
            }`}
        >
            <img
                src={logo}
                width={512}
                height={512}
                alt=""
                className="brand-mark-img size-10 shrink-0 object-contain sm:size-11"
                draggable={false}
            />
            <span
                lang="en"
                className="font-display text-[0.95rem] leading-none font-semibold tracking-[-0.03em] text-[var(--brand-primary)] sm:text-base"
            >
                ANDMA
            </span>
        </Link>
    );
}
