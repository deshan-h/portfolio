import { Component } from 'react';

/**
 * Catches rendering errors in child subtrees (such as lazy-loaded modals)
 * so the rest of the portfolio stays interactive.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="p-6 text-center text-sm text-slate-300 bg-[#151c28] border border-slate-800 rounded-2xl">
            Something went wrong while rendering this view. Please refresh the page.
          </div>
        )
      );
    }
    return this.props.children;
  }
}
