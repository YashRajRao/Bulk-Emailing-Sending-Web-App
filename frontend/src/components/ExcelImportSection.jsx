
import React from 'react';
import { CalendarDaysIcon, HandRaisedIcon } from '@heroicons/react/24/outline';

const ExcelImportSection = ({
  emails,
  loading,
  uploadingExcel,
  updateFormData,
  updateFormState,
  showNotification
}) => {

  const handleExcelUpload = async (file) => {
    if (!file) return;
    
    const allowedTypes = ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 
                         'application/vnd.ms-excel', 'text/csv'];
    
    if (!allowedTypes.includes(file.type) && !file.name.match(/\.(xlsx|xls|csv)$/i)) {
      showNotification('Please upload a valid Excel file (.xlsx, .xls, .csv)', 'error');
      return;
    }
    
    if (file.size > 10 * 1024 * 1024) {
      showNotification('File size should be less than 10MB', 'error');
      return;
    }
    
    updateFormState('uploadingExcel', true);
    
    const formData = new FormData();
    formData.append('excelFile', file);

    try {
      const res = await fetch('http://localhost:5000/api/upload-excel', {
        method: 'POST',
        body: formData
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        showNotification(data.message || 'Error uploading Excel file', 'error');
        return;
      }
      
      if (data.emails && data.emails.length > 0) {
        const currentEmails = emails ? emails.split(',').map(e => e.trim()).filter(e => e) : [];
        const allEmails = [...new Set([...currentEmails, ...data.emails])];
        
        if (allEmails.length > 50) {
          showNotification('Total emails exceed 50 limit. Only first 50 will be used.', 'warning');
          updateFormData('emails', allEmails.slice(0, 50).join(', '));
          updateFormState('emailCount', 50);
        } else {
          updateFormData('emails', allEmails.join(', '));
          updateFormState('emailCount', allEmails.length);
        }
        
        let message = `Imported ${data.emails.length} valid emails`;
        if (data.invalid && data.invalid.length > 0) {
          message += `. ${data.invalid.length} invalid emails skipped.`;
          showNotification(message, 'warning');
        } else {
          showNotification(message + '!', 'success');
        }
      } else {
        showNotification('No valid emails found in the Excel file', 'warning');
      }
      
    } catch (error) {
      console.error('Excel upload error:', error);
      showNotification('Failed to upload Excel file', 'error');
    } finally {
      updateFormState('uploadingExcel', false);
      const fileInput = document.getElementById('excelFileInput');
      if (fileInput) fileInput.value = '';
    }
  };

  const downloadTemplate = async () => {
    try {
      showNotification('Downloading template...', 'info');
      
      const response = await fetch('http://localhost:5000/api/download-email-template');
      
      if (!response.ok) {
        throw new Error('Failed to download template');
      }
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'email-list-template.xlsx';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      
      showNotification('Template downloaded successfully!', 'success');
    } catch (error) {
      console.error('Download error:', error);
      showNotification('Failed to download template', 'error');
    }
  };

  return (
    <div className="relative isolate overflow-hidden bg-gradient-to-br from-indigo-50 to-white py-12 sm:py-20 lg:py-28 xl:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-12 sm:gap-x-12 sm:gap-y-16 lg:max-w-none lg:grid-cols-2 lg:gap-y-20">
          
          {/* Left Section - Enhanced */}
          <div className="max-w-xl lg:max-w-lg">
            <div className="mb-6">
              <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700 ring-1 ring-inset ring-indigo-700/10">
                📊 Excel Import
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 leading-tight">
              Upload your 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                <br className="hidden sm:block" />Excel file
              </span> to get started
            </h2>
            
            <p className="mt-6 sm:mt-8 text-lg sm:text-xl leading-7 sm:leading-8 text-gray-600 font-medium">
              Easily upload your Excel sheet to import data in seconds.
              Our system processes your file <span className="font-semibold text-indigo-600">securely and accurately</span>, helping you manage and send bulk emails effortlessly.
            </p>
            
            <div className="mt-8 sm:mt-10 lg:mt-12">
              <div className="bg-white rounded-2xl shadow-xl shadow-indigo-100/50 border border-indigo-100 p-6 sm:p-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                   File Upload Center
                </h3>
                
                <div className="space-y-4">
                  {/* Hidden file input */}
                  <input
                    id="excelFileInput"
                    type="file"
                    className="hidden"
                    accept=".xlsx,.xls,.csv"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) handleExcelUpload(file);
                    }}
                    disabled={loading || uploadingExcel}
                  />
                  
                  {/* Upload Area */}
                  <div className="border-2 border-dashed border-indigo-300 rounded-xl p-6 text-center hover:border-indigo-400 transition-colors duration-200">
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
                        <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                      </div>
                      <p className="text-base text-gray-600 mb-2">Drag & drop your file here, or</p>
                      <label 
                        htmlFor="excelFileInput" 
                        className={`
                          inline-flex items-center justify-center rounded-xl px-6 py-3
                          text-base font-semibold text-white cursor-pointer transition-all duration-200
                          ${(loading || uploadingExcel) 
                            ? 'bg-gray-400 cursor-not-allowed' 
                            : 'bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 hover:scale-105 shadow-lg hover:shadow-xl'
                          }
                        `}
                        style={{ WebkitTapHighlightColor: 'transparent' }}
                      >
                        {uploadingExcel ? (
                          <div className="flex items-center">
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                            Processing...
                          </div>
                        ) : (
                          <>
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                            </svg>
                            Upload Excel File
                          </>
                        )}
                      </label>
                    </div>
                  </div>
                  
                  {/* Download Template Button */}
                  <div className="flex items-center justify-between bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-green-800">Need a template?</p>
                        <p className="text-sm text-green-600">Download our sample Excel file</p>
                      </div>
                    </div>
                    <button
                      type="button" 
                      className="rounded-xl bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700
                                px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200
                                disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed
                                hover:scale-105 shadow-lg hover:shadow-xl"
                      onClick={downloadTemplate}
                      disabled={loading || uploadingExcel}
                      style={{ WebkitTapHighlightColor: 'transparent' }}
                    >
                     Download
                    </button>
                  </div>
                  
                  {/* File Requirements */}
                  <div className="bg-gray-50 rounded-xl p-4 ">
                    <h4 className="font-medium text-gray-900 mb-2  ">File Requirements:</h4>
                    <ul className="text-base text-gray-600 space-y-1">
                      <li className="flex items-center">
                        <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full mr-2"></span>
                        Supported formats: .xlsx, .xls, .csv
                      </li>
                      <li className="flex items-center">
                        <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full mr-2"></span>
                        Maximum file size: 10MB
                      </li>
                      <li className="flex items-center">
                        <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full mr-2"></span>
                        Email column should be labeled "Email"
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Section - Enhanced Cards */}
          <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:pt-8">
            <div className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-xl shadow-indigo-100/50 border border-indigo-100 hover:shadow-2xl hover:shadow-indigo-200/50 transition-all duration-300 hover:-translate-y-1">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-transparent"></div>
              <div className="relative">
                <div className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-600 p-2 shadow-lg">
                  <CalendarDaysIcon className="w-8 h-8 text-white" />
                </div>
                <h3 className="mt-6 text-xl sm:text-2xl font-bold text-gray-900">
                   Excel Import
                </h3>
                <p className="mt-4 text-base sm:text-lg leading-7 text-gray-600">
                  Supports .xlsx, .xls, and .csv files up to 10MB. Our intelligent parser automatically detects email columns and validates addresses.
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex items-center gap-2 bg-indigo-50 rounded-full px-3 py-1">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                    <span className="text-sm font-medium text-indigo-700">Auto Detection</span>
                  </div>
                  <div className="flex items-center gap-2 bg-green-50 rounded-full px-3 py-1">
                    <span className="text-sm font-medium text-green-700">Secure Upload</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-xl shadow-green-100/50 border border-green-100 hover:shadow-2xl hover:shadow-green-200/50 transition-all duration-300 hover:-translate-y-1">
              <div className="absolute inset-0 bg-gradient-to-br from-green-50/50 to-transparent"></div>
              <div className="relative">
                <div className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-green-600 p-2 shadow-lg">
                  <HandRaisedIcon className="w-8 h-8 text-white" />
                </div>
                <h3 className="mt-6 text-xl sm:text-2xl font-bold text-gray-900">
                   Template Available
                </h3>
                <p className="mt-4 text-base sm:text-lg leading-7 text-gray-600">
                  Download our sample template for easy bulk import. Pre-formatted with proper column headers and example data for quick setup.
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex items-center gap-2 bg-green-50 rounded-full px-3 py-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium text-green-700">Ready to Use</span>
                  </div>
                  <div className="flex items-center gap-2 bg-blue-50 rounded-full px-3 py-1">
                    <span className="text-sm font-medium text-blue-700">Easy Setup</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Enhanced Background Decoration */}
      <div className="absolute inset-x-0 top-0 -z-10 transform-gpu overflow-hidden blur-3xl">
        <div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-indigo-200 to-purple-200 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
        />
      </div>
      
      <div className="absolute inset-x-0 bottom-0 -z-10 transform-gpu overflow-hidden blur-3xl">
        <div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
          className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-green-200 to-indigo-200 opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
        />
      </div>
    </div>
  );
};

export default ExcelImportSection;