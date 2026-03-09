import React,{useState} from "react";
import api from "../api";
import {useNavigate} from "react-router-dom";

function AddEmployee(){

const [employee,setEmployee]=useState({
name:"",
role:"",
salary:"",
department:""
});

const navigate = useNavigate();

const handleChange=(e)=>{
setEmployee({...employee,[e.target.name]:e.target.value});
};

const handleSubmit=async(e)=>{
e.preventDefault();
await api.post("/employees",employee);
navigate("/");
};

return(

<div className="container mt-4">

<h2>Add Employee</h2>

<form onSubmit={handleSubmit}>

<input
className="form-control mb-2"
name="name"
placeholder="Name"
onChange={handleChange}
/>

<input
className="form-control mb-2"
name="role"
placeholder="Role"
onChange={handleChange}
/>

<input
className="form-control mb-2"
name="salary"
placeholder="Salary"
onChange={handleChange}
/>

<input
className="form-control mb-2"
name="department"
placeholder="Department"
onChange={handleChange}
/>

<button className="btn btn-primary">
Save
</button>

</form>

</div>

);
}

export default AddEmployee;