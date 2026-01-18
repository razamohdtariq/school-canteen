import { useNavigate } from "react-router-dom";

const StudentListItem = ({ student }) => {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/students/${student.id}`);
  };

  return (
    <div className="student-item">
      {/* Student Info */}
      <div>
        <h3 className="student-name">{student.name}</h3>
        <p className="muted">Referral Code: {student.referralCode}</p>
        <p className="student-spent">Total Spent: ₹{student.totalSpent}</p>
      </div>

      {/* Action */}
      <button onClick={handleViewDetails} className="btn btn-primary">
        View Details
      </button>
    </div>
  );
};

export default StudentListItem;
