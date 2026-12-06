import PortalIcon from '../PortalIcon';
import { navGroups, sectionMeta, sections, type SectionId } from './nav';

export default function DashboardNavigation({
    section,
    navigate,
    variant = 'panel',
    collapsed = false,
}: {
    section: SectionId;
    navigate: (next: SectionId) => void;
    variant?: 'panel' | 'rail';
    collapsed?: boolean;
}) {
    if (variant === 'rail' && collapsed) {
        return (
            <nav aria-label="Dashboard sections" className="flex flex-col items-center gap-0.5">
                {sections.map((item) => {
                    const active = section === item.id;
                    return (
                        <button
                            key={item.id}
                            type="button"
                            title={item.label}
                            aria-label={item.label}
                            aria-current={active ? 'page' : undefined}
                            onClick={() => navigate(item.id)}
                            className={`group relative grid size-10 place-items-center rounded-xl transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-andma-brand ${
                                active
                                    ? 'bg-white text-andma-ink shadow-[0_1px_2px_rgba(15,40,80,0.06)]'
                                    : 'text-andma-ink-soft hover:bg-white/80 hover:text-andma-ink'
                            }`}
                        >
                            <PortalIcon name={item.icon} className="size-4" />
                            <span className="pointer-events-none absolute start-full top-1/2 z-40 ms-2 -translate-y-1/2 whitespace-nowrap rounded-md bg-andma-ink px-2 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-visible:opacity-100">
                                {item.label}
                            </span>
                        </button>
                    );
                })}
            </nav>
        );
    }

    return (
        <nav aria-label="Dashboard sections" className="grid gap-3">
            {navGroups.map((group) => (
                <div key={group.label} className="grid gap-0.5">
                    <p className="px-2.5 pb-1 text-[10px] font-semibold tracking-[0.12em] text-andma-ink-soft/80 uppercase">
                        {group.label}
                    </p>
                    {group.ids.map((id) => {
                        const item = sectionMeta[id];
                        const active = section === id;
                        return (
                            <button
                                key={id}
                                type="button"
                                aria-current={active ? 'page' : undefined}
                                onClick={() => navigate(id)}
                                className={`flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-start text-[13px] font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-andma-brand ${
                                    active
                                        ? 'bg-white text-andma-ink shadow-[0_1px_2px_rgba(15,40,80,0.06)]'
                                        : 'text-andma-ink-soft hover:bg-white/70 hover:text-andma-ink'
                                }`}
                            >
                                <PortalIcon name={item.icon} className="size-3.5 shrink-0 opacity-80" />
                                <span className="truncate">{item.label}</span>
                            </button>
                        );
                    })}
                </div>
            ))}
        </nav>
    );
}
