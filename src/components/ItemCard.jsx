import { Link } from "react-router-dom";

function ItemCard({ item, onDelete }) {

  const discount = item.discountPercentage || 0; // default to 0 if not provided. Arosha.I

  return (
    <div className="card">
      <img
        src={item.imageUrl || "https://via.placeholder.com/400x220?text=Item"}
        alt={item.name}
        className="card-image"
      />
      <h3>{item.name}</h3>
      <p><strong>Category:</strong> {item.category}</p>
      <p><strong>Price:</strong> ${item.price}</p>
      <p>{item.description}</p>
      {discount > 0 && (
        <p><strong>Discount:</strong> {discount}%</p>
      )}

      <div className="card-actions">
        <Link className="btn secondary" to={`/edit-item/${item._id}`}>Edit</Link>
        <button className="btn danger" onClick={() => onDelete(item._id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default ItemCard;