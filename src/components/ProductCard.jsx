import Badge from './Badge';
import Button from './Button';

function ProductCard({
  title,
  category,
  price,
  oldPrice,
  image,
  badge,
  inStock = true,
  onAddToCart,
}) {
  return (
    <article className="product-card">
      <div className="product-card__image-wrap">
        <img src={image} alt={title} className="product-card__image" />
        {badge && <Badge text={badge.text} variant={badge.variant} />}
      </div>

      <div className="product-card__body">
        <span className="product-card__category">{category}</span>
        <h3 className="product-card__title">{title}</h3>

        <div className="product-card__prices">
          <span className="product-card__price">{price} ₽</span>
          {oldPrice && (
            <span className="product-card__old-price">{oldPrice} ₽</span>
          )}
        </div>

        <Button
          variant={inStock ? 'primary' : 'secondary'}
          disabled={!inStock}
          onClick={onAddToCart}
        >
          {inStock ? 'В корзину' : 'Нет в наличии'}
        </Button>
      </div>
    </article>
  );
}

export default ProductCard;