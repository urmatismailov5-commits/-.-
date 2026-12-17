function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  const numericPrice = Number(item.price) || 0;
  const totalPrice = numericPrice * item.quantity;

  return (
    <div className="flex items-start flex-col gap-2">
      <h3>{item.title}</h3>
      <h4>Название товара</h4>
      <p>Цена: {numericPrice} Сом</p>
      <p>Количество: {item.quantity}</p>
      <p>Общая стоимость: {totalPrice} Сом</p>

      <div className="cart-item-actions">
        <button
          type="button"
          className="cart-qty-btn cart-qty-btn--minus"
          onClick={() => onDecrease(item.id)}
          aria-label="Уменьшить количество"
        >
          −
        </button>

        <button
          type="button"
          className="cart-qty-btn cart-qty-btn--plus"
          onClick={() => onIncrease(item.id)}
          aria-label="Увеличить количество"
        >
          +
        </button>

        <button
          type="button"
          className="cart-remove-btn"
          onClick={() => onRemove(item.id)}
        >
          Удалить
        </button>
      </div>
    </div>
  );
}

export default CartItem;