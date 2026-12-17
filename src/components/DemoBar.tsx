import { copy } from '../content/copy'
import { useApp } from '../navigation'

export function DemoBar() {
  const { go, t } = useApp()
  return (
    <div className="demo-bar">
      <button className="demo-bar-back" onClick={() => go('home', 'work')}>
        {t(copy.demoBack)}
      </button>
      <span className="demo-bar-badge">{t(copy.demoBadge)}</span>
      <button className="demo-bar-cta" onClick={() => go('home', 'contact')}>
        {t(copy.demoCta)}
      </button>
    </div>
  )
}
