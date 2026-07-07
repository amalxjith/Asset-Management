exports.index = async (req, res) => {

    let dummyEmployees = [
        { id: 1, name: 'John Doe', email: 'john.doe@example.com', department: 'Engineering', designation: 'Software Engineer' },
        { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', department: 'Product', designation: 'Product Manager' },
        { id: 3, name: 'Alice Johnson', email: 'alice.johnson@example.com', department: 'Design', designation: 'UX Designer' }
    ];

    res.render('employees/index', {title:'Employees', employees: dummyEmployees });
}

exports.getEmployeesData = async (req, res) => {
    let dummyEmployees = [
        { id: 1, name: 'John Doe', email: 'john.doe@example.com', department: 'Engineering', designation: 'Software Engineer' },
        { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', department: 'Product', designation: 'Product Manager' },
        { id: 3, name: 'Alice Johnson', email: 'alice.johnson@example.com', department: 'Design', designation: 'UX Designer' },
        { id: 4, name: 'Bob Brown', email: 'bob.brown@example.com', department: 'Marketing', designation: 'Marketing Specialist' },
        { id: 5, name: 'Charlie Davis', email: 'charlie.davis@example.com', department: 'Sales', designation: 'Sales Representative' },
        { id: 6, name: 'John Ford', email: 'john.ford@example.com', department: 'Engineering', designation: 'Software Engineer' },
        { id: 7, name: 'Jane Green', email: 'jane.green@example.com', department: 'Product', designation: 'Product Manager' },
        { id: 8, name: 'Bonnie Green', email: 'bonnie.green@example.com', department: 'Design', designation: 'UX Designer' },
        { id: 9, name: 'Bob Hill', email: 'bob.hill@example.com', department: 'Marketing', designation: 'Marketing Specialist' },
        { id: 10, name: 'Charlie Kelly', email: 'charlie.kelly@example.com', department: 'Sales', designation: 'Sales Representative' },
        { id: 11, name: 'Diana Wilson', email: 'diana.wilson@example.com', department: 'HR', designation: 'HR Specialist' },
        { id: 12, name: 'Ethan Lee', email: 'ethan.lee@example.com', department: 'Finance', designation: 'Financial Analyst' },
        { id: 13, name: 'Fiona White', email: 'fiona.white@example.com', department: 'Operations', designation: 'Operations Manager' },
        { id: 14, name: 'George Black', email: 'george.black@example.com', department: 'IT', designation: 'IT Support Specialist' },
        { id: 15, name: 'Hannah Brown', email: 'hannah.brown@example.com', department: 'Legal', designation: 'Legal Counsel'},
    ];

    if(req.query.search) {
        const searchTerm = req.query.search.toLowerCase();
        dummyEmployees = dummyEmployees.filter(employee => 
            employee.name.toLowerCase().includes(searchTerm) ||
            employee.email.toLowerCase().includes(searchTerm) ||
            employee.department.toLowerCase().includes(searchTerm) ||
            employee.designation.toLowerCase().includes(searchTerm)
        );
    }

    res.json({ data: dummyEmployees });
}

exports.addEmployee = async (req, res) => {
    const { name, email, employeeId, designation } = req.body;      
    console.log(req.body,'body');
    res.json({ message: 'Employee added successfully'})
}