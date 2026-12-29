import { Component } from 'react';

class ClassLifecycleDemo extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
    };
  }

  componentDidMount() {
    this.props.onLog('class', 'componentDidMount() — Component mounted to DOM');
  }

  componentDidUpdate(_prevProps, prevState) {
    if (prevState.count !== this.state.count) {
      this.props.onLog(
        'class',
        `componentDidUpdate() — count changed: ${prevState.count} → ${this.state.count}`
      );
    }
  }

  componentWillUnmount() {
    this.props.onLog('class', 'componentWillUnmount() — Cleaning up before unmount');
  }

  render() {
    return (
      <div className="output-box" style={{ marginTop: '0.8rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>
            <strong>Class Counter:</strong> {this.state.count}
          </span>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => this.setState((prev) => ({ count: prev.count + 1 }))}
          >
            Update State (+1)
          </button>
        </div>
        <p className="muted" style={{ marginTop: '0.45rem' }}>
          Uses <code>componentDidMount</code>, <code>componentDidUpdate</code>, and{' '}
          <code>componentWillUnmount</code>.
        </p>
      </div>
    );
  }
}

export default ClassLifecycleDemo;
