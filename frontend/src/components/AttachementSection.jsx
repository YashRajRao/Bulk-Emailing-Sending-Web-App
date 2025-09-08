import React from 'react';
import { CalendarDaysIcon, HandRaisedIcon } from "@heroicons/react/24/outline";
const AttachmentSection = ({ image, loading, updateFormData }) => {
  
  const removeFile = () => {
    updateFormData('image', null);
    const fileInput = document.getElementById('fileInput');
    if (fileInput) fileInput.value = '';
  };

  return (
    <div className="relative isolate overflow-hidden bg-gray-900 py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2">
          <div className="max-w-xl lg:max-w-lg">
            <h2 className="text-4xl font-semibold tracking-tight text-white">
              Attached Doc
            </h2>
            <p className="mt-4 text-lg text-gray-300">
            Supported: Images, PDF, Word documents • Max size: 5MB
            </p>
            <div className="mt-6 flex max-w-md gap-x-4">
              <div className='className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm'>
                <div>
                  <label className="text-white text-sm/8 font-medium white-900">
                    
                  </label>
                  <div className="mt-2">
                    <input
            id="fileInput"
            type="file"
            className="file-input"
            accept="image/*,.pdf,.doc,.docx"
            onChange={e => updateFormData('image', e.target.files[0])}
            disabled={loading}
          />
          <label htmlFor="fileInput" className="file-upload-label">
            <span className="file-upload-icon">📁</span>
            <span className="file-upload-text">
              {image ? image.name : 'Choose file to attach'}
            </span>
          </label>
          {image && (
            <button
              type="button"
              className="file-remove"
              onClick={removeFile}
            >
              ×
            </button>)}
                  </div>
                </div>
              </div>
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
          className="aspect-1155/678 w-288.75 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30"
        />
      </div>
    </div>
  );
};

export default AttachmentSection;