import React from "react";

function Dashboard({employees}){

const totalEmployees = employees.length;

const departments = [...new Set(employees.map(e=>e.department))];

const totalDepartments = departments.length;

const highestSalary = Math.max(...employees.map(e=>e.salary),0);

return(

<div className="row mb-4">

<div className="col-md-4">
<div className="card p-3 text-center">
<h5>Total Employees</h5>
<h3>{totalEmployees}</h3>
</div>
</div>

<div className="col-md-4">
<div className="card p-3 text-center">
<h5>Total Departments</h5>
<h3>{totalDepartments}</h3>
</div>
</div>

<div className="col-md-4">
<div className="card p-3 text-center">
<h5>Highest Salary</h5>
<h3>{highestSalary}</h3>
</div>
</div>

</div>

);

}

export default Dashboard;