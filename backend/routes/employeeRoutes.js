const express = require("express");
const router = express.Router();
const Employee = require("../models/Employee");

/* Get Employees */

router.get("/", async(req,res)=>{

const {search,department} = req.query;

let query = {};

if(search){
query.name = {$regex:search,$options:"i"};
}

if(department){
query.department = department;
}

const employees = await Employee.find(query);

res.json(employees);

});

/* Add Employee */

router.post("/", async(req,res)=>{

const employee = new Employee(req.body);

const saved = await employee.save();

res.json(saved);

});

/* Update Employee */

router.put("/:id", async(req,res)=>{

const updated = await Employee.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
);

res.json(updated);

});

/* Delete Employee */

router.delete("/:id", async(req,res)=>{

await Employee.findByIdAndDelete(req.params.id);

res.json({message:"Employee Deleted"});

});

module.exports = router;