function Leaderboard() {
    const [, setTick] = React.useState(0);
    React.useEffect(() => {
        const handler = () => setTick(t => t + 1);
        window.addEventListener('appStateChanged', handler);
        return () => window.removeEventListener('appStateChanged', handler);
    }, []);

    const [players, setPlayers] = React.useState([]);

    React.useEffect(() => {
        const mockData = [
            { id: 1, name: "ਹਰਮਨਦੀਪ", xp: 1250, avatar: "ਹ" },
            { id: 2, name: "ਸਿਮਰਨ", xp: 1100, avatar: "ਸ" },
            { id: 3, name: window.USER_DATA.name || "ਗੁਰਪ੍ਰੀਤ", xp: window.USER_DATA.xp > 0 ? window.USER_DATA.xp : 950, avatar: (window.USER_DATA.name || "ਗ")[0], isCurrentUser: true },
            { id: 4, name: "ਅਮਨਜੋਤ", xp: 800, avatar: "ਅ" },
            { id: 5, name: "ਮਨਪ੍ਰੀਤ", xp: 750, avatar: "ਮ" },
            { id: 6, name: "ਦਲਜੀਤ", xp: 620, avatar: "ਦ" },
            { id: 7, name: "ਕਰਨ", xp: 500, avatar: "ਕ" },
        ];
        mockData.sort((a, b) => b.xp - a.xp);
        setPlayers(mockData);
    }, []);

    const getRankStyle = (index) => {
        if (index === 0) return "bg-yellow-100 text-yellow-600 border-yellow-300 dark:bg-yellow-900/50 dark:text-yellow-400 dark:border-yellow-700";
        if (index === 1) return "bg-gray-200 text-gray-600 border-gray-400 dark:bg-slate-700 dark:text-slate-300 dark:border-slate-500";
        if (index === 2) return "bg-orange-100 text-orange-700 border-orange-300 dark:bg-orange-900/50 dark:text-orange-400 dark:border-orange-700";
        return "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-color)]";
    };

    return (
        <div className="flex-1 overflow-y-auto h-full bg-[var(--bg-body)] relative phulkari-pattern transition-colors duration-300">
            <div className="max-w-3xl mx-auto py-10 px-4 relative z-10">
                
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-16 h-16 bg-[var(--color-gold)] rounded-2xl flex items-center justify-center shadow-lg transform -rotate-6">
                        <div className="icon-trophy text-4xl text-white"></div>
                    </div>
                    <div>
                        <h1 className="text-4xl font-black text-[var(--color-indigo)]">{window.t('top_players')}</h1>
                        <p className="text-[var(--text-secondary)] font-bold mt-1">{window.t('check_ranking')}</p>
                    </div>
                </div>

                <div className="bg-[var(--bg-surface)] rounded-3xl shadow-xl overflow-hidden border border-[var(--border-color)] transition-colors">
                    {/* Header Row */}
                    <div className="grid grid-cols-12 gap-4 p-4 bg-[var(--bg-surface-hover)] border-b border-[var(--border-color)] text-[var(--text-secondary)] font-bold text-sm uppercase tracking-wider">
                        <div className="col-span-2 text-center">{window.t('rank')}</div>
                        <div className="col-span-6">{window.t('player')}</div>
                        <div className="col-span-4 text-right pr-4">{window.t('xp')}</div>
                    </div>

                    {/* Players List */}
                    <div className="divide-y divide-[var(--border-color)]">
                        {players.map((player, index) => (
                            <div 
                                key={player.id} 
                                className={`grid grid-cols-12 gap-4 p-4 items-center transition-colors ${player.isCurrentUser ? 'bg-indigo-50 dark:bg-indigo-900/20 border-l-4 border-l-[var(--color-indigo)]' : 'hover:bg-[var(--bg-surface-hover)]'}`}
                            >
                                <div className="col-span-2 flex justify-center">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-lg border-2 shadow-sm ${getRankStyle(index)}`}>
                                        {index + 1}
                                    </div>
                                </div>
                                <div className="col-span-6 flex items-center gap-3">
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white shadow-md ${player.isCurrentUser ? 'bg-[var(--color-indigo)] border-2 border-[var(--color-gold)]' : 'bg-gray-400 dark:bg-slate-600'}`}>
                                        {player.avatar}
                                    </div>
                                    <div>
                                        <div className={`font-bold text-lg ${player.isCurrentUser ? 'text-[var(--color-indigo)]' : 'text-[var(--text-primary)]'}`}>
                                            {player.name}
                                            {player.isCurrentUser && <span className="ml-2 text-xs bg-[var(--color-gold)] text-[var(--color-indigo)] font-bold px-2 py-1 rounded-full">{window.t('you')}</span>}
                                        </div>
                                    </div>
                                </div>
                                <div className="col-span-4 text-right pr-4">
                                    <div className="font-black text-xl text-[var(--text-primary)]">{player.xp}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                
            </div>
        </div>
    );
}