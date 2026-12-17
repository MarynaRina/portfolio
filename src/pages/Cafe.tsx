import { useState } from 'react'
import { asset } from '../assets'
import { DemoBar } from '../components/DemoBar'

type Category = 'coffee' | 'breakfast' | 'dessert'

type MenuItem = { id: number; category: Category; photo: string; title: string; description: string; price: number }

const categories: { id: Category; label: string }[] = [
  { id: 'coffee', label: 'Coffee' },
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'dessert', label: 'Desserts' },
]

const menu: MenuItem[] = [
  { id: 1, category: 'coffee', photo: 'espresso', title: 'Espresso', description: 'Brazil, notes of hazelnut and cocoa', price: 11 },
  { id: 2, category: 'coffee', photo: 'flat-white', title: 'Flat white', description: 'Double espresso with silky milk', price: 18 },
  { id: 3, category: 'coffee', photo: 'matcha', title: 'Matcha latte', description: 'Ceremonial matcha with oat milk', price: 21 },
  { id: 4, category: 'coffee', photo: 'iced-latte', title: 'Iced latte', description: 'Cold espresso, milk and ice', price: 19 },
  { id: 5, category: 'breakfast', photo: 'avocado-toast', title: 'Avocado toast', description: 'Sourdough, avocado, fried egg', price: 34 },
  { id: 6, category: 'breakfast', photo: 'shakshuka', title: 'Shakshuka', description: 'Eggs baked in tomatoes, pepper and feta', price: 32 },
  { id: 7, category: 'breakfast', photo: 'pancakes', title: 'Pancakes', description: 'Banana, maple syrup, fresh mint', price: 29 },
  { id: 8, category: 'dessert', photo: 'cheesecake', title: 'Blueberry cheesecake', description: 'Baked fresh every morning', price: 24 },
  { id: 9, category: 'dessert', photo: 'croissant', title: 'Butter croissant', description: 'Flaky, golden, still warm', price: 14 },
  { id: 10, category: 'dessert', photo: 'cookie', title: 'Chocolate cookie', description: 'Dark chocolate and sea salt', price: 12 },
]

export function Cafe() {
  const [category, setCategory] = useState<Category>('coffee')
  const [quantities, setQuantities] = useState<Record<number, number>>({})
  const [ordered, setOrdered] = useState(false)

  const lines = menu
    .map((item) => ({ item, quantity: quantities[item.id] ?? 0 }))
    .filter((line) => line.quantity > 0)
  const count = lines.reduce((sum, line) => sum + line.quantity, 0)
  const total = lines.reduce((sum, line) => sum + line.quantity * line.item.price, 0)

  const change = (item: MenuItem, delta: number) =>
    setQuantities((current) => ({
      ...current,
      [item.id]: Math.min(99, Math.max(0, (current[item.id] ?? 0) + delta)),
    }))

  const reset = () => {
    setQuantities({})
    setCategory('coffee')
    setOrdered(false)
  }

  return (
    <>
      <DemoBar />
      <div className="cafe" lang="en">
        <header
          className="cafe-hero"
          style={{
            backgroundImage: `linear-gradient(rgb(20 42 31 / 0.6), rgb(20 42 31 / 0.82)), url(${asset('photos/cafe-hero.jpg')})`,
          }}
        >
          <span className="cafe-logo">ziarno.</span>
          <h1>
            Coffee worth <em>coming back for.</em>
          </h1>
          <span className="cafe-table">You are at table 4</span>
        </header>

        {ordered ? (
          <div className="cafe-receipt">
            <span className="cafe-receipt-icon">✓</span>
            <h2>Order received</h2>
            <p className="cafe-receipt-sub">Table 4 · we will bring it to you</p>
            {lines.map((line) => (
              <div key={line.item.id} className="cafe-receipt-line">
                <span>
                  {line.quantity} × {line.item.title}
                </span>
                <span>{line.quantity * line.item.price} zł</span>
              </div>
            ))}
            <div className="cafe-receipt-line total">
              <span>Total</span>
              <span>{total} zł</span>
            </div>
            <p className="cafe-note">
              This is a demo. In a real café the order would appear on the barista’s tablet.
            </p>
            <button className="cafe-button" onClick={reset}>
              New order
            </button>
          </div>
        ) : (
          <div className="cafe-body">
            <div className="cafe-main">
              <div className="cafe-tabs">
                {categories.map((option) => (
                  <button
                    key={option.id}
                    className={option.id === category ? 'active' : ''}
                    onClick={() => setCategory(option.id)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
              <div className="cafe-menu">
                {menu
                  .filter((item) => item.category === category)
                  .map((item) => {
                    const quantity = quantities[item.id] ?? 0
                    return (
                      <div key={item.id} className="cafe-item">
                        <img src={asset(`photos/${item.photo}.jpg`)} alt={item.title} loading="lazy" />
                        <div className="cafe-item-info">
                          <span className="cafe-item-title">{item.title}</span>
                          <span className="cafe-item-description">{item.description}</span>
                          <span className="cafe-item-price">{item.price} zł</span>
                        </div>
                        <div className="cafe-stepper">
                          {quantity > 0 && (
                            <>
                              <button aria-label="Remove one" onClick={() => change(item, -1)}>
                                −
                              </button>
                              <span>{quantity}</span>
                            </>
                          )}
                          <button className="plus" aria-label="Add one" onClick={() => change(item, 1)}>
                            +
                          </button>
                        </div>
                      </div>
                    )
                  })}
              </div>
            </div>

            <aside className="cafe-order">
              <h2>Your order</h2>
              {lines.length === 0 ? (
                <p className="cafe-empty">Nothing here yet. Add something tasty from the menu.</p>
              ) : (
                lines.map((line) => (
                  <div key={line.item.id} className="cafe-order-line">
                    <span>
                      {line.quantity} × {line.item.title}
                    </span>
                    <span>{line.quantity * line.item.price} zł</span>
                  </div>
                ))
              )}
              <div className="cafe-order-total">
                <span>Total</span>
                <span>{total} zł</span>
              </div>
              <button className="cafe-button" disabled={count === 0} onClick={() => setOrdered(true)}>
                Place order
              </button>
            </aside>

            {count > 0 && (
              <div className="cafe-cart">
                <span className="cafe-cart-count">{count}</span>
                <span className="cafe-cart-total">Total: {total} zł</span>
                <button onClick={() => setOrdered(true)}>Place order</button>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  )
}
