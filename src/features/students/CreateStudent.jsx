import { useForm } from "react-hook-form";
import { createStudent } from "../../services/api";

const CreateStudent = () => {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = async (data) => {
    const student = {
      ...data,
      referralCode: "REF" + Math.floor(Math.random() * 10000),
      totalSpent: 0,
    };
    await createStudent(student);
    reset();
    alert("Student created!");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="form">
      <input
        {...register("name", { required: true })}
        placeholder="Student Name"
        className="form-control"
      />

      <button className="btn btn-success btn-block">Create Student</button>
    </form>
  );
};

export default CreateStudent;
