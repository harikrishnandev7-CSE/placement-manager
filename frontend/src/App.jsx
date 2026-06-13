/* ============================================
   App.jsx - The Root Component
   This is the main brain of our React app.
   It manages all state and coordinates
   between the Form and Table components.
   ============================================ */

import { useState, useEffect } from "react";
import CompanyForm from "./CompanyForm";
import CompanyTable from "./CompanyTable";
import Message from "./Message";
import { getAllCompanies, addCompany, updateCompany, deleteCompany } from "./api";
import "./App.css";

// ============================================
// App Component - The Root of everything
// ============================================
function App() {
  // STATE MANAGEMENT
  // useState(initialValue) returns [currentValue, setterFunction]

  // Stores the list of all companies fetched from backend
  const [companies, setCompanies] = useState([]);

  // Stores the company currently being edited (null = not editing)
  const [editingCompany, setEditingCompany] = useState(null);

  // Stores the message to show the user after actions
  const [message, setMessage] = useState({ text: "", type: "" });

  // Tracks if we are loading data from the server
  const [loading, setLoading] = useState(false);

  // ============================================
  // FETCH COMPANIES ON PAGE LOAD
  // useEffect with empty [] runs only ONCE when component mounts
  // ============================================
  useEffect(() => {
    fetchCompanies();
  }, []); // Empty array = run only on first render

  // ============================================
  // HELPER: Show a message and auto-hide it after 3 seconds
  // ============================================
  function showMessage(text, type = "success") {
    setMessage({ text, type });
    // setTimeout runs the function after 3000 milliseconds (3 seconds)
    setTimeout(() => {
      setMessage({ text: "", type: "" });
    }, 3000);
  }

  // ============================================
  // READ: Fetch all companies from backend
  // ============================================
  async function fetchCompanies() {
    setLoading(true); // Show loading state
    try {
      const result = await getAllCompanies(); // Call our API helper
      if (result.success) {
        setCompanies(result.data); // Update state with fetched data
      }
    } catch (error) {
      // If something goes wrong (e.g., server is off), show an error
      showMessage("Could not connect to server. Is the backend running?", "error");
    } finally {
      setLoading(false); // Always hide loading state when done
    }
  }

  // ============================================
  // CREATE: Handle form submission to add a new company
  // resetForm is a callback passed up from CompanyForm to clear its fields
  // ============================================
  async function handleFormSubmit(formData, resetForm) {
    // If editingCompany is set, we are updating; otherwise adding
    if (editingCompany) {
      await handleUpdate(formData);
    } else {
      await handleAdd(formData, resetForm);
    }
  }

  // ============================================
  // ADD a new company via POST request
  // ============================================
  async function handleAdd(formData, resetForm) {
    try {
      const result = await addCompany(formData); // POST to backend
      if (result.success) {
        showMessage(result.message, "success");
        resetForm();        // Clear the form fields after successful add
        fetchCompanies();   // Refresh the list to show new company
      } else {
        showMessage(result.message, "error");
      }
    } catch (error) {
      showMessage("Failed to add company. Check server connection.", "error");
    }
  }

  // ============================================
  // UPDATE an existing company via PUT request
  // ============================================
  async function handleUpdate(formData) {
    try {
      const result = await updateCompany(editingCompany.id, formData); // PUT to backend
      if (result.success) {
        showMessage(result.message, "success");
        setEditingCompany(null); // Exit edit mode
        fetchCompanies(); // Refresh the list
      } else {
        showMessage(result.message, "error");
      }
    } catch (error) {
      showMessage("Failed to update company. Check server connection.", "error");
    }
  }

  // ============================================
  // DELETE a company by ID via DELETE request
  // ============================================
  async function handleDelete(id, companyName) {
    // Ask the user to confirm before deleting
    const confirmed = window.confirm(
      `Are you sure you want to delete "${companyName}"?`
    );
    if (!confirmed) return; // Stop if user clicks "Cancel"

    try {
      const result = await deleteCompany(id); // DELETE to backend
      if (result.success) {
        showMessage(result.message, "success");
        fetchCompanies(); // Refresh the list
      } else {
        showMessage(result.message, "error");
      }
    } catch (error) {
      showMessage("Failed to delete company. Check server connection.", "error");
    }
  }

  // ============================================
  // EDIT: Set editing mode when user clicks Edit button
  // ============================================
  function handleEdit(company) {
    setEditingCompany(company); // Store the company to edit
    // Scroll to top so user can see the form
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ============================================
  // CANCEL EDIT: Exit editing mode
  // ============================================
  function handleCancelEdit() {
    setEditingCompany(null); // Clear editing mode
  }

  // ============================================
  // RENDER - What the component displays
  // ============================================
  return (
    <div className="app">
      {/* ======= HEADER ======= */}
      <header className="app-header">
        <div className="header-content">
          <h1>🎓 Placement Tracker</h1>
          <p className="header-subtitle">Track all your job applications in one place</p>
        </div>
      </header>

      {/* ======= MAIN CONTENT ======= */}
      <main className="app-main">
        {/* The Form Component - message is passed IN so it shows right below the buttons */}
        <CompanyForm
          onSubmit={handleFormSubmit}
          editingCompany={editingCompany}
          onCancelEdit={handleCancelEdit}
          message={message}
        />

        {/* Loading indicator */}
        {loading && (
          <div className="loading">
            <p>⏳ Loading companies...</p>
          </div>
        )}

        {/* The Table Component - pass down companies array and action handlers */}
        <CompanyTable
          companies={companies}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </main>

      {/* ======= FOOTER ======= */}
      <footer className="app-footer">
        <p>Built with React + Node.js | Placement Tracker 2024</p>
      </footer>
    </div>
  );
}

export default App;
