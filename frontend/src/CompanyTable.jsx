/* ============================================
   CompanyTable.jsx - The Table Component
   Displays all companies in a tabular format
   with Edit and Delete action buttons
   ============================================ */

// ============================================
// CompanyTable Component
// Props received from App.jsx:
//   - companies: array of all company objects
//   - onEdit: function to start editing a company
//   - onDelete: function to delete a company
// ============================================
function CompanyTable({ companies, onEdit, onDelete }) {

  // Helper function: returns a CSS class name based on status
  // This lets us style each status badge differently
  function getStatusClass(status) {
    switch (status) {
      case "Applied":    return "status-applied";
      case "Interview":  return "status-interview";
      case "Selected":   return "status-selected";
      case "Rejected":   return "status-rejected";
      default:           return "";
    }
  }

  // If there are no companies yet, show a helpful message
  if (companies.length === 0) {
    return (
      <div className="table-container">
        <h2 className="table-title">📋 Companies Applied</h2>
        <div className="empty-state">
          <p>🎯 No companies added yet.</p>
          <p>Use the form above to add your first application!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="table-container">
      <h2 className="table-title">
        📋 Companies Applied
        {/* Show total count of applications */}
        <span className="company-count">{companies.length} applications</span>
      </h2>

      {/* Wrap table in a div to enable horizontal scrolling on small screens */}
      <div className="table-wrapper">
        <table className="company-table">
          {/* Table Header */}
          <thead>
            <tr>
              <th>ID</th>
              <th>Company Name</th>
              <th>Role</th>
              <th>Package (LPA)</th>
              <th>Application Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          {/* Table Body - Loop through companies array */}
          <tbody>
            {/* .map() creates one <tr> for each company in the array */}
            {companies.map((company) => (
              /* key prop: React needs a unique key to track list items efficiently */
              <tr key={company.id}>
                <td>#{company.id}</td>
                <td className="company-name">{company.companyName}</td>
                <td>{company.role}</td>
                <td>₹{company.package} LPA</td>
                <td>{company.applicationDate}</td>
                <td>
                  {/* Status badge with dynamic CSS class for color coding */}
                  <span className={`status-badge ${getStatusClass(company.status)}`}>
                    {company.status}
                  </span>
                </td>
                <td className="actions-cell">
                  {/* Edit button - passes the whole company object to onEdit */}
                  <button
                    onClick={() => onEdit(company)}
                    className="btn btn-edit"
                    title="Edit this company"
                  >
                    ✏️ Edit
                  </button>

                  {/* Delete button - passes only the company ID to onDelete */}
                  <button
                    onClick={() => onDelete(company.id, company.companyName)}
                    className="btn btn-delete"
                    title="Delete this company"
                  >
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CompanyTable;
