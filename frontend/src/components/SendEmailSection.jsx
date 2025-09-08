
// export default SubjectSection;
import React from "react";
import { CalendarDaysIcon, HandRaisedIcon } from "@heroicons/react/24/outline";

const SubjectSection = ({ subject, loading, updateFormData, description, image, emailCount }) => {

  const removeFile = () => {
    updateFormData('image', null);
    const fileInput = document.getElementById('fileInput');
    if (fileInput) fileInput.value = '';
  };

  return (
    <div className="relative isolate overflow-hidden bg-gradient-to-br from-purple-50 to-white py-12 sm:py-20 lg:py-28 xl:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-12 sm:gap-x-12 sm:gap-y-16 lg:max-w-none lg:grid-cols-2 lg:gap-y-20">
          
          {/* Left Section - Enhanced */}
          <div className="max-w-xl lg:max-w-lg">
            <div className="mb-6">
              <span className="inline-flex items-center rounded-full bg-purple-50 px-3 py-1 text-sm font-medium text-purple-700 ring-1 ring-inset ring-purple-700/10">
                Compose Email
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 leading-tight">
              Send a 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                <br className="hidden sm:block" />Mail
              </span>
            </h2>
            
            <p className="mt-6 sm:mt-8 text-lg sm:text-xl leading-7 sm:leading-8 text-gray-600 font-medium">
              Compose your email with subject, message, and optional attachments to send to your 
              <span className="font-semibold text-purple-600"> recipients</span>.
            </p>
            
            <div className="mt-8 sm:mt-10">
              <div className="bg-white rounded-2xl shadow-xl shadow-purple-100/50 border border-purple-100 p-6 sm:p-8">
                <div className="space-y-6">
                  
                  {/* Subject Field */}
                  <div>
                    <label className="block text-gray-900 text-base font-semibold mb-3">
                       Email Subject
                    </label>
                    <textarea
                      value={subject}
                      required
                      onChange={(e) => updateFormData("subject", e.target.value)}
                      disabled={loading}
                      placeholder="Enter your compelling subject line..."
                      rows={2}
                      style={{ fontSize: '16px' }}
                      className="block w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 
                                text-base text-gray-900 shadow-sm transition-all duration-200
                                placeholder:text-gray-400  focus:outline-none resize-none
                                hover:border-gray-300 hover:bg-white
                                disabled:bg-gray-100 disabled:cursor-not-allowed min-h-[48px] sm:min-h-auto"
                    />
                  </div>

                  {/* Message Content Field */}
                  <div>
                    <label className="block text-gray-900 text-base font-semibold mb-3">
                       Message Content
                    </label>
                    <textarea
                      value={description}
                      onChange={(e) => updateFormData("description", e.target.value)}
                      required
                      disabled={loading}
                      placeholder="Write your engaging email message here..."
                      rows={5}
                      style={{ fontSize: '16px' }}
                      className="block w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-3 
                                text-base text-gray-900 shadow-sm transition-all duration-200
                                placeholder:text-gray-400 focus:outline-none  resize-none
                                hover:border-gray-300 hover:bg-white
                                disabled:bg-gray-100 disabled:cursor-not-allowed min-h-[120px]"
                    />
                  </div>

                  {/* File Upload */}
                  <div>
                    <label className="block text-gray-900 text-base font-semibold mb-3">
                       Attachment (Optional)
                    </label>
                    
                    {/* Hidden file input */}
                    <input
                      id="fileInput"
                      type="file"
                      className="hidden"
                      accept="image/*,.pdf,.doc,.docx"
                      onChange={e => updateFormData('image', e.target.files[0])}
                      disabled={loading}
                    />
                    
                    {/* File upload area */}
                    <div className="relative">
                      <label 
                        htmlFor="fileInput"
                        className={`
                          block w-full rounded-xl border-2 border-dashed border-purple-300 
                          bg-purple-50/50 px-6 py-8 text-center cursor-pointer
                          hover:border-purple-400 hover:bg-purple-50 transition-all duration-200
                          ${loading ? 'cursor-not-allowed opacity-50' : ''}
                          touch-manipulation select-none
                        `}
                        style={{ WebkitTapHighlightColor: 'transparent' }}
                      >
                        <div className="flex flex-col items-center">
                          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                            </svg>
                          </div>
                          <span className="text-gray-900 text-base font-medium mb-1">
                            {image ? image.name : 'Click to attach file'}
                          </span>
                          <span className="text-gray-500 text-sm">
                            Images, PDF, Word docs • Max 5MB
                          </span>
                        </div>
                      </label>

                      {/* Remove file button */}
                      {image && (
                        <button
                          type="button"
                          onClick={removeFile}
                          disabled={loading}
                          className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 hover:bg-red-600 
                                    text-white rounded-full flex items-center justify-center text-lg
                                    disabled:opacity-50 disabled:cursor-not-allowed shadow-lg
                                    touch-manipulation select-none transition-all duration-200
                                    hover:scale-110"
                          style={{ WebkitTapHighlightColor: 'transparent' }}
                        >
                          ×
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Email count status */}
                  <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl p-4 border border-gray-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className={`w-3 h-3 rounded-full mr-2 ${
                          emailCount === 0 
                            ? 'bg-gray-400' 
                            : emailCount > 50 
                              ? 'bg-red-500 animate-pulse' 
                              : 'bg-green-500'
                        }`}></div>
                        <span className="text-base font-medium text-gray-700">
                          Recipients Status
                        </span>
                      </div>
                      <span className={`text-base font-bold ${
                        emailCount === 0 
                          ? 'text-gray-500' 
                          : emailCount > 50 
                            ? 'text-red-600' 
                            : 'text-green-600'
                      }`}>
                        {emailCount}/50
                      </span>
                    </div>
                    
                    <div className="mt-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-500 ${
                            emailCount > 50 
                              ? 'bg-gradient-to-r from-red-500 to-red-600' 
                              : 'bg-gradient-to-r from-green-500 to-green-600'
                          }`}
                          style={{ width: `${Math.min((emailCount / 50) * 100, 100)}%` }}
                        ></div>
                      </div>
                      <p className={`text-xm mt-1 ${
                        emailCount === 0 
                          ? 'text-gray-500' 
                          : emailCount > 50 
                            ? 'text-red-600' 
                            : 'text-green-600'
                      }`}>
                        {emailCount === 0 
                          ? 'No recipients selected' 
                          : emailCount > 50 
                            ? `${emailCount} emails - exceeds limit of 50` 
                            : `${emailCount} recipients ready to receive email`
                        }
                      </p>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button 
                    type="submit" 
                    disabled={loading || emailCount > 50 || emailCount === 0}
                    className={`
                      w-full rounded-xl px-6 py-4 text-xl font-semibold text-white
                      min-h-[56px] sm:min-h-[48px] shadow-lg hover:shadow-xl
                      touch-manipulation select-none
                      transition-all duration-200 transform hover:scale-105 active:scale-95
                      focus:outline-2 focus:outline-offset-2 focus:outline-purple-500
                      ${loading 
                        ? 'bg-gradient-to-r from-gray-400 to-gray-500 cursor-not-allowed' 
                        : emailCount === 0 
                          ? 'bg-gradient-to-r from-gray-400 to-gray-500 cursor-not-allowed' 
                          : emailCount > 50 
                            ? 'bg-gradient-to-r from-red-500 to-red-600 cursor-not-allowed' 
                            : 'bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700'
                      }
                    `}
                    style={{ WebkitTapHighlightColor: 'transparent' }}
                  >
                    {loading ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                        <span>Sending emails...</span>
                      </div>
                    ) : emailCount === 0 ? (
                      <span>Send Email</span>
                    ) : emailCount > 50 ? (
                      <span> Too many emails (max 50)</span>
                    ) : (
                      <span> Send to {emailCount} recipients</span>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Section - Enhanced Cards */}
          <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:pt-8">
            <div className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-xl shadow-purple-100/50 border border-purple-100 hover:shadow-2xl hover:shadow-purple-200/50 transition-all duration-300 hover:-translate-y-1">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 to-transparent"></div>
              <div className="relative">
                <div className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 p-2 shadow-lg">
                  <CalendarDaysIcon className="w-8 h-8 text-white" />
                </div>
                <h3 className="mt-6 text-xl sm:text-2xl font-bold text-gray-900">
                   Rich Content
                </h3>
                <p className="mt-4 text-base sm:text-lg leading-7 text-gray-600">
                  Add subject, message content, and file attachments to create engaging emails. Support for images, documents, and rich formatting.
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex items-center gap-2 bg-purple-50 rounded-full px-3 py-1">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-sm font-medium text-purple-700">Rich Editor</span>
                  </div>
                  <div className="flex items-center gap-2 bg-green-50 rounded-full px-3 py-1">
                    <span className="text-sm font-medium text-green-700">Attachments</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-xl shadow-blue-100/50 border border-blue-100 hover:shadow-2xl hover:shadow-blue-200/50 transition-all duration-300 hover:-translate-y-1">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent"></div>
              <div className="relative">
                <div className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 p-2 shadow-lg">
                  <HandRaisedIcon className="w-8 h-8 text-white" />
                </div>
                <h3 className="mt-6 text-xl sm:text-2xl font-bold text-gray-900">
                   File Support
                </h3>
                <p className="mt-4 text-base sm:text-lg leading-7 text-gray-600">
                  Supports images, PDFs, and Word documents up to 5MB in size. Secure file handling with virus scanning and validation.
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex items-center gap-2 bg-blue-50 rounded-full px-3 py-1">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium text-blue-700">Secure Upload</span>
                  </div>
                  <div className="flex items-center gap-2 bg-yellow-50 rounded-full px-3 py-1">
                    <span className="text-sm font-medium text-yellow-700">5MB Max</span>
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
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-purple-200 to-pink-200 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
        />
      </div>
      
      <div className="absolute inset-x-0 bottom-0 -z-10 transform-gpu overflow-hidden blur-3xl">
        <div
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
          className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-blue-200 to-purple-200 opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
        />
      </div>
    </div>
  );
};

export default SubjectSection;