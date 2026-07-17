import { Component } from 'react';
import { Button } from '../ui/Button.jsx';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  handleReset = () => {
    this.setState({ hasError: false });
    window.location.assign('/');
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-screen items-center justify-center bg-surface-900 px-6 text-white">
          <section className="max-w-md rounded-lg border border-white/10 bg-white/10 p-8 text-center shadow-2xl backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-100">
              Application Error
            </p>
            <h1 className="mt-4 text-3xl font-bold">We hit an unexpected issue.</h1>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Refresh the workspace and try again. If this continues, the error logs will help the
              team diagnose the problem quickly.
            </p>
            <Button className="mt-6" onClick={this.handleReset}>
              Return Home
            </Button>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}
