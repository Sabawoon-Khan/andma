const icons = {
    pin: (
        <>
            <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z" />
            <circle cx="12" cy="10" r="2.5" />
        </>
    ),
    calendar: (
        <>
            <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
            <path d="M8 3.5v3M16 3.5v3M3.5 10h17" />
        </>
    ),
    briefcase: (
        <>
            <rect x="3" y="7.5" width="18" height="13" rx="2.5" />
            <path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3 13h18" />
        </>
    ),
    chevron: <path d="m9 6 6 6-6 6" />,
    shield: (
        <>
            <path d="M12 3 5 6.2v5.3c0 4.3 2.9 8.2 7 9.5 4.1-1.3 7-5.2 7-9.5V6.2L12 3Z" />
            <path d="m9.2 12 1.9 1.9 3.7-3.8" />
        </>
    ),
    message: (
        <>
            <path d="M5.5 5h13A2.5 2.5 0 0 1 21 7.5v7A2.5 2.5 0 0 1 18.5 17H13l-4 3v-3H5.5A2.5 2.5 0 0 1 3 14.5v-7A2.5 2.5 0 0 1 5.5 5Z" />
            <path d="M8 10.5h8M8 13.5h5" />
        </>
    ),
    users: (
        <>
            <circle cx="9" cy="8" r="3" />
            <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
            <circle cx="17" cy="9" r="2.5" />
            <path d="M15 19a4.8 4.8 0 0 1 5.5-4.6" />
        </>
    ),
    clock: (
        <>
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 8v4.5l3 1.5" />
        </>
    ),
    bookmark: <path d="M7.5 4.5h9A1.5 1.5 0 0 1 18 6v14.5l-6-3.5-6 3.5V6A1.5 1.5 0 0 1 7.5 4.5Z" />,
    search: (
        <>
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 3.8 3.8" />
        </>
    ),
} as const;

export type CareersIconName = keyof typeof icons;

export default function CareersIcon({
    name,
    className = 'size-4',
}: {
    name: CareersIconName;
    className?: string;
}) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            {icons[name]}
        </svg>
    );
}
