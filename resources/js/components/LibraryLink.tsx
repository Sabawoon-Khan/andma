import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';

import paths from './andma-page-links.json';

export default function LibraryLink({
    href,
    children,
    ...props
}: {
    href: string;
    children: ReactNode;
    className?: string;
    'aria-label'?: string;
}) {
    const local = (paths as Record<string, string>)[href];
    return local ? (
        <Link href={local} {...props}>
            {children}
        </Link>
    ) : (
        <a href={href} {...props}>
            {children}
        </a>
    );
}
