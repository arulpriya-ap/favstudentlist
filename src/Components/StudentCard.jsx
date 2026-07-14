import { useContext } from "react";
import { StudentArrContext } from "../StudentContext";

function StudentCard() {

  const { studentList, setStudentList } = useContext(StudentArrContext);

  function handleFavourite(id) {

    const updatedStudents = studentList.map((student) => {

      if (student.id === id) {
        return {
          ...student,
          favourite: true,
        };
      }

      return student;
    });

    setStudentList(updatedStudents);
  }

  return (

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

      {studentList.map((student) => (

        <div
          key={student.id}
          className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 border border-black m-5"
        >

          <h2 className="text-2xl font-bold">{student.name}</h2>

          <p className="text-gray-500 mt-2">Roll No : {student.rollNo}</p>

          <button onClick={() => handleFavourite(student.id)} disabled={student.favourite}

            className={`w-full mt-6 py-2 rounded-lg font-semibold

            ${student.favourite ? "bg-gray-400 cursor-not-allowed text-white": "bg-green-500 hover:bg-green-800 text-white"
            }
            `}
          >

            {student.favourite
              ? "Added to Favourite"
              : "Add to Favourite"}

          </button>

        </div>

      ))}

    </div>
  );
}

export default StudentCard;