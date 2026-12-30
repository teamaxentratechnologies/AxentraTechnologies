import React from 'react';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  declare props: Readonly<ErrorBoundaryProps>;
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Unhandled application error:', error, info.componentStack);
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleGoHome = () => {
    window.location.assign('/');
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="corp-theme min-h-screen flex items-center justify-center bg-[#f5f5f7] px-5 py-16">
          <div className="max-w-md w-full rounded-[28px] bg-white border border-black/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.06)] p-8 sm:p-10 text-center space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200/80 text-amber-700 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6 stroke-[1.75]" aria-hidden="true" />
            </div>
            <div className="space-y-2">
              <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-[#1d1d1f]">
                Something went wrong
              </h1>
              <p className="text-[14.5px] leading-[1.6] text-[#6e6e73]">
                An unexpected error interrupted this page. Reload the screen or return to the
                Axentra Technologies homepage to continue.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.handleReload}
                className="inline-flex items-center gap-2 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-[14px] font-medium px-5 py-2.5 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Reload Page</span>
              </button>
              <button
                type="button"
                onClick={this.handleGoHome}
                className="inline-flex items-center gap-2 rounded-full border border-black/[0.12] hover:bg-black/[0.04] text-[#1d1d1f] text-[14px] font-medium px-5 py-2.5 transition-colors cursor-pointer"
              >
                <Home className="w-4 h-4" aria-hidden="true" />
                <span>Go Home</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
