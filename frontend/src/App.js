import React from "react";
import {BrowserRouter,Routes,Route} from "react-router-dom";
import AddEmployee from "./components/AddEmployee";
import EmployeeList from "./components/EmployeeList";
import EditEmployee from "./components/EditEmployee";
import "./App.css";

function App(){
 return(
 <BrowserRouter>

 <Routes>

 <Route path="/" element={<EmployeeList/>}/>
 <Route path="/add" element={<AddEmployee/>}/>
 <Route path="/edit/:id" element={<EditEmployee/>}/>

 </Routes>

 </BrowserRouter>
 );
}

export default App;