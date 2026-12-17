import { NavigationContext, useNavigation } from './navigation'
import { Barber } from './pages/Barber'
import { Cafe } from './pages/Cafe'
import { Home } from './pages/Home'
import { Salon } from './pages/Salon'

const screens = { home: Home, salon: Salon, barber: Barber, cafe: Cafe }

export function App() {
  const { page, go } = useNavigation()
  const Screen = screens[page]
  return (
    <NavigationContext.Provider value={go}>
      <Screen />
    </NavigationContext.Provider>
  )
}
