/* ============================================
   Message.jsx - Success / Error Message Component
   Shows a temporary notification to the user
   ============================================ */

// ============================================
// Message Component
// Props:
//   - text: the message string to display
//   - type: "success" or "error" (controls styling)
// ============================================
function Message({ text, type }) {
  // If there is no message text, render nothing
  if (!text) return null;

  return (
    <div className={`message message-${type}`}>
      {/* Show checkmark for success, X for error */}
      <span className="message-icon">
        {type === "success" ? "✅" : "❌"}
      </span>
      <span>{text}</span>
    </div>
  );
}

export default Message;
