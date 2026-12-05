function Profile() {
    const [, setTick] = React.useState(0);
    React.useEffect(() => {
        const handler = () => setTick(t => t + 1);
        window.addEventListener('appStateChanged', handler);
        return () => window.removeEventListener('appStateChanged', handler);
    }, []);

    const [isEditing, setIsEditing] = React.useState(false);
    const [editName, setEditName] = React.useState(window.USER_DATA.name);

    const handleSave = () => {
        if(editName.trim()) {
            window.updateUserStats({ name: editName.trim() });
            setIsEditing(false);
            window.dispatchEvent(new Event('userDataUpdated'));
        }
    };

    const handleLogout = () => {
        window.location.href = 'auth.html';
    };

    // Mock Achievements Data
    const achievements = [
        { id: 1, title: "First Step", desc: "Solved 1st riddle", icon: "icon-footprints", unlocked: true },
        { id: 2, title: "Coin Collector", desc: "Earned 500 coins", icon: "icon-coins", unlocked: window.USER_DATA.coins >= 500 },
        { id: 3, title: "Brainiac", desc: "Completed Beginner Village", icon: "icon-brain", unlocked: window.WORLDS[0].completed >= 10 },
        { id: 4, title: "Streak Master", desc: "Reach a 7-day streak", icon: "icon-flame", unlocked: window.USER_DATA.streak >= 7 }
    ];

    return (
        <div className="flex-1 overflow-y-auto h-full bg-[var(--bg-body)] relative phulkari-pattern transition-colors duration-300">
            <div className="max-w-4xl mx-auto py-10 px-4 relative z-10 space-y-8">
                
                {/* Header & Avatar Card */}
                <div className="bg-[var(--bg-surface)] rounded-3xl p-8 border border-[var(--border-color)] shadow-xl relative overflow-hidden transition-colors">
                    <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-indigo-500 to-[var(--color-indigo)] z-0"></div>
                    
                    <div className="relative z-10 flex flex-col md:flex-row items-center md:items-end gap-6 pt-12">
                        <div className="w-32 h-32 bg-[var(--bg-surface)] rounded-full p-2 shadow-2xl">
                            <div className="w-full h-full rounded-full bg-[var(--color-indigo)] border-4 border-[var(--color-gold)] text-white flex items-center justify-center text-6xl font-black">
                                {(window.USER_DATA.name || "ਗ")[0]}
                            </div>
                        </div>
                        
                        <div className="flex-1 text-center md:text-left">
                            {isEditing ? (
                                <div className="flex items-center gap-3">
                                    <input 
                                        type="text" 
                                        value={editName}
                                        onChange={(e) => setEditName(e.target.value)}
                                        className="text-3xl font-bold bg-[var(--bg-body)] text-[var(--text-primary)] border-2 border-[var(--border-color)] rounded-xl px-4 py-2 focus:outline-none focus:border-[var(--color-indigo)] w-64"
                                    />
                                    <button onClick={handleSave} className="p-3 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors shadow-md">
                                        <div className="icon-check text-xl"></div>
                                    </button>
                                    <button onClick={() => setIsEditing(false)} className="p-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors shadow-md">
                                        <div className="icon-x text-xl"></div>
                                    </button>
                                </div>
                            ) : (
                                <div>
                                    <h1 className="text-4xl font-black text-[var(--text-primary)]">{window.USER_DATA.name}</h1>
                                    <p className="text-[var(--text-secondary)] font-bold mt-1 uppercase tracking-wider">{window.USER_DATA.level} • Rank #14</p>
                                </div>
                            )}
                        </div>

                        <div className="flex gap-3 mt-6 md:mt-0">
                            {!isEditing && (
                                <button onClick={() => setIsEditing(true)} className="flex items-center gap-2 px-6 py-3 bg-[var(--bg-body)] border-2 border-[var(--border-color)] text-[var(--text-primary)] rounded-xl font-bold hover:bg-[var(--bg-surface-hover)] hover:border-[var(--color-indigo)] transition-all shadow-sm">
                                    <div className="icon-pencil"></div>
                                    {window.t('edit_profile')}
                                </button>
                            )}
                            <button onClick={handleLogout} className="flex items-center gap-2 px-6 py-3 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-xl font-bold hover:bg-red-100 transition-all shadow-sm">
                                <div className="icon-log-out"></div>
                                {window.t('logout')}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid md:grid-cols-3 gap-8">
                    
                    {/* Stats Column */}
                    <div className="md:col-span-1 space-y-6">
                        <div className="bg-[var(--bg-surface)] rounded-3xl p-6 border border-[var(--border-color)] shadow-lg">
                            <h2 className="text-xl font-bold text-[var(--color-indigo)] mb-6 flex items-center gap-2">
                                <div className="icon-chart-bar"></div> {window.t('stats')}
                            </h2>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 bg-[var(--bg-body)] rounded-2xl border border-[var(--border-color)]">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 flex items-center justify-center">
                                            <div className="icon-star"></div>
                                        </div>
                                        <span className="font-bold text-[var(--text-secondary)]">{window.t('xp')}</span>
                                    </div>
                                    <span className="text-xl font-black">{window.USER_DATA.xp}</span>
                                </div>
                                
                                <div className="flex items-center justify-between p-4 bg-[var(--bg-body)] rounded-2xl border border-[var(--border-color)]">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/40 text-orange-600 flex items-center justify-center">
                                            <div className="icon-flame"></div>
                                        </div>
                                        <span className="font-bold text-[var(--text-secondary)]">{window.t('streak')}</span>
                                    </div>
                                    <span className="text-xl font-black">{window.USER_DATA.streak}</span>
                                </div>

                                <div className="flex items-center justify-between p-4 bg-[var(--bg-body)] rounded-2xl border border-[var(--border-color)]">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-yellow-100 dark:bg-yellow-900/40 text-yellow-600 flex items-center justify-center">
                                            <div className="icon-circle-dollar-sign"></div>
                                        </div>
                                        <span className="font-bold text-[var(--text-secondary)]">{window.t('coins')}</span>
                                    </div>
                                    <span className="text-xl font-black">{window.USER_DATA.coins}</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-[var(--bg-surface)] rounded-3xl p-6 border border-[var(--border-color)] shadow-lg flex justify-between items-center text-[var(--text-secondary)] font-semibold text-sm">
                            <span>{window.t('joined')}</span>
                            <span>May 2026</span>
                        </div>
                    </div>

                    {/* Achievements Column */}
                    <div className="md:col-span-2">
                        <div className="bg-[var(--bg-surface)] rounded-3xl p-8 border border-[var(--border-color)] shadow-lg h-full">
                            <h2 className="text-2xl font-bold text-[var(--color-indigo)] mb-6 flex items-center gap-3">
                                <div className="icon-medal text-[var(--color-gold-dark)]"></div> {window.t('achievements')}
                            </h2>
                            
                            <div className="grid sm:grid-cols-2 gap-4">
                                {achievements.map(ach => (
                                    <div key={ach.id} className={`p-5 rounded-2xl border-2 flex items-start gap-4 transition-all ${ach.unlocked ? 'bg-[var(--bg-body)] border-[var(--color-indigo)] shadow-sm' : 'bg-gray-50 dark:bg-slate-800 border-[var(--border-color)] opacity-60 grayscale'}`}>
                                        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl shrink-0 ${ach.unlocked ? 'bg-[var(--color-gold)] text-white' : 'bg-gray-300 dark:bg-slate-600 text-gray-500'}`}>
                                            <div className={ach.icon}></div>
                                        </div>
                                        <div>
                                            <h3 className={`font-bold text-lg mb-1 ${ach.unlocked ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}`}>{ach.title}</h3>
                                            <p className="text-sm font-semibold text-[var(--text-secondary)]">{ach.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}