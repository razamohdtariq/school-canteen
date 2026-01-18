// src/features/orders/OrderForm.jsx

import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { placeOrder } from "./ordersSlice";

const OrderForm = ({ snack, students, onSuccess }) => {
  const { register, handleSubmit, reset } = useForm();
  const dispatch = useDispatch();

  const onSubmit = async (data) => {
    const order = {
      snackId: snack.id,
      studentId: data.studentId,
      quantity: Number(data.quantity),
      amount: snack.price * Number(data.quantity),
    };

    try {
      await dispatch(placeOrder(order)).unwrap();
      reset();
      if (onSuccess) onSuccess();
      alert("Order placed successfully!");
    } catch (err) {
      alert(`Failed to place order: ${err?.message || err}`);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="form">
      {/* Student Select */}
      <select
        {...register("studentId", { required: true })}
        className="form-control"
      >
        <option value="">Select Student</option>
        {students.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name}
          </option>
        ))}
      </select>

      {/* Quantity */}
      <input
        type="number"
        min="1"
        max="5"
        {...register("quantity", { required: true })}
        className="form-control"
        placeholder="Quantity (1-5)"
      />

      {/* Submit */}
      <button type="submit" className="btn btn-primary btn-block">
        Place Order
      </button>
    </form>
  );
};

export default OrderForm;
