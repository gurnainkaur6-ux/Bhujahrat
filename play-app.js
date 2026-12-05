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
            <h1 className="text-2xl font-bold text-gray-900 mb-4">ਕੁਝ ਗਲਤ ਹੋ ਗਿਆ</h1>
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

function PlayApp() {
  try {
    return (
      <div className="h-full flex overflow-hidden" data-name="play-app" data-file="play-app.js">
        <main className="flex-1 flex flex-col h-full relative">
            <Header />
            <RiddlePlay />
        </main>
      </div>
    );
  } catch (error) {
    console.error('PlayApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <PlayApp />
  </ErrorBoundary>
);