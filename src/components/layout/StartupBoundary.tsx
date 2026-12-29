import { Component, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';

export class StartupBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return <main className="page stack" role="alert">
      <h1>Unable to open kxm</h1>
      <p>Reload the development preview to try again. No real booking or payment was processed.</p>
      <Button onClick={() => window.location.reload()}>Reload kxm</Button>
    </main>;
  }
}
