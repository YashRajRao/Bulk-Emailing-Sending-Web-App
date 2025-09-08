import React from "react";
import RecipientsSection from "./RecipientsSection";
import ExcelImportSection from "./ExcelImportSection";
import SubjectSection from "./SendEmailSection";

const EmailFormFields = ({
  formData,
  formState,
  updateFormData,
  updateFormState,
  updateResults,
  showNotification,
  isValidEmail,
  clearForm,
}) => {
  const handleSubmit = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (document.activeElement) {
      document.activeElement.blur();
    }

    updateFormState("loading", true);
    updateResults({ successEmails: [], failedEmails: [] });
    updateFormState("loading", true);
    updateResults({ successEmails: [], failedEmails: [] });

    // Validate
    const emailArr = formData.emails
      .split(",")
      .map((e) => e.trim())
      .filter((e) => e);

    if (emailArr.length === 0) {
      showNotification("Please enter at least one email address", "error");
      updateFormState("loading", false);
      return;
    }

    if (emailArr.length > 50) {
      showNotification("Maximum 50 emails allowed per batch", "error");
      updateFormState("loading", false);
      return;
    }

    if (formData.image && formData.image.size > 5 * 1024 * 1024) {
      showNotification("Attachment size should be less than 5MB", "error");
      updateFormState("loading", false);
      return;
    }

    const formDataToSend = new FormData();
    formDataToSend.append("emails", formData.emails);
    formDataToSend.append("subject", formData.subject);
    formDataToSend.append("description", formData.description);
    if (formData.image) formDataToSend.append("image", formData.image);

    try {
      const res = await fetch("http://localhost:5000/api/send-emails", {
        method: "POST",
        body: formDataToSend,
        mode: "cors",
        credentials: "include",
        headers: {
          Accept: "application/json",
        },
      });

      const data = await res.json();

      if (!res.ok) {
        showNotification(data.message || "Error sending emails", "error");
        updateFormState("loading", false);
        return;
      }

      updateResults({
        successEmails: data.success || [],
        failedEmails: data.failed || [],
      });

      updateFormState("loading", false);

      if (data.summary) {
        showNotification(
          `Process completed! Sent: ${data.summary.sent}, Failed: ${data.summary.failed}`,
          data.summary.failed === 0 ? "success" : "warning"
        );
      }

      // Clear form if all successful
      if (data.failed.length === 0) {
        clearForm();

         const fileInput = document.getElementById('fileInput');
  if (fileInput) {
    fileInput.value = '';
  }
      }
    } catch (error) {
      console.error("Submit error:", error);
      showNotification("Server error! Please try again.", "error");
      updateFormState("loading", false);
    }
  };

  return (
    <form className="email-form" onSubmit={handleSubmit}>
      <RecipientsSection
        emails={formData.emails}
        emailCount={formState.emailCount}
        loading={formState.loading}
        updateFormData={updateFormData}
        updateFormState={updateFormState}
        showNotification={showNotification}
        isValidEmail={isValidEmail}
      />

      <ExcelImportSection
        emails={formData.emails}
        loading={formState.loading}
        uploadingExcel={formState.uploadingExcel}
        updateFormData={updateFormData}
        updateFormState={updateFormState}
        showNotification={showNotification}
      />

      <SubjectSection
        subject={formData.subject}
        loading={formState.loading}
        updateFormData={updateFormData}
        description={formData.description}
        image={formData.image}
        emailCount={formState.emailCount}
      />
    </form>
  );
};

export default EmailFormFields;
