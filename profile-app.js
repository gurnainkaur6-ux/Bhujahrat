class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--bg-body)] p-4">
          <div className="text-center p-8 bg-[var(--bg-surface)] rounded-2xl shadow-xl">
            <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-4">ਕੁਝ ਗਲਤ ਹੋ ਗਿਆ</h1>
            <button onClick={() => window.location.reload()} className="btn-primary">ਦੁਬਾਰਾ ਲੋਡ ਕਰੋ</button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function ProfileApp() {
  try {
    return (
      <div className="h-full flex overflow-hidden bg-[var(--bg-body)] text-[var(--text-primary)] transition-colors duration-300" data-name="profile-app" data-file="profile-app.js">
        <Sidebar />
        <main className="flex-1 flex flex-col h-full relative">
            <Header />
            <Profile />
        </main>
      </div>
    );
  } catch (error) {
    console.error('ProfileApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <ProfileApp />
  </ErrorBoundary>
);