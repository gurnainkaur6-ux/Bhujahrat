function FamilyRoom() {
    const [, setTick] = React.useState(0);
    React.useEffect(() => {
        const handler = () => setTick(t => t + 1);
        window.addEventListener('appStateChanged', handler);
        return () => window.removeEventListener('appStateChanged', handler);
    }, []);

    // States: lobby | matching | matched | playing | finished
    const [gameState, setGameState] = React.useState('lobby');
    const [roomCode, setRoomCode] = React.useState('');
    const [joinCode, setJoinCode] = React.useState('');
    const [opponent, setOpponent] = React.useState(null);

    // Mock opponents
    const MOCK_OPPONENTS = [
        { name: "ਅਮਨਦੀਪ", avatar: "ਅ", rank: 12 },
        { name: "ਸਿਮਰਨ", avatar: "ਸ", rank: 5 },
        { name: "ਦਲਜੀਤ", avatar: "ਦ", rank: 18 }
    ];

    const generateRoomCode = () => {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let code = '';
        for (let i = 0; i < 4; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return code;
    };

    const handleCreateRoom = () => {
        setRoomCode(generateRoomCode());
        setGameState('matching');
        
        // Simulate someone joining after 3 seconds
        setTimeout(() => {
            const randomOp = MOCK_OPPONENTS[Math.floor(Math.random() * MOCK_OPPONENTS.length)];
            setOpponent(randomOp);
            setGameState('matched');
        }, 3000);
    };

    const handleJoinRoom = () => {
        if (joinCode.length !== 4) return;
        setGameState('matching');
        
        // Simulate finding the room after 1.5 seconds
        setTimeout(() => {
            const randomOp = MOCK_OPPONENTS[Math.floor(Math.random() * MOCK_OPPONENTS.length)];
            setOpponent(randomOp);
            setGameState('matched');
        }, 1500);
    };

    const handleStartMatch = () => {
        setGameState('playing');
        
        // Simulate playing time, then move to finished
        setTimeout(() => {
            setGameState('finished');
        }, 5000);
    };

    return (
        <div className="flex-1 overflow-y-auto h-full bg-[var(--bg-body)] relative phulkari-pattern transition-colors duration-300">
            <div className="max-w-4xl mx-auto py-10 px-4 relative z-10 flex flex-col items-center justify-center min-h-[80%]">
                
                {/* Header */}
                <div className="flex flex-col items-center mb-10 text-center">
                    <div className="w-20 h-20 bg-indigo-500 rounded-3xl flex items-center justify-center shadow-lg transform rotate-3 mb-6 border-4 border-white dark:border-[var(--bg-surface)]">
                        <div className="icon-users text-5xl text-white"></div>
                    </div>
                    <h1 className="text-4xl font-black text-[var(--color-indigo)]">{window.t('family_room')}</h1>
                    <p className="text-[var(--text-secondary)] font-bold mt-2 text-lg">{window.t('multiplayer')}</p>
                </div>

                {/* Lobby View */}
                {gameState === 'lobby' && (
                    <div className="w-full max-w-2xl grid md:grid-cols-2 gap-6">
                        
                        {/* Create Room Card */}
                        <div className="bg-[var(--bg-surface)] rounded-3xl p-8 border border-[var(--border-color)] shadow-xl flex flex-col items-center text-center hover:scale-[1.02] transition-transform">
                            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/40 rounded-full flex items-center justify-center mb-6">
                                <div className="icon-plus text-3xl text-blue-600 dark:text-blue-400"></div>
                            </div>
                            <h3 className="text-2xl font-bold mb-4">{window.t('create_room')}</h3>
                            <p className="text-[var(--text-secondary)] font-semibold mb-8">Start a new private match and invite your friends with a code.</p>
                            <button onClick={handleCreateRoom} className="btn-primary w-full mt-auto">
                                {window.t('create_room')}
                            </button>
                        </div>

                        {/* Join Room Card */}
                        <div className="bg-[var(--bg-surface)] rounded-3xl p-8 border border-[var(--border-color)] shadow-xl flex flex-col items-center text-center hover:scale-[1.02] transition-transform">
                            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/40 rounded-full flex items-center justify-center mb-6">
                                <div className="icon-log-in text-3xl text-green-600 dark:text-green-400"></div>
                            </div>
                            <h3 className="text-2xl font-bold mb-4">{window.t('join_room')}</h3>
                            
                            <div className="w-full mb-6 relative">
                                <input 
                                    type="text" 
                                    maxLength={4}
                                    placeholder={window.t('enter_room_code')}
                                    className="w-full text-center text-2xl tracking-[0.5em] uppercase font-bold p-4 bg-[var(--bg-body)] border-2 border-[var(--border-color)] rounded-xl focus:outline-none focus:border-[var(--color-indigo)] transition-colors"
                                    value={joinCode}
                                    onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                                />
                            </div>

                            <button 
                                onClick={handleJoinRoom} 
                                disabled={joinCode.length !== 4}
                                className={`btn-secondary w-full mt-auto ${joinCode.length !== 4 ? 'opacity-50 cursor-not-allowed border-b-0 translate-y-1' : ''}`}
                            >
                                {window.t('join_room')}
                            </button>
                        </div>
                    </div>
                )}

                {/* Matching View */}
                {gameState === 'matching' && (
                    <div className="bg-[var(--bg-surface)] rounded-3xl p-12 border border-[var(--border-color)] shadow-xl flex flex-col items-center text-center max-w-md w-full animate-pulse">
                        <div className="w-24 h-24 border-8 border-indigo-200 border-t-[var(--color-indigo)] rounded-full animate-spin mb-8"></div>
                        <h3 className="text-2xl font-bold mb-2">{window.t('searching')}</h3>
                        {roomCode && (
                            <div className="mt-4 p-4 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl border border-indigo-100 dark:border-indigo-800">
                                <p className="text-sm font-bold text-[var(--text-secondary)] mb-1 uppercase">{window.t('room_code')}</p>
                                <p className="text-4xl font-black tracking-[0.3em] text-[var(--color-indigo)]">{roomCode}</p>
                            </div>
                        )}
                    </div>
                )}

                {/* Matched View */}
                {gameState === 'matched' && opponent && (
                    <div className="w-full max-w-3xl flex flex-col items-center">
                        <h2 className="text-3xl font-black text-green-600 dark:text-green-400 mb-12 animate-bounce">{window.t('opponent_found')}</h2>
                        
                        <div className="flex items-center justify-center gap-4 md:gap-12 w-full mb-12">
                            {/* You */}
                            <div className="flex flex-col items-center">
                                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-[var(--color-indigo)] border-4 border-[var(--color-gold)] text-white flex items-center justify-center text-4xl md:text-5xl font-black shadow-2xl mb-4">
                                    {(window.USER_DATA.name || "ਗ")[0]}
                                </div>
                                <h3 className="text-2xl font-bold text-[var(--text-primary)]">{window.USER_DATA.name || "ਤੁਸੀਂ"}</h3>
                                <p className="text-[var(--text-secondary)] font-semibold">{window.t('you')}</p>
                            </div>

                            <div className="text-4xl md:text-6xl font-black text-[var(--color-gold)] italic drop-shadow-md">
                                {window.t('vs')}
                            </div>

                            {/* Opponent */}
                            <div className="flex flex-col items-center">
                                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-red-500 border-4 border-red-700 text-white flex items-center justify-center text-4xl md:text-5xl font-black shadow-2xl mb-4">
                                    {opponent.avatar}
                                </div>
                                <h3 className="text-2xl font-bold text-[var(--text-primary)]">{opponent.name}</h3>
                                <p className="text-[var(--text-secondary)] font-semibold">Rank #{opponent.rank}</p>
                            </div>
                        </div>

                        <button onClick={handleStartMatch} className="btn-primary text-xl px-12 py-4">
                            {window.t('start_match')}
                        </button>
                    </div>
                )}

                {/* Playing View (Simulated) */}
                {gameState === 'playing' && (
                    <div className="w-full max-w-2xl bg-[var(--bg-surface)] rounded-3xl p-10 border border-[var(--border-color)] shadow-2xl text-center">
                        <div className="icon-gamepad-2 text-6xl text-[var(--color-indigo)] mb-6 animate-bounce mx-auto"></div>
                        <h2 className="text-3xl font-bold mb-4 text-[var(--color-indigo)]">Match in Progress...</h2>
                        <div className="w-full bg-[var(--bg-body)] h-4 rounded-full overflow-hidden mb-6 border border-[var(--border-color)]">
                            <div className="h-full bg-gradient-to-r from-blue-500 to-[var(--color-indigo)] w-full origin-left animate-[scaleX_5s_linear_forwards] scale-x-0" style={{ animation: "scaleX 5s linear forwards" }}></div>
                        </div>
                        <p className="text-[var(--text-secondary)] font-bold animate-pulse">Waiting for both players to finish...</p>
                        <style>{`
                            @keyframes scaleX {
                                from { transform: scaleX(0); }
                                to { transform: scaleX(1); }
                            }
                        `}</style>
                    </div>
                )}

                {/* Finished View */}
                {gameState === 'finished' && (
                    <div className="bg-[var(--bg-surface)] rounded-3xl p-10 border border-[var(--border-color)] shadow-2xl text-center max-w-md w-full transform transition-all scale-105">
                        <div className="w-24 h-24 bg-yellow-100 dark:bg-yellow-900/50 rounded-full flex items-center justify-center mx-auto mb-6">
                            <div className="icon-trophy text-5xl text-[var(--color-gold-dark)]"></div>
                        </div>
                        <h2 className="text-3xl font-black text-[var(--text-primary)] mb-2">{window.t('match_results')}</h2>
                        
                        <div className="my-8 space-y-4">
                            <div className="flex justify-between items-center p-4 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200 dark:border-green-800">
                                <span className="font-bold text-lg">{window.USER_DATA.name || "You"}</span>
                                <span className="font-black text-2xl text-green-600">300 <span className="text-sm">XP</span></span>
                            </div>
                            <div className="flex justify-between items-center p-4 bg-red-50 dark:bg-red-900/20 rounded-xl border border-red-200 dark:border-red-800">
                                <span className="font-bold text-lg">{opponent?.name}</span>
                                <span className="font-black text-2xl text-red-600">150 <span className="text-sm">XP</span></span>
                            </div>
                        </div>

                        <h3 className="text-4xl font-black text-[var(--color-gold)] drop-shadow-md mb-8">{window.t('you_won')}</h3>
                        
                        <button onClick={() => { setGameState('lobby'); setRoomCode(''); setJoinCode(''); }} className="btn-primary w-full text-lg">
                            {window.t('play_again')}
                        </button>
                    </div>
                )}

            </div>
        </div>
    );
}