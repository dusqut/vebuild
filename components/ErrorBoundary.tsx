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
    }
  }

  resetError = () => {
    this.setState({ hasError: false, error: undefined })
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        const FallbackComponent = this.props.fallback
        return <FallbackComponent error={this.state.error} resetError={this.resetError} />
      }

      return (
        <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-gray-900 to-black flex items-center justify-center">
          <div className="text-center text-white p-8">
            <h2 className="text-2xl font-serif mb-4">Something went wrong</h2>
            <p className="text-lg mb-6">
              {this.state.error?.message || 'An unexpected error occurred'}
            </p>
            <button 
              onClick={this.resetError}
              className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded transition-colors mr-4"
            >
              Try Again
            </button>
            <button 
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded transition-colors"
            >
              Reload Page
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
