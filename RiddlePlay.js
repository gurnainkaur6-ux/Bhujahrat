function RiddlePlay() {
    const [, setTick] = React.useState(0);
    React.useEffect(() => {
        const handler = () => setTick(t => t + 1);
        window.addEventListener('appStateChanged', handler);
        return () => window.removeEventListener('appStateChanged', handler);
    }, []);

    const [answer, setAnswer] = React.useState('');
    const [status, setStatus] = React.useState('playing'); 
    const [hintLevel, setHintLevel] = React.useState(0);
    const [timeLeft, setTimeLeft] = React.useState(60);
    const [revealedChars, setRevealedChars] = React.useState(0);
    
    const searchParams = new URLSearchParams(window.location.search);
    const levelParam = parseInt(searchParams.get('level') || '1', 10);
    const riddle = window.RIDDLES.find(r => r.level === levelParam) || window.RIDDLES[0];

    const currentAnswer = riddle[`answer_${window.LANG}`].toLowerCase();

    React.useEffect(() => {
        if (status !== 'playing') return;
        if (timeLeft <= 0) {
            handleFailure('timeout');
            return;
        }
        const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
        return () => clearInterval(timer);
    }, [timeLeft, status]);

    const handleFailure = (failType = 'wrong') => {
        if (window.USER_DATA.lives > 1) {
            window.updateUserStats({ lives: window.USER_DATA.lives - 1 });
            setStatus(failType);
            setTimeout(() => setStatus('playing'), 2000);
        } else {
            window.updateUserStats({ lives: 0 });
            setStatus('gameover');
        }
    };

    const handleSubmit = () => {
        if(!answer && status === 'playing') return;
        const normalizedAnswer = answer.trim().toLowerCase();
        if(normalizedAnswer === currentAnswer) {
            window.completeLevel(1, riddle.level, riddle.xp_reward, riddle.coin_reward);
            setStatus('correct');
        } else {
            handleFailure('wrong');
        }
    };

    const handlePowerupReveal = () => {
        if (window.USER_DATA.coins >= 15 && revealedChars < currentAnswer.length) {
            window.updateUserStats({ coins: window.USER_DATA.coins - 15 });
            setRevealedChars(prev => prev + 1);
            setAnswer(riddle[`answer_${window.LANG}`].substring(0, revealedChars + 1));
        }
    };

    const handlePowerupSkip = () => {
        if (window.USER_DATA.coins >= 30) {
            window.updateUserStats({ coins: window.USER_DATA.coins - 30 });
            setAnswer(riddle[`answer_${window.LANG}`]);
            window.completeLevel(1, riddle.level, riddle.xp_reward, 0); 
            setStatus('correct');
        }
    };

    return (
        <div className="flex-1 h-full flex flex-col bg-[var(--bg-body)] phulkari-pattern transition-colors duration-300">
            <div className="w-full max-w-2xl mx-auto flex-1 flex flex-col p-4 md:p-8 relative z-10">
                
                {/* Progress Bar */}
                <div className="flex items-center gap-4 mb-8">
                    <button onClick={() => window.location.href='index.html'} className="p-2 text-[var(--text-secondary)] hover:text-[var(--color-indigo)] hover:bg-[var(--bg-surface-hover)] rounded-xl active:scale-95 transition-all">
                        <div className="icon-x text-2xl font-bold"></div>
                    </button>
                    <div className="flex-1 h-4 bg-[var(--border-color)] rounded-full overflow-hidden">
                        <div className="h-full bg-[var(--color-gold)] w-1/3 rounded-full transition-all"></div>
                    </div>
                    <div className="font-bold text-[var(--text-secondary)]">{riddle.level}/{window.WORLDS[0].levels}</div>
                </div>

                <div className="flex-1 flex flex-col items-center justify-center space-y-6">
                    
                    <div className="flex justify-between items-center w-full px-2">
                        <h2 className="text-xl font-bold text-[var(--color-indigo)] uppercase tracking-wider">{window.t('solve_riddle')}</h2>
                        <div className={`flex items-center gap-2 font-bold text-xl px-4 py-1 rounded-full ${timeLeft <= 10 ? 'bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300 animate-pulse' : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300'}`}>
                            <div className="icon-timer"></div>
                            00:{Math.max(0, timeLeft).toString().padStart(2, '0')}
                        </div>
                    </div>
                    
                    {/* Riddle Box */}
                    <div className="w-full bg-[var(--bg-surface)] rounded-3xl p-8 shadow-2xl text-center border-b-8 border-[var(--border-color)] relative overflow-hidden transition-colors">
                        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-indigo)]"></div>
                        <p className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] leading-relaxed z-10 relative">
                            "{riddle[`riddle_${window.LANG}`]}"
                        </p>
                    </div>

                    {/* Hints Area */}
                    {hintLevel > 0 && (
                        <div className="w-full bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl p-5 border-2 border-indigo-100 dark:border-indigo-800 shadow-inner">
                            {hintLevel >= 1 && <p className="text-indigo-800 dark:text-indigo-200 font-semibold mb-2 flex items-center gap-2"><div className="icon-lightbulb"></div> {riddle[`hint_1_${window.LANG}`]}</p>}
                            {hintLevel >= 2 && <p className="text-indigo-800 dark:text-indigo-200 font-semibold mb-2 flex items-center gap-2"><div className="icon-lightbulb"></div> {riddle[`hint_2_${window.LANG}`]}</p>}
                            {hintLevel >= 3 && <p className="text-indigo-800 dark:text-indigo-200 font-semibold flex items-center gap-2"><div className="icon-lightbulb"></div> {riddle[`hint_3_${window.LANG}`]}</p>}
                        </div>
                    )}

                    {/* Power-ups Area */}
                    <div className="w-full flex justify-center gap-4 mt-4">
                        <button 
                            onClick={handlePowerupReveal}
                            disabled={window.USER_DATA.coins < 15 || status !== 'playing'}
                            className={`flex flex-col items-center justify-center p-3 rounded-2xl border-b-4 transition-all shadow-sm ${window.USER_DATA.coins >= 15 ? 'bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-900/40 dark:border-indigo-800 dark:text-indigo-300 hover:bg-indigo-100 active:translate-y-1 active:border-b-0' : 'bg-[var(--bg-surface)] border-[var(--border-color)] text-[var(--text-secondary)] opacity-70 cursor-not-allowed'}`}
                        >
                            <div className="icon-type text-2xl mb-1"></div>
                            <span className="text-xs font-bold flex items-center gap-1">{window.t('reveal_char')} <div className="icon-circle-dollar-sign text-[var(--color-gold-dark)] w-3 h-3"></div>15</span>
                        </button>
                        <button 
                            onClick={handlePowerupSkip}
                            disabled={window.USER_DATA.coins < 30 || status !== 'playing'}
                            className={`flex flex-col items-center justify-center p-3 rounded-2xl border-b-4 transition-all shadow-sm ${window.USER_DATA.coins >= 30 ? 'bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-900/40 dark:border-indigo-800 dark:text-indigo-300 hover:bg-indigo-100 active:translate-y-1 active:border-b-0' : 'bg-[var(--bg-surface)] border-[var(--border-color)] text-[var(--text-secondary)] opacity-70 cursor-not-allowed'}`}
                        >
                            <div className="icon-fast-forward text-2xl mb-1"></div>
                            <span className="text-xs font-bold flex items-center gap-1">{window.t('skip')} <div className="icon-circle-dollar-sign text-[var(--color-gold-dark)] w-3 h-3"></div>30</span>
                        </button>
                    </div>

                    {/* Input Area */}
                    <div className="w-full mt-auto mb-6 relative group">
                        <input 
                            type="text" 
                            className={`w-full text-center text-2xl p-5 rounded-2xl border-4 outline-none transition-all shadow-sm ${status === 'wrong' || status === 'timeout' ? 'border-red-400 bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-300 animate-shake' : 'border-[var(--border-color)] focus:border-[var(--color-indigo)] focus:shadow-lg focus:-translate-y-1 bg-[var(--bg-surface)] text-[var(--text-primary)]'}`}
                            placeholder={window.t('type_answer')}
                            value={answer}
                            onChange={(e) => {
                                if (e.target.value.length >= revealedChars) {
                                    setAnswer(e.target.value)
                                }
                            }}
                            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                            disabled={status !== 'playing'}
                        />
                    </div>

                </div>

                {/* Bottom Actions */}
                <div className="w-full pt-4 border-t-2 border-[var(--border-color)] flex justify-between items-center gap-4">
                    <button 
                        className={`border-2 border-[var(--color-indigo)] text-[var(--color-indigo)] bg-transparent dark:bg-[var(--bg-surface)] font-bold py-3 px-6 rounded-2xl border-b-4 transform transition-all active:border-b-2 active:translate-y-[2px] hover:bg-indigo-50 dark:hover:bg-indigo-900/30 shadow-sm flex items-center gap-2 ${status === 'correct' || hintLevel >= 3 ? 'opacity-50 cursor-not-allowed' : ''}`}
                        onClick={() => setHintLevel(prev => Math.min(prev + 1, 3))}
                        disabled={status === 'correct' || hintLevel >= 3}
                    >
                        <div className="icon-lightbulb"></div>
                        <span>{window.t('hint')}</span>
                    </button>
                    
                    <button 
                        className="btn-primary flex-1 text-xl"
                        onClick={status === 'correct' ? () => window.location.href='index.html' : handleSubmit}
                    >
                        {status === 'correct' ? window.t('next_level') : window.t('submit')}
                    </button>
                </div>
            </div>
            
            {/* Game Over Overlay */}
            {status === 'gameover' && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-[var(--bg-surface)] rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl transform transition-all">
                        <div className="w-20 h-20 bg-red-100 dark:bg-red-900/50 rounded-full flex items-center justify-center mx-auto mb-6">
                            <div className="icon-heart-crack text-5xl text-red-500"></div>
                        </div>
                        <h3 className="text-3xl font-bold text-[var(--text-primary)] mb-2">{window.t('game_over')}</h3>
                        <p className="text-[var(--text-secondary)] font-semibold mb-8">{window.t('out_of_lives')}</p>
                        
                        <div className="space-y-3">
                            <button className="btn-primary w-full flex items-center justify-center gap-2" onClick={() => window.location.href='index.html'}>
                                <div className="icon-house"></div>
                                {window.t('go_back')}
                            </button>
                            <button 
                                className={`w-full py-3 px-6 rounded-2xl font-bold border-2 transition-all ${window.USER_DATA.coins >= 50 ? 'border-[var(--color-gold)] text-[var(--color-gold-dark)] hover:bg-yellow-50 dark:hover:bg-yellow-900/20' : 'border-[var(--border-color)] text-[var(--text-secondary)] cursor-not-allowed'}`}
                                onClick={() => {
                                    if(window.USER_DATA.coins >= 50) {
                                        window.updateUserStats({ coins: window.USER_DATA.coins - 50, lives: window.USER_DATA.maxLives });
                                        setStatus('playing');
                                        setTimeLeft(60);
                                        setAnswer('');
                                    }
                                }}
                            >
                                {window.t('lives_5')}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Correct Overlay */}
            {status === 'correct' && (
                <div className="fixed bottom-0 left-0 right-0 bg-green-100 dark:bg-green-900 border-t-4 border-green-500 p-6 flex flex-col md:flex-row items-center justify-between z-50 transform transition-transform">
                    <div className="flex items-center gap-4 mb-4 md:mb-0">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg">
                            <div className="icon-circle-check text-4xl text-green-500"></div>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-green-800 dark:text-green-200">{window.t('correct')}</h3>
                            <p className="text-green-700 dark:text-green-300 font-semibold text-lg flex items-center gap-4">
                                <span>+{riddle.xp_reward} XP</span>
                                <span className="flex items-center gap-1"><div className="icon-circle-dollar-sign text-[var(--color-gold-dark)]"></div> +{riddle.coin_reward}</span>
                            </p>
                        </div>
                    </div>
                    <button className="btn-primary" onClick={() => {
                        const nextLevel = riddle.level + 1;
                        if (nextLevel <= window.WORLDS[0].levels) {
                            window.location.href = `play.html?level=${nextLevel}`;
                        } else {
                            window.location.href = 'index.html';
                        }
                    }}>
                        {window.t('next_level')}
                    </button>
                </div>
            )}
        </div>
    );
}