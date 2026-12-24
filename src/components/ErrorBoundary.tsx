import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('IB Scholar ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      let friendlyNote = 'Something went wrong while loading your study workspace.';
      if (this.state.message.includes('Missing or insufficient permissions')) {
        friendlyNote =
          'Your account does not have permission to access this data. Try signing out and signing back in.';
      } else if (this.state.message.includes('Quota exceeded')) {
        friendlyNote =
          'Daily database quota has been reached. Quota resets automatically at midnight Pacific.';
      }

      return (
        <div className="min-h-screen bg-[#F6F8FC] text-slate-900 flex items-center justify-center p-6">
          <div className="max-w-lg w-full dojo-card overflow-hidden">
            <div className="h-2 bg-gradient-to-r from-rose-500 via-amber-400 to-indigo-500 w-full" />
            <div className="p-8">
              <p className="text-xs font-bold uppercase tracking-wider text-rose-600">
                Workspace Recovery
              </p>
              <h1 className="text-2xl font-bold text-slate-900 mt-2">
                We ran into an unexpected error
              </h1>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">{friendlyNote}</p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="dojo-btn-primary mt-6 px-5 py-2.5 text-sm"
              >
                Reload IB Scholar
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
