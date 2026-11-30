'use client';

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ExperienceErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ExperienceErrorBoundary caught an error:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="flex h-screen w-screen flex-col items-center justify-center bg-[#07080D] p-6 text-center text-white">
          <div className="mb-4 rounded-full bg-red-950/40 p-4 border border-red-500/20 text-red-400">
            <AlertCircle className="h-10 w-10 animate-pulse" />
          </div>
          <h2 className="mb-2 text-2xl font-semibold tracking-wide text-[#F3E5AB]">
            Experience Interrupted
          </h2>
          <p className="max-w-md text-sm text-neutral-400 mb-6">
            A visual or shader process encountered an unexpected issue: {this.state.error?.message || 'Unknown error'}
          </p>
          <button
            onClick={this.handleReset}
            className="flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-5 py-2.5 text-sm font-medium text-[#F3E5AB] backdrop-blur-md transition-all hover:bg-[#D4AF37]/20"
          >
            <RotateCcw className="h-4 w-4" />
            Restart Scene
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
