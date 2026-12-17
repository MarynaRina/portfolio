import { useState } from 'react'
import { DemoBar } from '../components/DemoBar'
import { l, type Localized } from '../i18n'
import { useApp } from '../navigation'

type Category = 'coffee' | 'breakfast' | 'dessert'

type MenuItem = { category: Category; icon: string; title: Localized; description: Localized; price: number }

const categories: Record<Category, Localized> = {
  coffee: l('Кава', 'Kawa'),
  breakfast: l('Сніданки', 'Śniadania'),
  dessert: l('Десерти', 'Desery'),
}

const menu: MenuItem[] = [
  { category: 'coffee', icon: '☕', title: l('Еспресо', 'Espresso'), description: l('Бразилія, горіх і какао', 'Brazylia, orzech i kakao'), price: 11 },
  { category: 'coffee', icon: '🥛', title: l('Флет вайт', 'Flat white'), description: l('Подвійний еспресо, шовкове молоко', 'Podwójne espresso, aksamitne mleko'), price: 18 },
  { category: 'coffee', icon: '🌿', title: l('Матча лате', 'Matcha latte'), description: l('На вівсяному молоці', 'Na mleku owsianym'), price: 21 },
  { category: 'coffee', icon: '🧊', title: l('Еспресо-тонік', 'Espresso tonic'), description: l('Тонік, лід, апельсин', 'Tonik, lód, pomarańcza'), price: 19 },
  { category: 'breakfast', icon: '🥑', title: l('Тост з авокадо', 'Tost z awokado'), description: l('Хліб на заквасці, яйце пашот', 'Chleb na zakwasie, jajko w koszulce'), price: 34 },
  { category: 'breakfast', icon: '🍳', title: l('Шакшука', 'Szakszuka'), description: l('Томати, перець, фета', 'Pomidory, papryka, feta'), price: 32 },
  { category: 'breakfast', icon: '🥣', title: l('Гранола', 'Granola'), description: l('Йогурт, ягоди, мед', 'Jogurt, owoce, miód'), price: 26 },
  { category: 'dessert', icon: '🍰', title: l('Баскський чизкейк', 'Sernik baskijski'), description: l('Печемо щоранку', 'Pieczony każdego ranka'), price: 24 },
  { category: 'dessert', icon: '🥐', title: l('Круасан', 'Croissant'), description: l('На маслі', 'Maślany'), price: 14 },
  { category: 'dessert', icon: '🍪', title: l('Печиво з шоколадом', 'Ciastko z czekoladą'), description: l('Темний шоколад, морська сіль', 'Gorzka czekolada, sól morska'), price: 12 },
]

export function Cafe() {
  const { t } = useApp()
  const [category, setCategory] = useState<Category>('coffee')
  const [quantities, setQuantities] = useState<Record<string, number>>({})
  const [ordered, setOrdered] = useState(false)

  const lines = menu
    .map((item) => ({ item, quantity: quantities[item.title.uk] ?? 0 }))
    .filter((line) => line.quantity > 0)
  const count = lines.reduce((sum, line) => sum + line.quantity, 0)
  const total = lines.reduce((sum, line) => sum + line.quantity * line.item.price, 0)

  const change = (item: MenuItem, delta: number) =>
    setQuantities((current) => ({
      ...current,
      [item.title.uk]: Math.min(99, Math.max(0, (current[item.title.uk] ?? 0) + delta)),
    }))

  const reset = () => {
    setQuantities({})
    setCategory('coffee')
    setOrdered(false)
  }

  return (
    <>
      <DemoBar />
      <div className="cafe">
        <section className="cafe-hero">
          <span className="cafe-logo">ziarno.</span>
          <h1>{t(l('Кава, по яку повертаються', 'Kawa, do której się wraca'))}</h1>
          <p>{t(l('Ви за столиком №4. Замовляйте з телефона, ми принесемо.', 'Siedzisz przy stoliku nr 4. Zamów z telefonu, przyniesiemy.'))}</p>
        </section>

        {ordered ? (
          <div className="cafe-receipt">
            <span className="cafe-receipt-icon">✓</span>
            <h3>{t(l('Замовлення прийнято', 'Zamówienie przyjęte'))}</h3>
            {lines.map((line) => (
              <div key={line.item.title.uk} className="cafe-receipt-line">
                <span>
                  {line.quantity} × {t(line.item.title)}
                </span>
                <span>{line.quantity * line.item.price} zł</span>
              </div>
            ))}
            <div className="cafe-receipt-line total">
              <span>{t(l('Разом', 'Razem'))}</span>
              <span>{total} zł</span>
            </div>
            <p className="cafe-note">
              {t(l('Це демо. У справжній кав’ярні замовлення з’явилось би в бариста на планшеті.', 'To demo. W prawdziwej kawiarni zamówienie pojawiłoby się u baristy na tablecie.'))}
            </p>
            <button className="cafe-button" onClick={reset}>
              {t(l('Нове замовлення', 'Nowe zamówienie'))}
            </button>
          </div>
        ) : (
          <>
            <div className="cafe-tabs">
              {(Object.keys(categories) as Category[]).map((option) => (
                <button key={option} className={option === category ? 'active' : ''} onClick={() => setCategory(option)}>
                  {t(categories[option])}
                </button>
              ))}
            </div>
            <div className="cafe-menu">
              {menu
                .filter((item) => item.category === category)
                .map((item) => {
                  const quantity = quantities[item.title.uk] ?? 0
                  return (
                    <div key={item.title.uk} className="cafe-item">
                      <span className="cafe-item-icon">{item.icon}</span>
                      <div className="cafe-item-info">
                        <span className="cafe-item-title">{t(item.title)}</span>
                        <span className="cafe-item-description">{t(item.description)}</span>
                        <span className="cafe-item-price">{item.price} zł</span>
                      </div>
                      <div className="cafe-stepper">
                        {quantity > 0 && (
                          <>
                            <button aria-label="−" onClick={() => change(item, -1)}>−</button>
                            <span>{quantity}</span>
                          </>
                        )}
                        <button className="plus" aria-label="+" onClick={() => change(item, 1)}>+</button>
                      </div>
                    </div>
                  )
                })}
            </div>
            {count > 0 && (
              <div className="cafe-cart">
                <span className="cafe-cart-count">{count}</span>
                <span className="cafe-cart-total">{t(l(`Разом: ${total} zł`, `Razem: ${total} zł`))}</span>
                <button onClick={() => setOrdered(true)}>{t(l('Замовити', 'Zamów'))}</button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  )
}
