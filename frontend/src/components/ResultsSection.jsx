import React from 'react';

const ResultsSection = ({ results }) => {
  const { successEmails, failedEmails } = results;

  if (failedEmails.length === 0 && successEmails.length === 0) {
    return null;
  }

  return (
    <div className="results-section">
      <h3>📊 Sending Results</h3>
      
      {successEmails.length > 0 && (
        <div className="result-card success">
          <div className="result-header">
            <span className="result-icon">✅</span>
            <h4>Successfully Sent ({successEmails.length})</h4>
          </div>
          <div className="result-content">
            <div className="email-list">
              {successEmails.map((email, idx) => (
                <span key={idx} className="email-tag success">{email}</span>
              ))}
            </div>
          </div>
        </div>
      )}
      
      {failedEmails.length > 0 && (
        <div className="result-card failed">
          <div className="result-header">
            <span className="result-icon">❌</span>
            <h4>Failed to Send ({failedEmails.length})</h4>
          </div>
          <div className="result-content">
            <div className="failed-list">
              {failedEmails.map((f, idx) => (
                <div key={idx} className="failed-item">
                  <span className="email-tag failed">{f.email}</span>
                  <span className="error-reason">{f.error}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultsSection;