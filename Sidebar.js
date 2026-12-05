function Sidebar() {
    const [, setTick] = React.useState(0);
    React.useEffect(() => {
        const handler = () => setTick(t => t + 1);
        window.addEventListener('appStateChanged', handler);
        return () => window.removeEventListener('appStateChanged', handler);
    }, []);

    return (
        <div className="hidden md:flex flex-col w-[280px] h-full bg-[var(--bg-surface)] border-r border-[var(--border-color)] shadow-sm z-10 p-4 transition-colors duration-300">
            <div className="flex items-center gap-3 mb-8 px-2">
                <div className="w-10 h-10 rounded-xl bg-[var(--color-indigo)] flex items-center justify-center text-white">
                    <div className="icon-book-open text-2xl"></div>
                </div>
                <h1 className="text-3xl font-bold text-[var(--color-indigo)] tracking-tight">{window.t('app_title')}</h1>
            </div>

            <nav className="flex-1 space-y-2">
                <a href="index.html" className="flex items-center gap-4 px-4 py-3 bg-gradient-to-b from-indigo-500 to-[var(--color-indigo)] text-white rounded-xl font-bold border-b-4 border-indigo-900 shadow-md hover:brightness-110 active:border-b-0 active:translate-y-1 transform transition-all">
                    <div className="icon-house text-xl"></div>
                    <span>{window.t('play_now')}</span>
                </a>
                <a href="leaderboard.html" className="flex items-center gap-4 px-4 py-3 text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--color-indigo)] hover:scale-[1.02] active:scale-95 rounded-xl font-semibold transition-all cursor-pointer">
                    <div className="icon-trophy text-xl"></div>
                    <span>{window.t('top_players')}</span>
                </a>
                <a href="family.html" className="flex items-center gap-4 px-4 py-3 text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--color-indigo)] hover:scale-[1.02] active:scale-95 rounded-xl font-semibold transition-all cursor-pointer">
                    <div className="icon-users text-xl"></div>
                    <span>{window.t('family_room')}</span>
                </a>
                <a href="profile.html" className="flex items-center gap-4 px-4 py-3 text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--color-indigo)] hover:scale-[1.02] active:scale-95 rounded-xl font-semibold transition-all cursor-pointer">
                    <div className="icon-user text-xl"></div>
                    <span>{window.t('profile')}</span>
                </a>
            </nav>

            <div className="mt-auto pt-6 border-t border-[var(--border-color)] space-y-2">
                <a href="auth.html" className="flex items-center gap-4 px-4 py-3 text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--color-indigo)] hover:scale-[1.02] active:scale-95 rounded-xl font-semibold transition-all cursor-pointer">
                    <div className="icon-log-in text-xl"></div>
                    <span>{window.t('login_register')}</span>
                </a>
                <a href="#" className="flex items-center gap-4 px-4 py-3 text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--color-indigo)] hover:scale-[1.02] active:scale-95 rounded-xl font-semibold transition-all cursor-pointer">
                    <div className="icon-settings text-xl"></div>
                    <span>{window.t('settings')}</span>
                </a>
            </div>
        </div>
    );
}