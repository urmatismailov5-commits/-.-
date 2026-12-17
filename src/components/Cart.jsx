import CartItem from './CartItem';

function Cart({ items, onIncrease, onDecrease, onRemove, onClear }) {
  const totalCount = items.reduce(
    (sum, item) => sum + (Number(item.quantity) || 0),
    0
  );

  const totalSum = items.reduce(
    (sum, item) =>
      sum + (Number(item.price) || 0) * (Number(item.quantity) || 0),
    0
  );

  return (
    <section className="cart-section">
      <div className="cart-header">
        <h2 className="section-title">Корзина ({totalCount})</h2>

        {items.length > 0 && (
          <button
            type="button"
            className="cart-clear-btn"
            onClick={onClear}
          >
            Очистить корзину
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <p className="cart-empty">
          Корзина пока пуста — добавьте товар из каталога.
        </p>
      ) : (
        <div className="cart-content">
          <div className="cart-list">
            {items.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onIncrease={onIncrease}
                onDecrease={onDecrease}
                onRemove={onRemove}
              />
            ))}
          </div>

          <div className="cart-summary">
            <p>Товаров в корзине: {totalCount} шт.</p>
            <p>
              <strong>Итого: {totalSum} Сом</strong>
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

export default Cart;