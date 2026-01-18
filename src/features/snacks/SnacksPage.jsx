import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getSnacks, getStudents } from "../../services/api";
import SnackCard from "../../components/SnackCard";
import Loader from "../../components/Loader";
import OrderForm from "../orders/OrderForm";

const SnacksPage = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["snacks"],
    queryFn: getSnacks,
  });

  // fetch students for ordering
  const { data: studentsRes } = useQuery({
    queryKey: ["students"],
    queryFn: getStudents,
  });

  const [selectedSnack, setSelectedSnack] = useState(null);

  const openOrder = (snack) => setSelectedSnack(snack);
  const closeOrder = () => setSelectedSnack(null);

  //  Loader here
  if (isLoading) return <Loader text="Loading snacks..." />;

  //  Error handling
  if (error) return <p className="error-text">Error loading snacks</p>;

  return (
    <>
      <div className="grid-snacks">
        {data.data.map((snack) => (
          <SnackCard
            key={snack.id}
            snack={snack}
            onOrder={() => openOrder(snack)}
          />
        ))}
      </div>

      {/* Simple modal for ordering */}
      {selectedSnack && (
        <div className="modal">
          <div className="modal-body card">
            <button
              className="modal-close"
              onClick={closeOrder}
              aria-label="Close"
            >
              ×
            </button>
            <h3 className="section-title">Order: {selectedSnack.name}</h3>
            <OrderForm
              snack={selectedSnack}
              students={studentsRes?.data || []}
              onSuccess={closeOrder}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default SnacksPage;
