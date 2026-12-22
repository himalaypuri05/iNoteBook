import React from "react";

function Alert(props) {
  const capitalize = (word) => {
    if (word === "danger") {
      word = "error";
    }
    const lower = word.toLowerCase();
    return lower.charAt(0).toUpperCase() + lower.slice(1);
  };

  const getAlertClass = (type) => {
    return type === "danger" ? "alert-danger" : "alert-success";
  };

  if (!props.alert) {
    return null;
  }

  return (
    <div
      style={{
        position: "fixed",
        top: "75px",
        right: "20px",
        zIndex: 1050,
        minWidth: "280px",
        maxWidth: "90vw",
      }}
    >
      <div
        className={`alert ${getAlertClass(props.alert.type)} border-0 text-white alert-dismissible fade show shadow-sm mb-0`}
        style={{
          backgroundColor:
            props.alert.type === "danger"
              ? "rgba(239, 68, 68, 0.95)"
              : "rgba(16, 185, 129, 0.95)",
          borderRadius: "10px",
        }}
        role="alert"
      >
        <div className="d-flex align-items-center">
          <i
            className={`fa-solid ${
              props.alert.type === "danger"
                ? "fa-triangle-exclamation"
                : "fa-circle-check"
            } me-2`}
          ></i>
          <div>
            <strong>{capitalize(props.alert.type)}</strong>: {props.alert.msg}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Alert;
