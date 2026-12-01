import mongoose from 'mongoose';

const nameRegEx =  /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;

const employeeSchema = new mongoose.Schema(
    {
        firstname:{ 
            type: String, 
            required: [true, "Firstname is required to add new employee record"],
            trim: true,
            minLength : [2, "Firstname must be between 2 - 50 letters"],
            maxLength : [50, "Firstname must be between 2 - 50 letters"],
            match: [ nameRegEx, "Firstname can contain only letters, spaces, apostrophes and hyphens"]
        },
        lastname:{ 
            type: String, 
            trim: true,
            required: [true, "Lastname is required to add new employee record"],
            minLength : [3, "Lastname must be between 3 - 100 letters"],
            maxLength : [100, "Lastname must be between 3 - 100 letters"],
            match: [ nameRegEx, "Firstname can contain only letters, spaces, apostrophes and hyphens"]
        },
        email:{ 
            type: String, 
            trim: true,
            required: [true, "Email is required to add new employee record"],
            unique: true,
            minLength : [6, "Email must be between 6 - 100 letters"],
            maxLength : [100, "Email must be between 6 - 100 letters"],
            match: [ emailRegex, "Email format invalid."],
            lowercase: true,
            index: true
        },
        salary:{ 
            type: Number, 
            required: [true, "Salary is required to add new employee record"] ,
            min: [500, "Salary must be minimum 500"],
            max: [500000, "Salary must be less than 500,000"],
            validate: {
                validator: Number.isFinite,
                message: "Salary must be a finite number"
            },
            default: 500
        },
        designation:{ 
            type: String, 
            required: [true, "Designation is required to add new employee record"] ,
        },
        address:{
            type: String,
            required: false
        },
        active: {
            type: Boolean,
            default: true
        },
        gender: {
            type: String,
            required: [true, "Gender is required"],
            lowercase: true,
            enum: {
                values: ["male", "female", "non-binary", "prefer not to say"],
                message: "Gender must be either male, female, non-binary or prefer not to say"
            }
        },
        city: {
            type: String,
            required: false,
            trim: true
        }
    },
    {
        versionKey : false,
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: {virtuals : true }
    }
)

// static methods
employeeSchema.statics.getEmployeeByFirstname = function(name) {
    return this.find({firstname : new RegExp(name, 'i')})
}

employeeSchema.statics.getEmployeeByEmail = function(email) {
    return this.find({email : new RegExp(email, 'i')})
}

employeeSchema.statics.getEmployeeByCity = function(city) {
    return this.find({city : new RegExp(city, 'i')})
}

// Query methods
employeeSchema.query.byFirstname = function(name){
    return this.where( { firstname : new RegExp(name, 'i')})
}

// query helper function to get the employees having salary greater than some amount
employeeSchema.query.bySalaryGreaterThan = function(amount){
    return this.where( { salary : { $gte: amount}})
}

// instance methods
employeeSchema.methods.getFullname = function(){
    return `${this.firstname} ${this.lastname}`
}

employeeSchema.methods.getFormattedSalary = function () {
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
  }).format(this.salary);
};

// Virtual fields
employeeSchema.virtual("fullname")
.get( function() {
    return `${this.firstname} ${this.lastname}`
} )
.set( function(value) {
    const parts = value.trim().split(" ")

    if (parts.length > 0){
        this.firstname = parts[0]
    }else if (parts.length > 1){
        this.lastname = parts[1]
    }
})


const Employee = mongoose.model('Employee', employeeSchema);
export default Employee;