import { AppContext, useNavigation } from './navigation'
import { Barber } from './pages/Barber'
import { Cafe } from './pages/Cafe'
import { Home } from './pages/Home'
import { Salon } from './pages/Salon'

const screens = { home: Home, salon: Salon, barber: Barber, cafe: Cafe }

export function App() {
  const { page, language, go, setLanguage } = useNavigation()
  const Screen = screens[page]
  return (
    <AppContext.Provider value={{ language, go, setLanguage }}>
      <Screen />
    </AppContext.Provider>
  )
}
