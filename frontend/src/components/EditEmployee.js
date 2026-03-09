import React,{useState,useEffect} from "react";
import api from "../api";
import {useParams,useNavigate} from "react-router-dom";

function EditEmployee(){

const {id} = useParams();
const navigate = useNavigate();

const [employee,setEmployee]=useState({
name:"",
role:"",
salary:"",
department:""
});

useEffect(()=>{
fetchEmployee();
},[]);

const fetchEmployee=async()=>{
const res = await api.get("/employees");
const found = res.data.find(e=>e._id===id);
setEmployee(found);
};

const handleChange=(e)=>{
setEmployee({...employee,[e.target.name]:e.target.value});
};

const handleSubmit=async(e)=>{
e.preventDefault();
await api.put(`/employees/${id}`,employee);
navigate("/");
};

return(

<div className="container mt-4">

<h2>Edit Employee</h2>

<form onSubmit={handleSubmit}>

<input
className="form-control mb-2"
name="name"
value={employee.name}
onChange={handleChange}
/>

<input
className="form-control mb-2"
name="role"
value={employee.role}
onChange={handleChange}
/>

<input
className="form-control mb-2"
name="salary"
value={employee.salary}
onChange={handleChange}
/>

<input
className="form-control mb-2"
name="department"
value={employee.department}
onChange={handleChange}
/>

<button className="btn btn-primary">
Update
</button>

</form>

</div>

);
}

export default EditEmployee;