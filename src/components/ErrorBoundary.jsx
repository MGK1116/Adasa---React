import { Component } from "react";


export default class ErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error, info) { console.error("App crashed:", error, info.componentStack); }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div dir="ltr" style={{ padding: 24, color: "#fff", fontFamily: "monospace", whiteSpace: "pre-wrap" }}>
        <h2 style={{ color: "#ff6b00" }}>Something crashed</h2>
        <p>{String(this.state.error?.message || this.state.error)}</p>
        <p style={{ color: "#888" }}>{this.state.error?.stack}</p>
      </div>
    );
  }
}
