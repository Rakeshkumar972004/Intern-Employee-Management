import React,{useEffect,useState} from "react";
import api from "../api";
import {Link} from "react-router-dom";
import Dashboard from "./Dashboard";

function EmployeeList(){

const [employees,setEmployees] = useState([]);
const [search,setSearch] = useState("");
const [department,setDepartment] = useState("");

useEffect(()=>{
fetchEmployees();
},[search,department]);

const fetchEmployees = async()=>{

const res = await api.get("/employees",{
params:{search,department}
});

setEmployees(res.data);

};

const deleteEmployee = async(id)=>{

await api.delete(`/employees/${id}`);

fetchEmployees();

};

return(

<div className="container mt-4">

<h2>Employee Management</h2>

<Dashboard employees={employees}/>

<input
className="form-control mb-2"
placeholder="Search Employee"
onChange={(e)=>setSearch(e.target.value)}
/>

<select
className="form-control mb-3"
onChange={(e)=>setDepartment(e.target.value)}
>

<option value="">All Departments</option>
<option value="IT">IT</option>
<option value="HR">HR</option>
<option value="Finance">Finance</option>

</select>

<Link className="btn btn-success mb-3" to="/add">
Add Employee
</Link>

<div className="table-responsive">

<table className="table table-bordered">

<thead>
<tr>
<th>Name</th>
<th>Role</th>
<th>Salary</th>
<th>Department</th>
<th>Action</th>
</tr>
</thead>

<tbody>

{employees.map(emp=>(

<tr key={emp._id}>

<td>{emp.name}</td>
<td>{emp.role}</td>
<td>{emp.salary}</td>
<td>{emp.department}</td>

<td>

<Link
className="btn btn-warning btn-sm me-2"
to={`/edit/${emp._id}`}
>
Edit
</Link>

<button
className="btn btn-danger btn-sm"
onClick={()=>deleteEmployee(emp._id)}
>
Delete
</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

</div>

);

}

export default EmployeeList;