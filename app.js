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
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
          <div className="text-center p-8 bg-white rounded-2xl shadow-xl">
            <div className="icon-circle-alert text-4xl text-red-500 mx-auto mb-4"></div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">ਕੁਝ ਗਲਤ ਹੋ ਗਿਆ</h1>
            <p className="text-gray-600 mb-6">ਅਸੀਂ ਮੁਆਫੀ ਚਾਹੁੰਦੇ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਪੰਨਾ ਦੁਬਾਰਾ ਲੋਡ ਕਰੋ।</p>
            <button
              onClick={() => window.location.reload()}
              className="btn-primary"
            >
              ਦੁਬਾਰਾ ਲੋਡ ਕਰੋ
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  try {
    return (
      <div className="h-full flex overflow-hidden bg-[var(--bg-body)] text-[var(--text-primary)] transition-colors duration-300" data-name="app" data-file="app.js">
        <Sidebar />
        <main className="flex-1 flex flex-col h-full relative">
            <Header />
            <WorldMap />
        </main>
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);