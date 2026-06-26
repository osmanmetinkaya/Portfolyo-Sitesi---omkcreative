import { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: unknown) {
    console.error('[ErrorBoundary]', error, info);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;
      return (
        <div
          className="min-h-[100dvh] flex flex-col items-center justify-center px-6 text-center"
          style={{ backgroundColor: 'var(--bg-color)', color: 'var(--text-color)' }}
        >
          <h1 className="text-2xl sm:text-4xl font-light tracking-tight mb-4">
            Bir şey ters gitti. <span className="opacity-60">Something went wrong.</span>
          </h1>
          <p className="text-sm opacity-60 mb-8 max-w-md">
            Sayfa yüklenirken beklenmedik bir hata oluştu. /
            An unexpected error occurred while loading the page.
          </p>
          <a
            href="/"
            className="px-8 py-4 rounded-full border text-[10px] uppercase tracking-[0.3em]"
            style={{ borderColor: 'var(--border-color)' }}
          >
            Anasayfa / Home
          </a>
        </div>
      );
    }
    return this.props.children;
  }
}
