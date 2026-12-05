function Header() {
    const [userData, setUserData] = React.useState(window.USER_DATA);
    const [isDark, setIsDark] = React.useState(document.documentElement.classList.contains('dark'));
    const [, setTick] = React.useState(0);

    React.useEffect(() => {
        const handleUpdate = () => {
            setUserData({ ...window.USER_DATA });
            setIsDark(document.documentElement.classList.contains('dark'));
            setTick(t => t + 1);
        };
        window.addEventListener('userDataUpdated', handleUpdate);
        window.addEventListener('appStateChanged', handleUpdate);
        return () => {
            window.removeEventListener('userDataUpdated', handleUpdate);
            window.removeEventListener('appStateChanged', handleUpdate);
        };
    }, []);

    return (
        <div className="h-[70px] w-full bg-[var(--bg-surface)] border-b border-[var(--border-color)] px-4 flex items-center justify-between shadow-sm sticky top-0 z-20 transition-colors duration-300">
            {/* Mobile Logo */}
            <div className="md:hidden flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[var(--color-indigo)] flex items-center justify-center text-white">
                    <div className="icon-book-open text-xl"></div>
                </div>
                <h1 className="text-2xl font-bold text-[var(--color-indigo)]">{window.t('app_title')}</h1>
            </div>
            
            <div className="hidden md:block text-[var(--text-secondary)] font-semibold">
                {window.t('welcome')}, <span className="text-[var(--color-indigo)]">{userData.name}</span>!
            </div>

            <div className="flex items-center gap-3 md:gap-5">
                {/* Toggles */}
                <div className="flex items-center gap-2 border-r border-[var(--border-color)] pr-3">
                    <button onClick={window.toggleTheme} className="p-1 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] transition-colors">
                        <div className={`icon-${isDark ? 'sun' : 'moon'} text-xl`}></div>
                    </button>
                    <button onClick={window.toggleLang} className="p-1 px-2 rounded-lg font-bold text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] transition-colors text-sm">
                        {window.LANG === 'pa' ? 'EN' : 'PA'}
                    </button>
                </div>

                {/* Lives */}
                <div className="flex items-center gap-1 font-bold text-red-500">
                    <div className="icon-heart fill-red-500 text-xl"></div>
                    <span>{userData.lives}</span>
                </div>

                {/* Streak */}
                <div className="flex items-center gap-1 font-bold text-orange-500">
                    <div className="icon-flame text-xl"></div>
                    <span>{userData.streak}</span>
                </div>
                
                {/* Coins */}
                <div className="flex items-center gap-1 font-bold text-[var(--color-gold-dark)]">
                    <div className="icon-circle-dollar-sign text-xl"></div>
                    <span>{userData.coins}</span>
                </div>

                {/* Avatar */}
                <div className="w-10 h-10 rounded-full bg-[var(--color-indigo)] text-white flex items-center justify-center font-bold shadow-md cursor-pointer border-2 border-[var(--color-gold)] hover:scale-110 active:scale-95 transition-transform">
                    {userData.name[0] || "ਗ"}
                </div>
            </div>
        </div>
    );
}