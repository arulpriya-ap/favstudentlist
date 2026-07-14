import StudentList from "./Pages/StudentsList"
import FavouriteStudents from "./Pages/FavStudent"
import {BrowserRouter, Routes, Route} from "react-router-dom"


function App(){
  return(<div>
   <BrowserRouter>
   <Routes>
  
    <Route path="/" element={<StudentList></StudentList>}></Route>
    <Route path="/favstudent" element={<FavouriteStudents></FavouriteStudents>}></Route>

    </Routes>
    </BrowserRouter>
  </div>)
}

export default App