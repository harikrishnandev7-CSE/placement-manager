// ============================================
// api.js - API Helper Functions
// This file contains all functions that talk to our backend server
// Using the Fetch API (built into modern browsers - no extra library needed!)
// ============================================

// The base URL of our backend server
// All our API calls will start with this URL
const BASE_URL = "http://localhost:5000";

// ============================================
// GET all companies
// This calls: GET http://localhost:5000/companies
// ============================================
export async function getAllCompanies() {
  // fetch() makes an HTTP request to the given URL
  // By default, fetch() uses the GET method
  const response = await fetch(`${BASE_URL}/companies`);

  // .json() reads the response body and parses it as JSON
  const data = await response.json();
  return data;
}

// ============================================
// POST - Add a new company
// This calls: POST http://localhost:5000/companies
// ============================================
export async function addCompany(companyData) {
  const response = await fetch(`${BASE_URL}/companies`, {
    method: "POST", // Tell the server we're CREATING new data
    headers: {
      "Content-Type": "application/json", // Tell server we're sending JSON
    },
    body: JSON.stringify(companyData), // Convert our JS object to a JSON string
  });

  const data = await response.json();
  return data;
}

// ============================================
// PUT - Update an existing company
// This calls: PUT http://localhost:5000/companies/:id
// ============================================
export async function updateCompany(id, companyData) {
  const response = await fetch(`${BASE_URL}/companies/${id}`, {
    method: "PUT", // Tell the server we're UPDATING existing data
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(companyData),
  });

  const data = await response.json();
  return data;
}

// ============================================
// DELETE - Remove a company
// This calls: DELETE http://localhost:5000/companies/:id
// ============================================
export async function deleteCompany(id) {
  const response = await fetch(`${BASE_URL}/companies/${id}`, {
    method: "DELETE", // Tell the server we're DELETING data
  });

  const data = await response.json();
  return data;
}
