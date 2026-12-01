import Employee from "../models/Employee.js";

export const home = (req, res) => {
  res.redirect("/employees");
};

// TODO - get all employees
//test URL - http://localhost:9000/employees
export const getEmployees = async (req, res) => {
  try {

    // get all employees from db
    // const employees = await Employee.find( {} )

    // get all employees and sort on firstname
    // asc, desc, ascending, descending, 1, -1
    // const employees = await Employee.find( {} ).sort( {'firstname' : -1 })

    // get all employees and sort on firstname and only show firstname and lastname
    const employees = await Employee
      .find( {} )
      // .select("firstname lastname salary")
      .sort( {'firstname' : -1 })

    if (!employees){
      res.status(403).json( {message: "No employee records found"})
    }
    
    res.status(200).json({
      message: `${employees.length} employees records fetched`, 
      data: employees
    });
  } catch (err) {
    res.status(500).send(err);
  }
};

// TODO - get employee by email
//test URL - http://localhost:9000/employees/email/j@d.com
export const getEmployeeByEmail = async (req, res) => {
  try {

    if (!req.params.email){
      return res.status(400).json({
        status : false,
        message: "Email query parameter is required"
      })
    }

    console.log(`looking for employee with email id : ${req.params.email}`)

    // const employees = await Employee
    // .find( {email: req.params.email} )
    // .select("firstname lastname email")

    //findOne() will return only 1 record with matching value even if multiple exists
    const employees = await Employee
    .findOne( {email: req.params.email} )
    // .select("firstname lastname email")


    if (!employees){
      res.status(403).json( {message: "No employee records found for given email address"})
    }
    
    res.status(200).json({
      message: `${employees.length} employees records fetched`, 
      data: employees
    });

  } catch (err) {
    return res.status(500).json({ status: false, message: "Server error", error: err.message });
  }
};

// TODO - search by first name - PATH Parameter
//test URL - http://localhost:9000/employees/firstname/jane
export const getEmployeeByFirstName = async (req, res) => {
  try {
    if (!req.params.name) {
      return res.status(400).json({
        status: false,
        message: "First name parameter is required",
      });
    }

    const name = req.params.name;

    const employees = await Employee.getEmployeeByFirstname(name)

    if (!employees){
      res.status(403).json( {message: "No employee records found for given email address"})
    }
    
    res.status(200).json({
      message: `${employees.length} employees records fetched`, 
      data: employees
    });
    
  } catch (err) {
    return res.status(500).json({ status: false, message: "Server error", error: err.message });
  }
};

// TODO - search by first name or last name - QUERY Parameter
//test URL - http://localhost:9000/employees/search?firstname=jane&lastname=doe
// http://localhost:9000/employees/search?lastname=Doe
export const searchEmployees = async (req, res) => {
  try {
    if (!req.query.firstname && !req.query.lastname) {
      return res.status(400).json({
        status: false,
        message: "Firstname and lastname query parameters cannot be empty",
      });
    }

    console.log("search query : ", req.query);
    const fname = req.query.firstname;
    const lname = req.query.lastname;
    
    // const employees = await Employee.find({
    //   $or: [
    //     { firstname: new RegExp(fname, 'i')},
    //     { lastname: new RegExp(lname, 'i')},
    //   ]
    // })

    // use only provided parameter
    const employees = await Employee.find({
      $or: [
        ...(req.query.firstname ? [{ firstname: new RegExp(fname, 'i')}] : [] ),
        ...(req.query.lastname ? [{ lastname: new RegExp(lname, 'i')}] : [] ),
      ]
    })

    if (!employees) {
      res
        .status(403)
        .json({
          message: "No employee records found for firstname and lastname",
        });
    }

    return res.status(200).json({
      message: `${employees.length} employees records fetched`,
      data: employees,
    });
    
  } catch (err) {
    return res.status(500).json({ status: false, message: "Server error", error: err.message });
  }
};

// TODO - get employees by salary
//test URL - http://localhost:9000/employees/salary?value=9900
export const getEmployeesBySalary = async (req, res) => {
  try {
    if (Object.keys(req.query).length !== 1) {
      return res.status(400).json({
        status: false,
        message: "Insufficient query parameter",
      });
    } else {
      console.log("search query : ", req.query);

      const amount = Number(req.query.value);

      if (isNaN(amount)) {
        return res.status(400).json({
          status: false,
          message: "Salary value must be numeric",
        });
      }

      // using query helper function
      // const employees = await Employee.find().bySalaryGreaterThan(amount).select("firstname lastname salary")

      // const employees = await Employee.find().where("salary").gte(amount).select("firstname lastname salary")

      const employees = await Employee.find({ salary: {$gte : amount}})//.select("firstname lastname salary")

      if (!employees){
        res.status(403).json( {message: "No employee records found for given email address"})
      }
      
      res.status(200).json({
        message: `${employees.length} employees records fetched`, 
        data: employees
      });

    }
  } catch (err) {
    return res.status(500).json({ status: false, message: "Server error", error: err.message });
  }
};

