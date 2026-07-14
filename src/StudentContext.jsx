import { createContext } from "react";
import { useState } from "react";

const StudentArrContext = createContext()

function StudentArrContextProvider({ children }) {
    const [studentList, setStudentList] = useState(
        [
    {
      id: 1,
      name: "Aravind",
      rollNo: "101",
      favourite: false,
    },
    {
      id: 2,
      name: "Vishnu Nandha",
      rollNo: "102",
      favourite: false,
    },
    {
      id: 3,
      name: "Guhan",
      rollNo: "103",
      favourite: false,
    },
    {
      id: 4,
      name: "Arulpriya",
      rollNo: "104",
      favourite: false,
    },
    {
      id: 5,
      name: "Malathi",
      rollNo: "105",
      favourite: false,
    },
    {
      id: 6,
      name: "Sowmiya",
      rollNo: "106",
      favourite: false,
    },
        ])
    
        return(
        <div>
                <StudentArrContext.Provider value={{studentList, setStudentList}}>
                {children}
               </StudentArrContext.Provider>
        
            </div>)

}

export default StudentArrContextProvider
export{StudentArrContext}