import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
} from "react-router-dom";
import SnacksPage from "./features/snacks/SnacksPage";
import StudentsPage from "./features/students/StudentsPage";
import StudentDetail from "./features/students/StudentDetail";
import CreateStudent from "./features/students/CreateStudent";

const App = () => {
  return (
    <Router>
      {/* Navbar */}
      <nav className="navbar">
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Snacks
        </NavLink>
        <NavLink
          to="/students"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Students
        </NavLink>
        <NavLink
          to="/create-student"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Create Student
        </NavLink>
      </nav>

      {/* Pages */}
      <div className="page">
        <Routes>
          <Route path="/" element={<SnacksPage />} />
          <Route path="/students" element={<StudentsPage />} />
          <Route path="/students/:id" element={<StudentDetail />} />
          <Route path="/create-student" element={<CreateStudent />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
