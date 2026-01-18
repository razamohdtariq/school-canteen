const SnackCard = ({ snack, onOrder }) => {
  return (
    <div className="card snack-card">
      <h3 className="font-bold">{snack.name}</h3>
      <p>₹{snack.price}</p>
      <p>Orders: {snack.ordersCount}</p>

      <button onClick={() => onOrder(snack)} className="btn btn-primary small">
        Order
      </button>
    </div>
  );
};

export default SnackCard;
