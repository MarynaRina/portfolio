import { useGo } from '../navigation'

export function DemoBar() {
  const go = useGo()
  return (
    <div className="demo-bar">
      <button className="demo-bar-back" onClick={() => go('home', 'work')}>
        ← Back to portfolio
      </button>
      <span className="demo-bar-badge">Demo project · fictional business</span>
      <button className="demo-bar-cta" onClick={() => go('home', 'contact')}>
        I want one like this
      </button>
    </div>
  )
}
