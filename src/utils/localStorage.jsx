
const Employees = [
  {
    id: 1,
    firstName: "Rahul",
    email: "employee1@gmail.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Design Login Page",
        taskDescription: "Create a responsive login page using React and Tailwind CSS.",
        taskDate: "2026-11-25",
        category: "Development"
      },
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Build Dashboard UI",
        taskDescription: "Develop an admin dashboard with sidebar and navigation.",
        taskDate: "2026-11-26",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Create Navbar",
        taskDescription: "Design and implement a responsive navigation bar.",
        taskDate: "2026-11-23",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Fix CSS Issues",
        taskDescription: "Resolve responsive layout issues on mobile devices.",
        taskDate: "2026-11-22",
        category: "Bug Fix"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Implement Form Validation",
        taskDescription: "Add validation to the registration form.",
        taskDate: "2026-11-27",
        category: "Development"
      }
    ]
  },
  {
    id: 2,
    firstName: "Priya",
    email: "employee2@gmail.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Develop REST API",
        taskDescription: "Create REST APIs using Django REST Framework.",
        taskDate: "2026-11-25",
        category: "Backend"
      },
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Database Integration",
        taskDescription: "Connect the application with the MySQL database.",
        taskDate: "2026-11-26",
        category: "Database"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Create User Model",
        taskDescription: "Create a custom user model with email authentication.",
        taskDate: "2026-11-23",
        category: "Backend"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "API Testing",
        taskDescription: "Test API endpoints and resolve failed requests.",
        taskDate: "2026-11-22",
        category: "Testing"
      }
    ]
  },
  {
    id: 3,
    firstName: "Amit",
    email: "employee3@gmail.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 2,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Create Product Page",
        taskDescription: "Build a product listing page with reusable components.",
        taskDate: "2026-11-25",
        category: "Frontend"
      },
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Add Search Functionality",
        taskDescription: "Implement product search and filtering functionality.",
        taskDate: "2026-11-26",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Design Product Cards",
        taskDescription: "Create reusable product cards with images and pricing.",
        taskDate: "2026-11-23",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Fix Image Loading",
        taskDescription: "Resolve image loading issues on the product page.",
        taskDate: "2026-11-22",
        category: "Bug Fix"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Shopping Cart",
        taskDescription: "Implement add-to-cart and remove-from-cart functionality.",
        taskDate: "2026-11-27",
        category: "Development"
      },
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Product Details API",
        taskDescription: "Integrate the product details API with the frontend.",
        taskDate: "2026-11-28",
        category: "Integration"
      }
    ]
  },
  {
    id: 4,
    firstName: "Sneha",
    email: "employee4@gmail.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 2,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Write Unit Tests",
        taskDescription: "Write unit tests for the authentication module.",
        taskDate: "2026-11-25",
        category: "Testing"
      },
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Test Login API",
        taskDescription: "Verify login API responses for valid and invalid users.",
        taskDate: "2026-11-26",
        category: "Testing"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Prepare Test Cases",
        taskDescription: "Document test cases for the registration module.",
        taskDate: "2026-11-23",
        category: "Documentation"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Browser Compatibility",
        taskDescription: "Check application compatibility across different browsers.",
        taskDate: "2026-11-22",
        category: "Testing"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Bug Reporting",
        taskDescription: "Identify and document application bugs.",
        taskDate: "2026-11-27",
        category: "Quality Assurance"
      },
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Performance Testing",
        taskDescription: "Test application performance under multiple requests.",
        taskDate: "2026-11-28",
        category: "Testing"
      }
    ]
  },
  {
    id: 5,
    firstName: "Neha",
    email: "employee5@gmail.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Create Employee Profile",
        taskDescription: "Develop an employee profile page with editable details.",
        taskDate: "2026-11-25",
        category: "Frontend"
      },
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Implement Profile Update",
        taskDescription: "Add functionality to update employee profile information.",
        taskDate: "2026-11-26",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Create Settings Page",
        taskDescription: "Design an application settings page.",
        taskDate: "2026-11-23",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Password Reset",
        taskDescription: "Implement and test the password reset workflow.",
        taskDate: "2026-11-22",
        category: "Backend"
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Notification System",
        taskDescription: "Create notifications for newly assigned tasks.",
        taskDate: "2026-11-27",
        category: "Development"
      }
    ]
  }
];

const Admin = [
  {
    id: 1,
    email: "admin@gmail.com",
    password: "123"
  }
];


export const setLocalStorage = () => {
  localStorage.setItem('employees',JSON.stringify(Employees))
  localStorage.setItem('admin',JSON.stringify(Admin))

}
export const getLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))
    
    return {employees,admin}
}