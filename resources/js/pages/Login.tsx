import AndmaLogo from '../components/AndmaLogo';
import ThemeToggle from '../components/ThemeToggle';
import { Form, Head, Link } from '@inertiajs/react';
import { useState } from 'react';

const fieldClass =
    'h-12 w-full rounded-xl border border-andma-line bg-[var(--brand-surface)] px-3.5 text-base text-andma-ink transition-colors hover:border-andma-brand-mist focus-visible:border-andma-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-andma-brand-mid aria-invalid:border-red-600';

export default function Login() {
    const [passwordVisible, setPasswordVisible] = useState(false);

    return (
        <main className="grid min-h-dvh bg-[var(--brand-cream)] text-andma-ink lg:place-items-center lg:p-8">
            <Head title="Sign in" />
            <div className="grid w-full max-w-[1080px] grid-rows-[auto_1fr] overflow-hidden bg-[var(--brand-surface)] lg:min-h-[640px] lg:grid-cols-[0.88fr_1.12fr] lg:grid-rows-1 lg:rounded-[2rem] lg:border lg:border-andma-line/65 lg:shadow-[0_24px_70px_-45px_#17285555]">
                <aside className="relative isolate flex overflow-hidden bg-andma-brand-deep px-6 py-6 text-andma-on-brand sm:px-10 lg:flex-col lg:justify-between lg:p-12">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_100%,#465eb0_0%,#273e80_38%,transparent_74%)]"
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-36 -bottom-48 -z-10 hidden size-[38rem] rounded-full border border-white/15 shadow-[0_0_0_36px_#f3f6ff11,0_0_0_72px_#f3f6ff11,0_0_0_108px_#f3f6ff11,0_0_0_144px_#f3f6ff11] lg:block"
                    />
                    <Link
                        href="/"
                        className="inline-flex w-fit items-center gap-3 rounded-lg text-sm font-semibold tracking-wider focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                        <AndmaLogo className="size-12 shrink-0 rounded-full bg-white" />
                        <span>ANDMA</span>
                    </Link>
                    <div className="hidden max-w-xs pb-4 lg:block">
                        <p className="font-display text-[3.1rem] leading-[1.05] tracking-tight">News workspace</p>
                        <p className="mt-4 max-w-[15rem] text-sm leading-6 text-andma-on-brand/85">
                            Read announcements shared with your team.
                        </p>
                    </div>
                </aside>

                <section className="flex flex-col px-6 py-7 sm:px-10 lg:px-14 lg:py-10" aria-labelledby="login-heading">
                    <div className="flex items-center justify-end gap-2">
                        <ThemeToggle />
                        <Link
                            href="/"
                            className="inline-flex w-fit items-center gap-2 rounded-sm text-sm font-semibold text-andma-brand hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-andma-brand-mid"
                        >
                            <span aria-hidden="true" className="rtl:rotate-180">
                                ←
                            </span>{' '}
                            Back to home
                        </Link>
                    </div>

                    <div className="mx-auto my-auto w-full max-w-[380px] py-10 lg:py-6">
                        <p className="mb-2 text-sm font-semibold text-andma-brand lg:hidden">News workspace</p>
                        <h1 id="login-heading" className="text-[2.4rem] leading-tight font-bold tracking-[-0.045em]">
                            Sign in
                        </h1>
                        <p className="mt-2 text-sm leading-6 text-andma-ink-soft">
                            Use the account provided by your administrator.
                        </p>

                        <Form action="/login" method="post" className="mt-8 grid gap-5" resetOnError={['password']}>
                            {({ errors, processing }) => (
                                <>
                                    <div className="grid gap-2">
                                        <label htmlFor="login-email" className="text-sm font-semibold">
                                            Email address
                                        </label>
                                        <input
                                            id="login-email"
                                            name="email"
                                            type="email"
                                            autoComplete="username"
                                            autoCapitalize="none"
                                            spellCheck={false}
                                            className={fieldClass}
                                            aria-invalid={Boolean(errors.email)}
                                            aria-describedby={errors.email ? 'login-email-error' : undefined}
                                            required
                                        />
                                        {errors.email && (
                                            <p id="login-email-error" role="alert" className="text-sm text-red-700">
                                                {errors.email}
                                            </p>
                                        )}
                                    </div>

                                    <div className="grid gap-2">
                                        <label htmlFor="login-password" className="text-sm font-semibold">
                                            Password
                                        </label>
                                        <div className="relative">
                                            <input
                                                id="login-password"
                                                name="password"
                                                type={passwordVisible ? 'text' : 'password'}
                                                autoComplete="current-password"
                                                className={`${fieldClass} pe-20`}
                                                aria-invalid={Boolean(errors.password)}
                                                aria-describedby={errors.password ? 'login-password-error' : undefined}
                                                required
                                            />
                                            <button
                                                type="button"
                                                className="absolute inset-y-1.5 end-1.5 rounded-lg px-3 text-sm font-semibold text-andma-brand hover:bg-andma-paper focus-visible:outline-2 focus-visible:outline-andma-brand-mid"
                                                aria-label={passwordVisible ? 'Hide password' : 'Show password'}
                                                onClick={() => setPasswordVisible((visible) => !visible)}
                                            >
                                                {passwordVisible ? 'Hide' : 'Show'}
                                            </button>
                                        </div>
                                        {errors.password && (
                                            <p id="login-password-error" role="alert" className="text-sm text-red-700">
                                                {errors.password}
                                            </p>
                                        )}
                                    </div>

                                    <button
                                        className="mt-2 flex h-12 items-center justify-center rounded-xl bg-andma-brand px-4 text-sm font-bold text-white transition-colors hover:bg-andma-brand-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-andma-brand-mid disabled:opacity-65"
                                        disabled={processing}
                                    >
                                        {processing ? 'Signing in…' : 'Sign in'}
                                    </button>
                                </>
                            )}
                        </Form>
                    </div>
                </section>
            </div>
        </main>
    );
}
