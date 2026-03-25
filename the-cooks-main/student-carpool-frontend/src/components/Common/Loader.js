import React from 'react';
import '../../styles/components/Loader.css';

const Loader = ({ fullScreen = true, message = 'Loading...' }) => {
  return (
    <div className={`loader-container ${fullScreen ? 'fullscreen' : ''}`}>
      <div className="loader-spinner"></div>
      <p className="loader-message">{message}</p>
    </div>
  );
};

export default Loader;
