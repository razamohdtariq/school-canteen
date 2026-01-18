import { useQuery } from "@tanstack/react-query";
import { getStudents } from "../../services/api";
import StudentListItem from "../../components/StudentListItem";
import Loader from "../../components/Loader";

const StudentsPage = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["students"],
    queryFn: getStudents,
  });

  if (isLoading) return <Loader text="Fetching students..." />;

  if (error) return <p className="error-text">Error loading students</p>;

  const students = data?.data || [];

  return (
    <div className="stack">
      {students.length === 0 ? (
        <p className="muted">No students found</p>
      ) : (
        students.map((student) => (
          <StudentListItem key={student.id} student={student} />
        ))
      )}
    </div>
  );
};

export default StudentsPage;
