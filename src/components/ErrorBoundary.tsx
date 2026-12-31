import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

/**
 * Prevents an unexpected runtime error from rendering a blank white screen.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected display error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Aura Beauty render error:', error, info);
  }

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#faf8f5] text-[#1c1c1c] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#e6dfd6] rounded-2xl p-8 text-center shadow-sm">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#826227] mb-2">
              Aura Beauty
            </p>
            <h1 className="font-serif text-2xl mb-2">Unable to display the storefront</h1>
            <p className="text-sm text-[#6b635d] mb-6">{this.state.message}</p>
            <button
              type="button"
              onClick={this.handleReload}
              className="h-10 px-6 rounded-full bg-[#1c1c1c] text-[#faf8f5] text-sm font-medium hover:bg-[#2f2b28] transition-colors"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
