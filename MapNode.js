function MapNode({ levelNum, isCompleted, isCurrent, isLocked, xOffset }) {
    
    // For locked node we use custom variables to support dark mode nicely
    let stateClasses = "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-b-[6px] border-[var(--border-color)] cursor-not-allowed shadow-sm opacity-80";
    let icon = "icon-lock";
    
    if (isCompleted) {
        stateClasses = "bg-gradient-to-b from-[var(--color-gold)] to-yellow-600 text-white border-b-[6px] border-yellow-700 cursor-pointer hover:brightness-110 shadow-lg active:border-b-2 active:translate-y-1";
        icon = "icon-star fill-white";
    } else if (isCurrent) {
        stateClasses = "bg-gradient-to-b from-indigo-500 to-[var(--color-indigo)] text-white border-b-[6px] border-indigo-900 cursor-pointer hover:brightness-110 ring-4 ring-indigo-200 dark:ring-indigo-800 ring-offset-2 dark:ring-offset-slate-900 animate-bounce shadow-xl active:border-b-2 active:translate-y-1";
        icon = "icon-play";
    }

    return (
        <div className="relative flex justify-center w-full my-6" style={{ transform: `translateX(${xOffset}px)` }}>
            <div 
                className={`w-[75px] h-[75px] rounded-full flex items-center justify-center transition-all duration-200 ${stateClasses}`}
                onClick={() => {
                    if (!isLocked) window.location.href = `play.html?level=${levelNum}`;
                }}
            >
                {isCompleted ? (
                    <div className="text-2xl font-black">{levelNum}</div>
                ) : isCurrent ? (
                    <div className="icon-play text-3xl"></div>
                ) : (
                    <div className="icon-lock text-2xl"></div>
                )}
            </div>
            
            {/* Connecting path line */}
            <div className="absolute top-[70px] h-12 w-4 border-l-[6px] border-dashed border-[var(--border-color)] opacity-50 -z-10"></div>
        </div>
    );
}