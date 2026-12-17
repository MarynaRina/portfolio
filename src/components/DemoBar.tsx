import { l, languageLabels, languages } from '../i18n'
import { useApp } from '../navigation'

export function LanguageSwitch() {
  const { language, setLanguage } = useApp()
  return (
    <div className="language-switch">
      {languages.map((option) => (
        <button
          key={option}
          className={option === language ? 'active' : ''}
          onClick={() => setLanguage(option)}
        >
          {languageLabels[option]}
        </button>
      ))}
    </div>
  )
}

export function DemoBar() {
  const { go, t } = useApp()
  return (
    <div className="demo-bar">
      <button className="demo-bar-back" onClick={() => go('home', 'demos')}>
        {t(l('← Портфоліо', '← Portfolio'))}
      </button>
      <span className="demo-bar-badge">{t(l('Демо-проєкт', 'Projekt demo'))}</span>
      <LanguageSwitch />
      <button className="demo-bar-cta" onClick={() => go('home', 'contact')}>
        {t(l('Хочу такий', 'Chcę taki'))}
      </button>
    </div>
  )
}
