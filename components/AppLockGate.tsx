
import React, { useEffect, useState } from 'react';
import { useLocation, Navigate } from 'react-router-dom';
import { securityService } from '../services/security';

const AppLockGate: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const [isLocked, setIsLocked] = useState(false);

  useEffect(() => {
    // Check if we should lock
    const shouldLock = !securityService.isSessionValid() && location.pathname !== '/unlock' && location.pathname !== '/login';
    setIsLocked(shouldLock);

    // Update last activity
    if (!shouldLock) {
      sessionStorage.setItem('mkiq_last_auth', Date.now().toString());
    }
  }, [location.pathname]);

  if (isLocked) {
    return <Navigate to="/unlock" state={{ from: location.pathname }} replace />;
  }

  return <>{children}</>;
};

export default AppLockGate;
