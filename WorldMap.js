function WorldMap() {
    const [, setTick] = React.useState(0);
    React.useEffect(() => {
        const handler = () => setTick(t => t + 1);
        window.addEventListener('appStateChanged', handler);
        return () => window.removeEventListener('appStateChanged', handler);
    }, []);

    const world = window.WORLDS[0]; // Active world
    
    return (
        <div className="flex-1 overflow-y-auto h-full bg-[var(--bg-body)] relative phulkari-pattern transition-colors duration-300">
            <div className="max-w-2xl mx-auto pb-32 pt-10 px-4 flex flex-col items-center relative z-10">
                
                {/* World Header */}
                <div className="w-full bg-[var(--color-indigo)] text-white rounded-2xl p-6 mb-12 shadow-xl relative overflow-hidden transition-colors">
                    <div className="relative z-10 flex justify-between items-center">
                        <div>
                            <h2 className="text-3xl font-bold mb-1">{window.t('world')} {world.id}: {world[`title_${window.LANG}`]}</h2>
                            <p className="text-indigo-200 font-semibold">{world[`description_${window.LANG}`]}</p>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl font-black text-[var(--color-gold)]">{world.completed}/{world.levels}</div>
                            <div className="text-sm font-bold opacity-80 uppercase">{window.t('solved')}</div>
                        </div>
                    </div>
                    {/* Decorative Circle */}
                    <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white opacity-10 rounded-full"></div>
                </div>

                {/* Level Nodes */}
                <div className="w-full flex flex-col-reverse items-center gap-2">
                    {Array.from({ length: world.levels }).map((_, idx) => {
                        const levelNum = idx + 1;
                        const completedCount = world.completed;
                        const isCompleted = levelNum <= completedCount;
                        const isCurrent = levelNum === completedCount + 1;
                        const isLocked = levelNum > completedCount + 1;
                        
                        const offsetMult = Math.sin(idx * 0.8);
                        const xOffset = offsetMult * 60; 

                        return (
                            <MapNode 
                                key={levelNum} 
                                levelNum={levelNum} 
                                isCompleted={isCompleted} 
                                isCurrent={isCurrent} 
                                isLocked={isLocked}
                                xOffset={xOffset}
                            />
                        );
                    })}
                </div>
            </div>
        </div>
    );
}