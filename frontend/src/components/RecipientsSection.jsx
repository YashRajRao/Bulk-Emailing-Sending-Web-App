

import React from "react";
import { CalendarDaysIcon, HandRaisedIcon } from "@heroicons/react/24/outline";

const RecipientsSection = ({
  emails,
  emailCount,
  loading,
  updateFormData,
  updateFormState,
  showNotification,
  isValidEmail,
}) => {
  const handleEmailChange = (e) => {
    const value = e.target.value;
    updateFormData("emails", value);

    if (value.trim()) {
      const emailList = value
        .split(",")
        .map((e) => e.trim())
        .filter((e) => e);
      const validEmails = emailList.filter((email) => isValidEmail(email));
      updateFormState("emailCount", validEmails.length);

      if (emailList.length !== validEmails.length) {
        const invalidCount = emailList.length - validEmails.length;
        // showNotification(
        //   `${invalidCount} invalid email(s) detected`,
        //   "warning"
        // );
      }
    } else {
      updateFormState("emailCount", 0);
    }
  };

  const clearAllEmails = () => {
    updateFormData("emails", "");
    updateFormState("emailCount", 0);
    showNotification("All emails cleared!", "info");
  };

  return (
    <div className="relative isolate overflow-hidden bg-gradient-to-br from-gray-50 to-white py-12 sm:py-20 lg:py-28 xl:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-12 sm:gap-x-12 sm:gap-y-16 lg:max-w-none lg:grid-cols-2 lg:gap-y-20">
          
          {/* Left Section - Enhanced */}
          <div className="max-w-xl lg:max-w-lg">
            <div className="mb-6">
              <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
                ✨ Bulk Email Service
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 leading-tight">
              Empowering your communication with 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                <br className="hidden sm:block" /> multiple emails
              </span> at a time
            </h2>
            
            <p className="mt-6 sm:mt-8 text-lg sm:text-xl leading-7 sm:leading-8 text-gray-600 font-medium">
              Enter email addresses separated by commas. You can send emails to
              up to <span className="font-semibold text-blue-600">50 recipients</span> at once.
            </p>
            
            <div className="mt-8 sm:mt-10 lg:mt-12">
              <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-200 p-6 sm:p-8">
                <label htmlFor="email-address" className="block text-base font-semibold text-gray-900 mb-3">
                  Email Recipients
                </label>
                
                <div className="space-y-4">
                  <textarea
                    id="email-address"
                    name="email"
                    rows={4}
                    value={emails}
                    onChange={handleEmailChange}
                    placeholder="example1@email.com, example2@email.com, example3@email.com..."
                    disabled={loading}
                    style={{ fontSize: '16px' }}
                    className="w-full rounded-xl border-2 border-gray-200 bg-gray-50 px-4 py-4
                              text-base text-gray-900 shadow-sm transition-all duration-200
                              placeholder:text-gray-400 focus:outline-none
                              focus:ring-4 focus:ring-blue-500/10 resize-none
                              hover:border-gray-300 hover:bg-white "
                  />
                  
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                    <button
                      type="button"
                      onClick={clearAllEmails}
                      disabled={loading || !emails.trim()}
                      className="flex-1 sm:flex-none rounded-xl bg-gradient-to-r from-red-400 to-red-600 
                                px-6 py-3.5 text-base font-semibold text-white shadow-lg 
                                hover:from-red-600 hover:to-red-700 hover:shadow-xl
                                focus-visible:outline-2 focus-visible:outline-offset-2 
                                focus-visible:outline-red-500 disabled:from-gray-300 disabled:to-gray-400 
                                disabled:cursor-not-allowed transition-all duration-200
                                transform hover:scale-105 active:scale-95"
                      style={{ WebkitTapHighlightColor: 'transparent' }}
                    >
                     Clear All
                    </button>
                    
                    <div className="flex-1 flex items-center justify-center sm:justify-start bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl px-4 py-3.5 border border-green-200">
                      <span className="text-base font-semibold text-green-700">
                     {emailCount} emails ready to send
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Section - Enhanced Cards */}
          <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:pt-8">
            <div className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-xl shadow-blue-100/50 border border-blue-100 hover:shadow-2xl hover:shadow-blue-200/50 transition-all duration-300 hover:-translate-y-1">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent"></div>
              <div className="relative">
                <div className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 p-2 shadow-lg">
                  <CalendarDaysIcon
                    aria-hidden="true"
                    className="w-8 h-8 text-white"
                  />
                </div>
                <h3 className="mt-6 text-xl sm:text-2xl font-bold text-gray-900">
                  <span className="text-blue-600 font-extrabold text-2xl">{emailCount}</span> / 50 Emails per Batch
                </h3>
                <p className="mt-4 text-base sm:text-lg leading-7 text-gray-600">
                  Easily connect with multiple recipients at once through our
                  seamless bulk email feature. Experience fast delivery, guaranteed reliability, and a
                  professional approach every time you hit send.
                </p>
                <div className="mt-6 flex items-center gap-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min((emailCount / 50) * 100, 100)}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-500">{Math.round((emailCount / 50) * 100)}%</span>
                </div>
              </div>
            </div>
            
            <div className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-xl shadow-green-100/50 border border-green-100 hover:shadow-2xl hover:shadow-green-200/50 transition-all duration-300 hover:-translate-y-1">
              <div className="absolute inset-0 bg-gradient-to-br from-green-50/50 to-transparent"></div>
              <div className="relative">
                <div className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-green-600 p-2 shadow-lg">
                  <HandRaisedIcon
                    aria-hidden="true"
                    className="w-8 h-8 text-white"
                  />
                </div>
                <h3 className="mt-6 text-xl sm:text-2xl font-bold text-gray-900">
                  <span className="text-green-600 font-extrabold text-2xl">450</span> Daily Email Limit
                </h3>
                <p className="mt-4 text-base sm:text-lg leading-7 text-gray-600">
                  Maximize your outreach with high-volume, professional email
                  delivery. Perfect for campaigns, updates, and business
                  communication—reliable, efficient, and secure.
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex items-center gap-2 bg-green-50 rounded-full px-3 py-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium text-green-700">Active Service</span>
                  </div>
                  <div className="flex items-center gap-2 bg-blue-50 rounded-full px-3 py-1">
                    <span className="text-sm font-medium text-blue-700">99.9% Uptime</span>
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
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-blue-200 to-indigo-200 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
        />
      </div>
      
      <div className="absolute inset-x-0 bottom-0 -z-10 transform-gpu overflow-hidden blur-3xl">
        <div
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
          className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-green-200 to-blue-200 opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
        />
      </div>
    </div>
  );
};

export default RecipientsSection;