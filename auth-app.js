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
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-center p-8 bg-white rounded-2xl shadow-xl z-20">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">ਕੁਝ ਗਲਤ ਹੋ ਗਿਆ</h1>
            <button onClick={() => window.location.reload()} className="btn-primary">ਦੁਬਾਰਾ ਲੋਡ ਕਰੋ</button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function AuthApp() {
  try {
    return <Auth />;
  } catch (error) {
    console.error('AuthApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <AuthApp />
  </ErrorBoundary>
);