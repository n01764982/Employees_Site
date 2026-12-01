import express from "express";
import { authenticate } from "../middleware/authenticate.js";

import {
  getEmployees,
  getEmployeeByEmail,
  getEmployeeByFirstName,
  searchEmployees,
  getEmployeesBySalary,
  getEmployeesByTestQuery,
  createEmployee,
  updateEmployee,
  deleteEmployee
} from "../controllers/EmployeeController.js";
import { authorize } from "../middleware/authorize.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.redirect("/home")
});

router.get("/employees", authenticate, getEmployees);
router.get("/employees/email/:email", authenticate, getEmployeeByEmail);
router.get("/employees/firstname/:name", authenticate, getEmployeeByFirstName);
router.get("/employees/search", authenticate, searchEmployees);
router.get("/employees/salary", authenticate, getEmployeesBySalary);
router.get("/employees/test", authenticate, getEmployeesByTestQuery);

// create new employee; admin and manager can create
router.post("/employees/create", 
  authenticate, 
  authorize("admin", "manager"),
  createEmployee
);

// update new employee; admin and manager can update
router.patch("/employees/edit/:email", 
  authenticate, 
  authorize("admin", "manager"),
  updateEmployee
);

// delete new employee; only admin can delete
router.delete("/employees/delete/:email", 
  authenticate, 
  authorize("admin"),
  deleteEmployee
);

export default router;

