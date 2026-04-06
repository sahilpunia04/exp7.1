import React from "react";

const ErrorAlert = ({ message }) => (
  <div className="container mt-4">
    <div className="alert alert-danger text-center">
      {message}
    </div>
  </div>
);

export default ErrorAlert;