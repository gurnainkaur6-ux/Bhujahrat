function Auth() {
    const [, setTick] = React.useState(0);
    React.useEffect(() => {
        const handler = () => setTick(t => t + 1);
        window.addEventListener('appStateChanged', handler);
        return () => window.removeEventListener('appStateChanged', handler);
    }, []);

    const [isLogin, setIsLogin] = React.useState(true);
    const [formData, setFormData] = React.useState({ name: '', email: '', password: '' });
    
    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.email && formData.password && (isLogin || formData.name)) {
            if (!isLogin) {
                window.updateUserStats({ name: formData.name });
            }
            window.location.href = 'index.html';
        } else {
            alert(window.t('enter_all_fields')); 
        }
    };

    return (
        <div className="w-full max-w-md bg-[var(--bg-surface)] rounded-3xl shadow-2xl overflow-hidden border border-[var(--border-color)] transition-colors duration-300">
            <div className="bg-[var(--color-indigo)] p-8 text-center relative">
                <div className="w-16 h-16 bg-white rounded-2xl mx-auto flex items-center justify-center mb-4 shadow-lg transform rotate-3">
                    <div className="icon-book-open text-3xl text-[var(--color-indigo)]"></div>
                </div>
                <h2 className="text-3xl font-bold text-white mb-2 tracking-wide">{window.t('app_title')}</h2>
                <p className="text-indigo-200 text-sm">
                    {isLogin ? window.t('welcome_back') : window.t('create_new')}
                </p>
                <button onClick={() => window.location.href='index.html'} className="absolute top-4 right-4 text-white hover:text-[var(--color-gold)] transition-colors">
                    <div className="icon-x text-2xl"></div>
                </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-8">
                <div className="space-y-5 mb-8">
                    {!isLogin && (
                        <div>
                            <label className="block text-sm font-bold text-[var(--text-primary)] mb-1">{window.t('name')}</label>
                            <div className="relative">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]">
                                    <div className="icon-user"></div>
                                </div>
                                <input 
                                    type="text" 
                                    placeholder={window.t('name')}
                                    className="w-full pl-12 pr-4 py-3 bg-[var(--bg-body)] text-[var(--text-primary)] border-2 border-[var(--border-color)] rounded-xl focus:outline-none focus:border-[var(--color-indigo)] focus:bg-[var(--bg-surface)] transition-all"
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                />
                            </div>
                        </div>
                    )}
                    
                    <div>
                        <label className="block text-sm font-bold text-[var(--text-primary)] mb-1">{window.t('email')}</label>
                        <div className="relative">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]">
                                <div className="icon-mail"></div>
                            </div>
                            <input 
                                type="email" 
                                placeholder="name@example.com" 
                                className="w-full pl-12 pr-4 py-3 bg-[var(--bg-body)] text-[var(--text-primary)] border-2 border-[var(--border-color)] rounded-xl focus:outline-none focus:border-[var(--color-indigo)] focus:bg-[var(--bg-surface)] transition-all"
                                value={formData.email}
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                            />
                        </div>
                    </div>
                    
                    <div>
                        <label className="block text-sm font-bold text-[var(--text-primary)] mb-1">{window.t('password')}</label>
                        <div className="relative">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]">
                                <div className="icon-lock"></div>
                            </div>
                            <input 
                                type="password" 
                                placeholder="••••••••" 
                                className="w-full pl-12 pr-4 py-3 bg-[var(--bg-body)] text-[var(--text-primary)] border-2 border-[var(--border-color)] rounded-xl focus:outline-none focus:border-[var(--color-indigo)] focus:bg-[var(--bg-surface)] transition-all"
                                value={formData.password}
                                onChange={(e) => setFormData({...formData, password: e.target.value})}
                            />
                        </div>
                    </div>
                </div>
                
                <button type="submit" className="btn-primary flex justify-center items-center gap-2">
                    {isLogin ? window.t('login') : window.t('signup')}
                    <div className="icon-arrow-right"></div>
                </button>
                
                <div className="mt-6 text-center">
                    <button 
                        type="button" 
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-sm font-bold text-[var(--color-indigo)] hover:brightness-125 transition-colors"
                    >
                        {isLogin ? window.t('new_account') : window.t('already_have_account')}
                    </button>
                </div>
            </form>
        </div>
    );
}