import React from 'react';
import './SectionHeader.css';

const SectionHeader = ({ subtitle, title, action, titleId }) => {
  return (
    <div className="section-header mb-4">
      <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
        <div>
          <p className="sh-subtitle mb-2">{subtitle}</p>
          <h2 className="sh-title mb-0" id={titleId}>{title}</h2>
        </div>
        {action && <div className="section-action">{action}</div>}
      </div>
    </div>
  );
};

export default SectionHeader;
