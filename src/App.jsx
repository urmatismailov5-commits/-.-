import { useState } from 'react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
import Cart from './components/Cart';
import './App.css';

const products = [
  {
    id: 1,
    title: 'Беспроводные наушники Pro',
    category: 'Аудио',
    price: 4990,
    oldPrice: 6790,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqgLTYggml2c3T3f7tEbdmJsRMw4aE-NrIgEiCJvXR5X8WPK7QSVPjX30&s=1024',
    badge: { text: 'Скидка', variant: 'sale' },
    inStock: true,
  },
  {
    id: 2,
    title: 'Механическая клавиатура Lunasy',
    category: 'Периферия',
    price: 13999,
    image: 'https://basket-25.wbbasket.ru/vol4542/part454230/454230675/images/big/1.webp?picsUpdate=0',
    badge: { text: 'Лимитированная версия', variant: 'new' },
    inStock: true,
  },
  {
    id: 3,
    title: 'Умные часы Sport X',
    category: 'Гаджеты',
    price: 21999,
    image: 'https://basket-12.wbbasket.ru/vol1780/part178006/178006870/images/big/1.webp?picsUpdate=0',
    badge: { text: 'Хит', variant: 'hit' },
    inStock: true,
  },
  {
    id: 4,
    title: 'Беспроводная мышь',
    category: 'Периферия',
    price: 2400,
    image: 'https://img5.lalafo.com/i/posters/api/0f/39/f2/v-nalicii-besprovodnaa-myska-s-bluetooth-id-98143633-811111783.jpeg',
    inStock: true,
  },
  {
    id: 5,
    title: 'Беспроводная колонка JBL',
    category: 'Аудио',
    price: 7590,
    oldPrice: 14500,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7RVe-3No7hQGkOB1KaQJI2glgOUjrpR4Z4olBbwpJhQ&s=1024',
    badge: { text: 'Скидка', variant: 'sale' },
    inStock: true,
  }
];

function App() {
  const [cart, setCart] = useState([]);

  function handleAddToCart(product) {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }

  function handleIncrease(id) {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  function handleDecrease(id) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function handleRemove(id) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  function handleClearCart() {
    setCart([]);
  }

  return (
    <div className="page">
      <Header
        storeName="Sad1kStore"
        subtitle="Каталог современной электроники"
      />

      <main className="main container">
        <h2 className="section-title">Наш каталог</h2>

        <div className="catalog-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              title={product.title}
              category={product.category}
              price={product.price}
              oldPrice={product.oldPrice}
              image={product.image}
              badge={product.badge}
              inStock={product.inStock}
              onAddToCart={() => handleAddToCart(product)}
            />
          ))}
        </div>

        <Cart
          items={cart}
          onIncrease={handleIncrease}
          onDecrease={handleDecrease}
          onRemove={handleRemove}
          onClear={handleClearCart}
        />
      </main>

      <Footer storeName="Sad1kStore" />
    </div>
  );
}

export default App;