// ============================================
// SERVER.JS - Main Backend File
// This is the heart of our backend application
// ============================================

// Import required packages
const express = require("express"); // Express helps us create a web server easily
const cors = require("cors"); // CORS allows our React frontend to talk to this backend

// Create an Express application
const app = express();

// Define the port our server will run on
const PORT = 5000;

// ============================================
// MIDDLEWARE SETUP
// Middleware = functions that run before our route handlers
// ============================================

// Enable CORS so React (running on port 5173) can call our API (running on port 5000)
// Without this, the browser would block the request for security reasons
app.use(cors());

// Enable Express to read JSON data from request body
// When React sends data using fetch(), it sends JSON - this line lets us read it
app.use(express.json());

// ============================================
// IN-MEMORY DATABASE
// We store all company data in this array
// Note: This resets every time the server restarts (no real database)
// ============================================

let companies = []; // Array to store all company objects

// This counter helps us assign unique IDs to each company
let nextId = 1;

// ============================================
// HELPER FUNCTION
// ============================================

// This function checks if required fields are present
function validateCompany(data) {
  const { companyName, role, package: pkg, applicationDate, status } = data;

  // Check if any required field is missing or empty
  if (!companyName || companyName.trim() === "") {
    return "Company Name is required";
  }
  if (!role || role.trim() === "") {
    return "Role is required";
  }
  if (!pkg || pkg === "") {
    return "Package is required";
  }
  if (!applicationDate || applicationDate.trim() === "") {
    return "Application Date is required";
  }
  if (!status || status.trim() === "") {
    return "Status is required";
  }

  // Valid status options
  const validStatuses = ["Applied", "Interview", "Selected", "Rejected"];
  if (!validStatuses.includes(status)) {
    return `Status must be one of: ${validStatuses.join(", ")}`;
  }

  return null; // null means no error - validation passed!
}

// ============================================
// ROUTES (API ENDPOINTS)
// ============================================

// ------------------------------------------
// GET /companies
// READ - Fetch all companies from our array
// ------------------------------------------
app.get("/companies", (req, res) => {
  // Send back the entire companies array as JSON
  res.json({
    success: true,
    message: "Companies fetched successfully",
    data: companies, // This is the array we defined above
  });
});

// ------------------------------------------
// POST /companies
// CREATE - Add a new company to our array
// ------------------------------------------
app.post("/companies", (req, res) => {
  // req.body contains the data sent from React form
  const { companyName, role, package: pkg, applicationDate, status } = req.body;

  // Validate the incoming data
  const error = validateCompany(req.body);
  if (error) {
    // If validation fails, send a 400 Bad Request response
    return res.status(400).json({
      success: false,
      message: error,
    });
  }

  // Create a new company object
  const newCompany = {
    id: nextId++, // Assign a unique ID and then increment the counter
    companyName: companyName.trim(), // .trim() removes extra spaces
    role: role.trim(),
    package: pkg, // Package in LPA
    applicationDate: applicationDate.trim(),
    status: status,
  };

  // Push (add) the new company to our array
  companies.push(newCompany);

  // Send back a 201 Created response with the new company data
  res.status(201).json({
    success: true,
    message: `${companyName} added successfully!`,
    data: newCompany,
  });
});

// ------------------------------------------
// PUT /companies/:id
// UPDATE - Edit an existing company by ID
// ------------------------------------------
app.put("/companies/:id", (req, res) => {
  // :id is a URL parameter - e.g., /companies/3 means id = 3
  const id = parseInt(req.params.id); // Convert string "3" to number 3

  // Find the index of the company with the matching ID
  const index = companies.findIndex((company) => company.id === id);

  // If company not found, findIndex returns -1
  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `Company with ID ${id} not found`,
    });
  }

  // Validate the updated data
  const error = validateCompany(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      message: error,
    });
  }

  const { companyName, role, package: pkg, applicationDate, status } = req.body;

  // Update the company at the found index
  // We keep the original ID but update all other fields
  companies[index] = {
    id: id, // Keep the same ID
    companyName: companyName.trim(),
    role: role.trim(),
    package: pkg,
    applicationDate: applicationDate.trim(),
    status: status,
  };

  res.json({
    success: true,
    message: `${companyName} updated successfully!`,
    data: companies[index],
  });
});

// ------------------------------------------
// DELETE /companies/:id
// DELETE - Remove a company from our array by ID
// ------------------------------------------
app.delete("/companies/:id", (req, res) => {
  const id = parseInt(req.params.id); // Get the ID from the URL

  // Find the index of the company to delete
  const index = companies.findIndex((company) => company.id === id);

  // If not found, return an error
  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `Company with ID ${id} not found`,
    });
  }

  // Store company name before deleting (for the success message)
  const deletedCompany = companies[index];

  // .splice(index, 1) removes 1 element at the given index
  companies.splice(index, 1);

  res.json({
    success: true,
    message: `${deletedCompany.companyName} deleted successfully!`,
    data: deletedCompany,
  });
});

// ============================================
// START THE SERVER
// ============================================
app.listen(PORT, () => {
  // This message appears in your terminal when the server starts
  console.log(`✅ Placement Tracker Backend running on http://localhost:${PORT}`);
  console.log(`📋 Available routes:`);
  console.log(`   GET    http://localhost:${PORT}/companies`);
  console.log(`   POST   http://localhost:${PORT}/companies`);
  console.log(`   PUT    http://localhost:${PORT}/companies/:id`);
  console.log(`   DELETE http://localhost:${PORT}/companies/:id`);
});
