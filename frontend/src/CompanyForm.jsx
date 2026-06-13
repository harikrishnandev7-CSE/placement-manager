/* ============================================
   CompanyForm.jsx - The Form Component
   Handles Add and Edit operations
   ============================================ */

import { useState, useEffect } from "react";

// Status options available in the dropdown
const STATUS_OPTIONS = ["Applied", "Interview", "Selected", "Rejected"];

// Empty form state — defined once so we can reuse it when resetting
const EMPTY_FORM = {
  companyName: "",
  role: "",
  package: "",
  applicationDate: "",
  status: "Applied",
};

// ============================================
// CompanyForm Component
// Props received from App.jsx:
//   - onSubmit: function to call when form is submitted
//   - editingCompany: the company object we want to edit (null if adding)
//   - onCancelEdit: function to cancel editing mode
//   - message: { text, type } object to show success/error notification
// ============================================
function CompanyForm({ onSubmit, editingCompany, onCancelEdit, message }) {
  // useState hook: creates a piece of state and a function to update it
  // formData holds the values of all form fields
  const [formData, setFormData] = useState(EMPTY_FORM);

  // useEffect hook: runs code when certain values change
  // Here, when editingCompany changes, we fill the form with that company's data
  useEffect(() => {
    if (editingCompany) {
      // If we are editing, pre-fill the form with existing data
      setFormData({
        companyName: editingCompany.companyName,
        role: editingCompany.role,
        package: editingCompany.package,
        applicationDate: editingCompany.applicationDate,
        status: editingCompany.status,
      });
    } else {
      // If we are not editing, reset the form to empty
      setFormData(EMPTY_FORM);
    }
  }, [editingCompany]); // This effect runs whenever editingCompany changes

  // This function runs every time the user types in any input field
  // It updates the specific field in formData
  function handleChange(e) {
    const { name, value } = e.target; // Get which field changed and its new value
    setFormData((prev) => ({
      ...prev,      // Keep all other fields the same (spread operator)
      [name]: value, // Update only the field that changed
    }));
  }

  // This function runs when the form is submitted
  function handleSubmit(e) {
    e.preventDefault(); // Prevent page from refreshing (default browser behavior)

    // Basic client-side check before sending to backend
    if (!formData.companyName.trim() || !formData.role.trim()) {
      alert("Please fill in all required fields!");
      return;
    }

    // resetForm: a function we pass UP to App.jsx so it can clear the form
    // after the backend confirms the company was added successfully
    function resetForm() {
      setFormData(EMPTY_FORM);
    }

    // Call the onSubmit function passed from App.jsx
    // We pass both formData AND resetForm so App can trigger the reset
    onSubmit(formData, resetForm);
  }

  return (
    <div className="form-container">
      {/* Show different title depending on whether we're adding or editing */}
      <h2 className="form-title">
        {editingCompany ? "✏️ Update Company" : "➕ Add Company"}
      </h2>

      <form onSubmit={handleSubmit} className="company-form">
        {/* Company Name Field */}
        <div className="form-group">
          <label htmlFor="companyName">Company Name *</label>
          <input
            type="text"
            id="companyName"
            name="companyName" /* name must match the key in formData */
            value={formData.companyName}
            onChange={handleChange}
            placeholder="e.g. Google, TCS, Infosys"
            required
          />
        </div>

        {/* Role Field */}
        <div className="form-group">
          <label htmlFor="role">Role *</label>
          <input
            type="text"
            id="role"
            name="role"
            value={formData.role}
            onChange={handleChange}
            placeholder="e.g. Software Engineer, Data Analyst"
            required
          />
        </div>

        {/* Package Field */}
        <div className="form-group">
          <label htmlFor="package">Package (LPA) *</label>
          <input
            type="number"
            id="package"
            name="package"
            value={formData.package}
            onChange={handleChange}
            placeholder="e.g. 12"
            min="0"
            step="0.1"
            required
          />
        </div>

        {/* Application Date Field */}
        <div className="form-group">
          <label htmlFor="applicationDate">Application Date *</label>
          <input
            type="date"
            id="applicationDate"
            name="applicationDate"
            value={formData.applicationDate}
            onChange={handleChange}
            required
          />
        </div>

        {/* Status Dropdown */}
        <div className="form-group">
          <label htmlFor="status">Status *</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            required
          >
            {/* Loop through STATUS_OPTIONS array to create dropdown items */}
            {STATUS_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {/* Action Buttons */}
        <div className="form-buttons">
          {/* Show different button text based on mode */}
          <button type="submit" className="btn btn-primary">
            {editingCompany ? "Update Company" : "Add Company"}
          </button>

          {/* Only show Cancel button when in edit mode */}
          {editingCompany && (
            <button
              type="button"  /* type="button" prevents form submission */
              onClick={onCancelEdit}
              className="btn btn-secondary"
            >
              Cancel
            </button>
          )}
        </div>

        {/* ✅ SUCCESS / ❌ ERROR MESSAGE
            Appears right inside the form card, below the buttons.
            message.text is empty by default, so nothing shows until an action happens. */}
        {message.text && (
          <div className={`form-message form-message-${message.type}`}>
            <span>{message.type === "success" ? "✅" : "❌"}</span>
            <span>{message.text}</span>
          </div>
        )}
      </form>
    </div>
  );
}

export default CompanyForm;
