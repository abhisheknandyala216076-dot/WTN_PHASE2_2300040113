import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, role } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    return (
      <div className="access-denied-card">
        <h2>403 — Access Restricted</h2>
        <p>
          Your current role (<strong>{role}</strong>) does not have permission to view this page.
        </p>
        <p>Required role(s): {allowedRoles.join(', ')}</p>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