//Some more test queries
//test URL - http://localhost:9000/employees/test
export const getEmployeesByTestQuery = async (req, res) => {
  try {
    // get employees having salary between 3000-5000
    // const employees = await Employee.find().where("salary").gte(3000).lte(5000)

    // get ONLY 7 employees having salary between 3000-5000
    // const employees = await Employee.find()
    //                           .where("salary")
    //                           .gte(3000)
    //                           .lte(5000)
    //                           .limit(7)

    // get ONLY 7 employees having salary between 3000-5000 sorted by salary; show only firstname lastname and salary
    // const employees = await Employee.find()
    //                           .where("salary")
    //                           .gte(3000)
    //                           .lte(5000)
    //                           .limit(7)
    //                           .sort("-salary")
    //                           .select("firstname lastname salary")

    // get ONLY 7 employees having salary between 3000-5000 sorted by salary and firstname is either Camilla or Anjela or Lyda;
    //  show only firstname lastname and salary
    const employees = await Employee.find()
                              .where("salary")
                              .gte(3000)
                              .lte(5000)
                              .where("firstname")
                              .in( ["Camilla", "Anjela", "Lyda"] )
                              .limit(7)
                              .sort("-salary")
                              //.select("firstname lastname salary")
    
    if (!employees){
      res.status(403).json( {message: "No employee records found for given email address"})
    }
    
    return res.status(200).json({
      message: `${employees.length} employees records fetched`, 
      data: employees
    });

  } catch (err) {
    return res.status(500).json({ status: false, message: "Server error", error: err.message });
  }
};

// TODO - create new record
/*
      //Sample Input as JSON
      //application/json as Body

      {
        "firstname":"John",
        "lastname":"Doe",
        "email":"j@d.com",
        "gender":"Male",
        "city":"Toronto",
        "designation":"Senior Software Engineer",
        "salary": 10000.50
      }

  */
//test URL - http://localhost:9000/employees/create
export const createEmployee = async (req, res) => {
  try {
    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({
        status: false,
        message: "Request body cannot be empty",
      });
    }
  
    console.log("trying to save new employee to the collection : ", req.body);
    
    const employee = new Employee(req.body);
    const savedEmployee = await employee.save();

    return res.status(200).json(
      {
        message: "Employee created successfully", 
        data: savedEmployee
      });

  } catch (err) {

    // check for mongoose validator errors
    if (err?.name === "ValidationError"){

      // map entire error array to extract messages
      const validationErrors = Object.values(err.errors).map( e => e.message)

      // const firstNameErrorMsg = err.errors?.firstname.message

      return res.status(400)
            .json({ status: false, 
              message: "Mongooese Validation failed", 
              error: validationErrors 
            });
    }

    if (err?.code === 11000) {
      return res.status(400).json({ 
        status: false, 
        message: "Employee with this email already exists", 
        error: err.message });
    }
    
    return res.status(500).json({ status: false, message: "Server error", error: err.message });
  }
};

// TODO - update record
//test URL example - http://localhost:9000/employees/edit/j@d.com
// test method - PATCH
export const updateEmployee = async (req, res) => {
  try {
    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({
        status: false,
        message: "Request body cannot be empty",
      });
    }
    console.log("updated record doc - ", req.body);

    const email = req.params.email

    if (email){

      const updatedDoc = req.body

      const employees = await Employee.findOneAndUpdate(
        { email: email },
        updatedDoc,
        { //OPTIONAL 
          new: true, //will create new document if the matching document doesn't exist
          runValidators: true
        },
      )

      if (!employees){
        res.status(403).json( {message: `Could not update document for employee with email ${email}`})
      }
      
      return res.status(200).json({
        message: `Employee document with email ${email} updated successfully`, 
        data: employees
      });
    }else{
      return res.status(400).json({ status: false, message: "Email paramerer must be provided to udpate document" });
    }
  } catch (err) {

    // check for mongoose validator errors
    if (err?.name === "ValidationError"){

      // map entire error array to extract messages
      const validationErrors = Object.values(err.errors).map( e => e.message)

      return res.status(400)
            .json({ status: false, 
              message: "Mongooese Validation failed", 
              error: validationErrors 
            });
    }

    return res.status(500).json({ status: false, message: "Server error", error: err.message });
  }
};

// TODO - delete record by email
//test URL example - http://localhost:9000/employees/delete/j@d.com
// test method - DELETE
export const deleteEmployee = async (req, res) => {
  try {
    
    const email = req.params.email

    if (email){
      const employees = await Employee.findOneAndDelete({ email: email })

      if (!employees){
        res.status(403).json( {message: `Could not delete document for employee with email ${email}`})
      }
      
      return res.status(200).json({
        message: `Employee document with email ${email} deleted successfully`, 
        data: employees
      });

    }else{
      return res.status(400).json({ status: false, message: "Email paramerer must be provided to delete document" });
    }

  } catch (err) {
    return res.status(500).json({ status: false, message: "Server error", error: err.message });
  }
};
