'use client'

import React from 'react'

interface ErrorBoundaryState {
  hasError: boolean
  error?: Error
}

interface ErrorBoundaryProps {
  children: React.ReactNode
  fallback?: React.ComponentType<{ error?: Error; resetError: () => void }>
}

export default class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }
  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.warn('ErrorBoundary caught an error (handled silently):', error, errorInfo)
    
    // Check if this is a WebGL-related error
    const errorMessage = error.message?.toLowerCase() || '';
    const errorStack = error.stack?.toLowerCase() || '';
    const isWebGLError = 
      errorMessage.includes('webgl') || 
      errorMessage.includes('context') || 
      errorStack.includes('webgl') ||
      errorMessage.includes('canvas') && errorMessage.includes('error') ||
      errorMessage.includes('three') ||
      errorMessage.includes('gl');
    
    // For WebGL errors, just silently handle them without showing error UI
    if (isWebGLError) {
      console.warn('WebGL error detected and handled silently');
      // Reset the error state immediately to prevent error UI from showing
      setTimeout(() => {
        this.setState({ hasError: false, error: undefined });
      }, 100);
      return;
    }

    // Generic (non-WebGL) error handling: attempt a single automatic full page reload.
    try {
      if (typeof window !== 'undefined') {
        const RELOAD_KEY = 'vebuild_errorboundary_auto_reload';
        const attempted = sessionStorage.getItem(RELOAD_KEY);
        if (!attempted) {
          sessionStorage.setItem(RELOAD_KEY, '1');
          console.warn('[ErrorBoundary] Auto reloading page after first client error');
          // Small delay so logging can flush
            setTimeout(() => {
              window.location.reload();
            }, 80);
        }
      }
    } catch (e) {
      // Swallow any storage errors
    }
  }

  resetError = () => {
    this.setState({ hasError: false, error: undefined })
  }

  render() {
    if (this.state.hasError) {
      // If a custom fallback is provided, still allow it (developer-controlled), but do not show harsh messaging by default.
      if (this.props.fallback) {
        const FallbackComponent = this.props.fallback
        return <FallbackComponent error={this.state.error} resetError={this.resetError} />
      }

      // Soft, neutral placeholder (no alarming text). User either sees an automatic reload or this subtle loader if reload already attempted.
      return (
        <div className="w-full h-screen flex items-center justify-center bg-black text-white">
          <div className="flex flex-col items-center gap-4 opacity-80">
            <div className="animate-spin h-8 w-8 rounded-full border-2 border-white/20 border-t-white/70" aria-label="Loading" />
            <div className="text-sm tracking-wide text-white/60">Restoring content…</div>
            <button
              onClick={this.resetError}
              className="text-xs px-3 py-1 rounded bg-white/10 hover:bg-white/20 transition-colors"
            >Refresh Section</button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
