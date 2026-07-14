import { useContext } from "react";
import { StudentArrContext } from "../StudentContext";
import Navbar from "../Components/Navbar";
import "../index.css"

function FavouriteStudents() {

  const { studentList, setStudentList } = useContext(StudentArrContext);

  const favouriteStudents = studentList.filter(
    (student) => student.favourite
  );

  function handleRemove(id) {

    const updatedStudents = studentList.map((student) => {

      if (student.id === id) {
        return {
          ...student,
          favourite: false,
        };
      }

      return student;
    });

    setStudentList(updatedStudents);
  }

  return (

    <div>
        <Navbar></Navbar>
      <h1 className="text-3xl font-bold mb-8 py-10 text-center">Favourite Students</h1>
      
      {favouriteStudents.length === 0 ? (
  <h2 className="text-gray-500 text-center">
    No favourite students added yet.
  </h2>
) : (

  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 p-5">

    {favouriteStudents.map((student) => (

      <div
        key={student.id}
        className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 border border-black"
      >

        <h2 className="text-2xl font-bold">
          {student.name}
        </h2>

        <p className="text-gray-500 mt-2">
          Roll No : {student.rollNo}
        </p>

        <button
          onClick={() => handleRemove(student.id)}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg mt-4"
        >
          Remove
        </button>

      </div>

    ))}

  </div>

)}
</div>)}

export default FavouriteStudents