// src/features/students/StudentDetail.jsx

import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getStudentById, getSnacks } from "../../services/api";
import Loader from "../../components/Loader";
import OrderForm from "../orders/OrderForm";

const StudentDetail = () => {
  const { id } = useParams();

  // Fetch student details
  const {
    data: studentRes,
    isLoading: studentLoading,
    error: studentError,
  } = useQuery({
    queryKey: ["student", id],
    queryFn: () => getStudentById(id),
  });

  // Fetch snacks (for new order)
  const { data: snacksRes } = useQuery({
    queryKey: ["snacks"],
    queryFn: getSnacks,
  });

  // Get orders from localStorage (mock persistence)
  const orders =
    JSON.parse(localStorage.getItem("orders"))?.filter(
      (order) => String(order.studentId) === String(id),
    ) || [];

  if (studentLoading) return <Loader text="Loading student details..." />;

  if (studentError) return <p className="error-text">Error loading student</p>;

  const student = studentRes.data;

  // compute total spent from persisted orders for consistency
  const persistedOrders = JSON.parse(localStorage.getItem("orders")) || [];
  const myOrders = persistedOrders.filter(
    (o) => String(o.studentId) === String(id),
  );
  const computedTotal = myOrders.reduce(
    (sum, o) => sum + Number(o.amount || 0),
    0,
  );

  return (
    <div className="container page">
      {/* Student Info */}
      <div className="card mb-6">
        <h2 className="student-name">{student.name}</h2>
        <p className="muted">Referral Code: {student.referralCode}</p>
        <p className="student-spent">
          Total Spent: ₹{computedTotal || student.totalSpent}
        </p>
      </div>

      {/* Orders List */}
      <div className="mb-6">
        <h3 className="section-title">Past Orders</h3>

        {orders.length === 0 ? (
          <p className="muted">No orders yet</p>
        ) : (
          <div className="stack small">
            {orders.map((order, index) => (
              <div key={index} className="order-row">
                <div>
                  <p className="font-medium">Snack ID: {order.snackId}</p>
                  <p>Quantity: {order.quantity}</p>
                </div>
                <p className="font-semibold">₹{order.amount}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Place New Order */}
      <div className="card">
        <h3 className="section-title">Place New Order</h3>

        {snacksRes?.data?.length > 0 && (
          <OrderForm snack={snacksRes.data[0]} students={[student]} />
        )}
      </div>
    </div>
  );
};

export default StudentDetail;
