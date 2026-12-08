
import { useState } from 'react';
import './App.css';

const foods = [
  {
    id: 1,
    name: 'Margherita Pizza',
    category: 'Pizza',
    price: 199,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800',
    description: 'Delicious cheese pizza with fresh tomato sauce.'
  },
  {
    id: 2,
    name: 'Cheese Burger',
    category: 'Burger',
    price: 149,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800',
    description: 'Juicy burger with cheese and fresh vegetables.'
  },
  {
    id: 3,
    name: 'Veg Sandwich',
    category: 'Sandwich',
    price: 99,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800',
    description: 'Fresh vegetable sandwich with tasty sauce.'
  },
  {
    id: 4,
    name: 'Paneer Biryani',
    category: 'Biryani',
    price: 219,
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800',
    description: 'Flavorful paneer biryani with Indian spices.'
  },
  {
    id: 5,
    name: 'French Fries',
    category: 'Snacks',
    price: 89,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800',
    description: 'Crispy golden french fries.'
  },
  {
    id: 6,
    name: 'Creamy Pasta',
    category: 'Snacks',
    price: 179,
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800',
    description: 'Creamy pasta with herbs and cheese.'
  }
];

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [page, setPage] = useState('home');

  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    address: ''
  });

  const [lastOrder, setLastOrder] = useState(null);

  const categories = [
    'All',
    'Pizza',
    'Burger',
    'Sandwich',
    'Biryani',
    'Snacks'
  ];

  const filteredFoods = foods.filter((food) => {
    const matchesCategory =
      category === 'All' || food.category === category;

    const matchesSearch =
      food.name.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const addToCart = (food) => {
    setCart((previousCart) => {
      const existing = previousCart.find(
        (item) => item.id === food.id
      );

      if (existing) {
        return previousCart.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...food, quantity: 1 }];
    });
  };

  const changeQuantity = (id, amount) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const goHome = () => {
    setPage('home');
    window.scrollTo(0, 0);
  };

  const openMenu = () => {
    setPage('menu');
    window.scrollTo(0, 0);
  };

  const placeOrder = (event) => {
    event.preventDefault();

    if (cart.length === 0) return;

    setLastOrder({
      ...customer,
      items: cart,
      total: totalPrice,
      orderNumber: 'FD' + Date.now().toString().slice(-6)
    });

    setCart([]);

    setCustomer({
      name: '',
      phone: '',
      address: ''
    });

    setPage('success');
    window.scrollTo(0, 0);
  };

  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">

        <button className="logo" onClick={goHome}>
          Food<span>ie.</span>
        </button>

        <input
          className="search"
          type="text"
          placeholder="Search your favourite food..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage('menu');
          }}
        />

        <div className="nav-actions">
          <button onClick={goHome}>Home</button>

          <button onClick={openMenu}>Menu</button>

          <button
            onClick={() => {
              setPage('cart');
              window.scrollTo(0, 0);
            }}
          >
            🛒 Cart ({totalItems})
          </button>
        </div>

      </nav>

      {/* Home Hero Section */}
      {page === 'home' && (
        <>
          <section className="hero">

            <div className="hero-content">

              <p className="tagline">
                FRESH FOOD • FAST DELIVERY
              </p>

              <h1>
                Delicious Food,<br />
                Delivered To You!
              </h1>

              <p>
                Enjoy your favourite meals made fresh and
                delivered right to your doorstep.
              </p>

              <button
                className="primary-button"
                onClick={openMenu}
              >
                Order Now →
              </button>

            </div>

            <div className="hero-image">
              <img
                src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1000"
                alt="Delicious Pizza"
              />
            </div>

          </section>

          {/* Features */}
          <section className="features">

            <div>
              🚴
              <strong>Fast Delivery</strong>
              <span>Quick doorstep delivery</span>
            </div>

            <div>
              🥗
              <strong>Fresh Food</strong>
              <span>Freshly prepared meals</span>
            </div>

            <div>
              ⭐
              <strong>Best Quality</strong>
              <span>Quality you can taste</span>
            </div>

          </section>
        </>
      )}

      {/* Food Menu */}
      {(page === 'home' || page === 'menu') && (
        <section className="products-section" id="menu">

          <h2>Our Popular Food</h2>

          <p className="subtitle">
            Choose your favourite food and enjoy every bite!
          </p>

          <div className="category-buttons">
            {categories.map((item) => (
              <button
                key={item}
                className={
                  category === item ? 'active-filter' : ''
                }
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="product-grid">

            {filteredFoods.map((food) => (
              <div className="product-card" key={food.id}>

                <img
                  className="product-image"
                  src={food.image}
                  alt={food.name}
                  loading="lazy"
                />

                <p className="category">
                  {food.category}
                </p>

                <h3>{food.name}</h3>

                <p className="description">
                  {food.description}
                </p>

                <div className="product-bottom">

                  <span className="price">
                    ₹{food.price}
                  </span>

                  <button
                    className="add-button"
                    onClick={() => addToCart(food)}
                  >
                    + Add
                  </button>

                </div>

              </div>
            ))}

          </div>

          {filteredFoods.length === 0 && (
            <p className="empty">
              No food items found. Try another search.
            </p>
          )}

        </section>
      )}

      {/* Cart Page */}
      {page === 'cart' && (
        <section className="page-panel">

          <h2>Your Shopping Cart 🛒</h2>

          {cart.length === 0 ? (

            <div className="empty-state">

              <div>🍽️</div>

              <h3>Your cart is empty!</h3>

              <p>Add some delicious food to your cart.</p>

              <button
                className="primary-button"
                onClick={openMenu}
              >
                Explore Menu
              </button>

            </div>

          ) : (

            <>
              <div className="cart-list">

                {cart.map((item) => (
                  <div className="cart-item" key={item.id}>

                    <img
                      src={item.image}
                      alt={item.name}
                    />

                    <div className="cart-product">
                      <h3>{item.name}</h3>
                      <p>₹{item.price} each</p>
                    </div>

                    <div className="quantity-controls">

                      <button
                        onClick={() =>
                          changeQuantity(item.id, -1)
                        }
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() =>
                          changeQuantity(item.id, 1)
                        }
                      >
                        +
                      </button>

                    </div>

                    <strong className="item-price">
                      ₹{item.price * item.quantity}
                    </strong>

                  </div>
                ))}

              </div>

              <div className="cart-summary">

                <h3>Total: ₹{totalPrice}</h3>

                <button
                  className="primary-button"
                  onClick={() => {
                    setPage('checkout');
                    window.scrollTo(0, 0);
                  }}
                >
                  Proceed to Checkout →
                </button>

              </div>
            </>

          )}

        </section>
      )}

      {/* Checkout Page */}
      {page === 'checkout' && (
        <section className="page-panel checkout-panel">

          <h2>Delivery Details 🏠</h2>

          <p className="subtitle">
            Enter your details to place your order.
          </p>

          <form
            className="checkout-form"
            onSubmit={placeOrder}
          >

            <label>
              Full Name

              <input
                type="text"
                required
                value={customer.name}
                onChange={(e) =>
                  setCustomer({
                    ...customer,
                    name: e.target.value
                  })
                }
                placeholder="Enter your name"
              />
            </label>

            <label>
              Mobile Number

              <input
                type="tel"
                required
                pattern="[0-9]{10}"
                value={customer.phone}
                onChange={(e) =>
                  setCustomer({
                    ...customer,
                    phone: e.target.value
                  })
                }
                placeholder="10 digit mobile number"
              />
            </label>

            <label>
              Delivery Address

              <textarea
                required
                value={customer.address}
                onChange={(e) =>
                  setCustomer({
                    ...customer,
                    address: e.target.value
                  })
                }
                placeholder="Enter your full address"
              />

            </label>

            <div className="checkout-total">
              <span>Total Amount</span>
              <strong>₹{totalPrice}</strong>
            </div>

            <p className="demo-note">
              Demo order only. No real payment will be collected.
            </p>

            <button
              className="primary-button"
              type="submit"
            >
              Place Order
            </button>

          </form>

        </section>
      )}

      {/* Order Success */}
      {page === 'success' && lastOrder && (
        <section className="page-panel success-panel">

          <div className="success-icon">✓</div>

          <h2>Order Placed Successfully!</h2>

          <p>
            Thank you, {lastOrder.name}!
            Your delicious food order has been received.
          </p>

          <div className="order-details">

            <p>
              <strong>Order ID:</strong> {lastOrder.orderNumber}
            </p>

            <p>
              <strong>Name:</strong> {lastOrder.name}
            </p>

            <p>
              <strong>Phone:</strong> {lastOrder.phone}
            </p>

            <p>
              <strong>Address:</strong> {lastOrder.address}
            </p>

            <p>
              <strong>Total:</strong> ₹{lastOrder.total}
            </p>

            <h4>Ordered Items:</h4>

            {lastOrder.items.map((item) => (
              <p key={item.id}>
                {item.name} × {item.quantity}
              </p>
            ))}

          </div>

          <button
            className="primary-button"
            onClick={goHome}
          >
            Continue Shopping
          </button>

        </section>
      )}

      {/* Footer */}
      <footer>

        <h3>Food<span>ie.</span></h3>

        <p>
          Good food. Good mood. Delivered with love ❤️
        </p>

        <p>© 2026 Foodie. All rights reserved.</p>

      </footer>

    </div>
  );
}

export default App;
