import { Head, Link } from '@inertiajs/react';
import AndmaLogo from '../components/AndmaLogo';

interface Props {
    error: {
        status: number;
        message: string;
    };
}

export default function Error({ error }: Props) {
    return (
        <main className="grid min-h-dvh place-items-center bg-andma-paper px-6 py-10 text-andma-ink">
            <Head title={String(error.status)} />
            <div className="portal-card w-full max-w-md">
                <div className="mb-6 flex items-center gap-3 text-sm font-bold tracking-wider text-andma-brand">
                    <AndmaLogo className="size-11" />
                    ANDMA
                </div>
                <h1 className="text-3xl font-bold">{error.status}</h1>
                <p className="mt-2 text-sm leading-6 text-andma-ink-soft">{error.message}</p>
                <Link href="/" className="portal-button mt-6 inline-block">
                    Back to home
                </Link>
            </div>
        </main>
    );
}
