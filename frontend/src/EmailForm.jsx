import React, { useState } from 'react';
import NotificationComponent from './components/NotificationComponent';
import FormHeader from './components/FormHeader';
import EmailFormFields from './components/EmailFormFields';
import ResultsSection from './components/ResultsSection';

function EmailForm() {
  // State management
  const [formData, setFormData] = useState({
    emails: '',
    subject: '',
    description: '',
    image: null
  });
  
  const [formState, setFormState] = useState({
    loading: false,
    uploadingExcel: false,
    emailCount: 0
  });
  
  const [results, setResults] = useState({
    successEmails: [],
    failedEmails: []
  });
  
  const [notification, setNotification] = useState(null);

  // Helper functions
  const showNotification = (message, type = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 5000);
  };

  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Form handlers
  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const updateFormState = (field, value) => {
    setFormState(prev => ({ ...prev, [field]: value }));
  };

  const updateResults = (results) => {
    setResults(results);
  };

  const clearForm = () => {
    setFormData({
      emails: '',
      subject: '',
      description: '',
      image: null
    });
    setFormState({
      loading: false,
      uploadingExcel: false,
      emailCount: 0
    });
    setResults({
      successEmails: [],
      failedEmails: []
    });
  };

  return (
    <div className="email-form-container">
      <NotificationComponent 
        notification={notification}
        onClose={() => setNotification(null)}
      />
      
      <FormHeader />
      
      <EmailFormFields
        formData={formData}
        formState={formState}
        updateFormData={updateFormData}
        updateFormState={updateFormState}
        updateResults={updateResults}
        showNotification={showNotification}
        isValidEmail={isValidEmail}
        clearForm={clearForm}
      />

      
      
      <ResultsSection results={results} />
    </div>
  );
}

export default EmailForm;