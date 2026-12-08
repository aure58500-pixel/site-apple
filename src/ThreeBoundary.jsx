import { Component } from 'react'

export default class ThreeBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    console.warn('The interactive 3D scene could not load.', error)
  }

  render() {
    if (this.state.failed) return this.props.fallback
    return this.props.children
  }
}
