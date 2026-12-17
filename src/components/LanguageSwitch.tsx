import { languageLabels, languages } from '../language'
import { useApp } from '../navigation'

export function LanguageSwitch() {
  const { language, setLanguage } = useApp()
  return (
    <div className="language-switch" role="group" aria-label="Language">
      {languages.map((option) => (
        <button
          key={option}
          className={option === language ? 'active' : ''}
          aria-pressed={option === language}
          onClick={() => setLanguage(option)}
        >
          {languageLabels[option]}
        </button>
      ))}
    </div>
  )
}
