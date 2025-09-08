
import React from 'react';
import { CalendarDaysIcon, HandRaisedIcon } from "@heroicons/react/24/outline";

const SubmitButton = ({ loading, emailCount }) => {
  return (
    <div className="relative isolate overflow-hidden bg-gray-900 py-8 sm:py-16 lg:py-24 xl:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-6 gap-y-8 sm:gap-x-8 sm:gap-y-12 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
          <div className="max-w-xl lg:max-w-lg">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white">
              Ready to Send
            </h2>
            <p className="mt-3 sm:mt-4 text-base sm:text-lg text-gray-300">
              Review your recipients and click send to deliver your emails instantly.
            </p>
            
            <div className="mt-6 sm:mt-8 max-w-md">
              <div className="w-full">
                <button 
                  type="submit" 
                  disabled={loading || emailCount > 50 || emailCount === 0}
                  className={`
                    w-full rounded-lg px-6 py-4 text-lg font-semibold text-white
                    min-h-[56px] sm:min-h-[48px]
                    touch-manipulation select-none
                    transition-all duration-200
                    focus:outline-2 focus:outline-offset-2 focus:outline-indigo-500
                    ${loading 
                      ? 'bg-indigo-400 cursor-not-allowed' 
                      : emailCount === 0 
                        ? 'bg-gray-500 cursor-not-allowed' 
                        : emailCount > 50 
                          ? 'bg-red-500 cursor-not-allowed' 
                          : 'bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700'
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
                    <span> Add emails to send</span>
                  ) : emailCount > 50 ? (
                    <span>Too many emails (max 50)</span>
                  ) : (
                    <span> Send to {emailCount} recipients</span>
                  )}
                </button>

                {/* Email count status */}
                <div className="mt-3 text-center">
                  <p className={`text-sm ${
                    emailCount === 0 
                      ? 'text-gray-400' 
                      : emailCount > 50 
                        ? 'text-red-400' 
                        : 'text-green-400'
                  }`}>
                    {emailCount === 0 
                      ? 'No recipients selected' 
                      : emailCount > 50 
                        ? `${emailCount} emails - exceeds limit of 50` 
                        : `${emailCount} recipients ready`
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Info section */}
          <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:gap-x-8 sm:gap-y-8 lg:gap-y-10 sm:grid-cols-2 lg:pt-2">
            <div className="flex flex-col items-start">
              <div className="rounded-md bg-white/5 p-2 sm:p-3 ring-1 ring-white/10">
                <CalendarDaysIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <dt className="mt-4 sm:mt-6 text-lg sm:text-xl font-semibold text-white">
                Instant Delivery
              </dt>
              <dd className="mt-3 sm:mt-5 text-sm sm:text-base lg:text-lg leading-6 sm:leading-7 text-gray-400">
                Your emails will be sent immediately to all recipients with delivery tracking.
              </dd>
            </div>
            
            <div className="flex flex-col items-start">
              <div className="rounded-md bg-white/5 p-2 sm:p-3 ring-1 ring-white/10">
                <HandRaisedIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <dt className="mt-4 sm:mt-6 text-lg sm:text-xl font-semibold text-white">
                Secure & Reliable
              </dt>
              <dd className="mt-3 sm:mt-5 text-sm sm:text-base lg:text-lg leading-6 sm:leading-7 text-gray-400">
                All emails are sent through encrypted channels with full delivery confirmation.
              </dd>
            </div>
          </div>
        </div>
      </div>
      
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -z-10 -translate-x-1/2 blur-3xl xl:-top-6"
      >
        <div
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
          className="aspect-[1155/678] w-[72.1875rem] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30"
        />
      </div>
    </div>
  );
};

export default SubmitButton;