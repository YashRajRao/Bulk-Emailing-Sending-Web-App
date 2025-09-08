import React, { useEffect, useState } from 'react';

const NotificationComponent = ({ notification, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    if (notification) {
      setIsVisible(true);
      // Auto close after 5 seconds
      const timer = setTimeout(() => {
        handleClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const handleClose = () => {
    setIsLeaving(true);
    setTimeout(() => {
      onClose();
    }, 300);
  };

  if (!notification) return null;

  const getIcon = (type) => {
    const icons = {
      'success': '✅',
      'error': '❌',
      'warning': '⚠️',
      'info': 'ℹ️'
    };
    return icons[type] || 'ℹ️';
  };

  const getNotificationStyles = (type) => {
    const styles = {
      'success': 'bg-white border-green-200 text-green-800 shadow-green-100/50',
      'error': 'bg-white border-red-200 text-red-800 shadow-red-100/50',
      'warning': 'bg-white border-amber-200 text-amber-800 shadow-amber-100/50',
      'info': 'bg-white border-blue-200 text-blue-800 shadow-blue-100/50'
    };
    return styles[type] || styles['info'];
  };

  const getIconStyles = (type) => {
    const styles = {
      'success': 'bg-green-50 text-green-600 ring-green-200',
      'error': 'bg-red-50 text-red-600 ring-red-200',
      'warning': 'bg-amber-50 text-amber-600 ring-amber-200',
      'info': 'bg-blue-50 text-blue-600 ring-blue-200'
    };
    return styles[type] || styles['info'];
  };

  const getCloseButtonStyles = (type) => {
    const styles = {
      'success': 'text-green-600 hover:bg-green-50 hover:text-green-700',
      'error': 'text-red-600 hover:bg-red-50 hover:text-red-700',
      'warning': 'text-amber-600 hover:bg-amber-50 hover:text-amber-700',
      'info': 'text-blue-600 hover:bg-blue-50 hover:text-blue-700'
    };
    return styles[type] || styles['info'];
  };

  const getAccentStyles = (type) => {
    const styles = {
      'success': 'border-l-green-500',
      'error': 'border-l-red-500',
      'warning': 'border-l-amber-500',
      'info': 'border-l-blue-500'
    };
    return styles[type] || styles['info'];
  };

  return (
    <div className={`
      fixed top-6 right-6 z-50 max-w-sm w-full
      transform transition-all duration-500 ease-in-out
      ${isVisible && !isLeaving 
        ? 'translate-x-0 opacity-100 scale-100' 
        : 'translate-x-full opacity-0 scale-95'
      }
      ${getNotificationStyles(notification.type)}
      ${getAccentStyles(notification.type)}
      border border-l-4 rounded-lg shadow-xl
      hover:shadow-2xl hover:-translate-y-1
      transition-all duration-300 ease-out
      backdrop-blur-sm
    `}>
      <div className="relative overflow-hidden">
        {/* Background animation */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                        transform -skew-x-12 -translate-x-full animate-[shimmer_3s_ease-in-out_infinite]" />
        
        <div className="flex items-center p-4 gap-3 relative">
          {/* Icon with pulse animation */}
          <div className={`
            flex-shrink-0 w-10 h-10 flex items-center justify-center
            rounded-full ring-2 ${getIconStyles(notification.type)}
            shadow-sm animate-[iconPulse_2s_ease-in-out_infinite]
          `}>
            <span className="text-lg">
              {getIcon(notification.type)}
            </span>
          </div>

          {/* Message */}
          <div className="flex-1 min-w-0">
            <span className="text-sm font-medium leading-5 block">
              {notification.message}
            </span>
          </div>

          {/* Close Button */}
          <button 
            className={`
              flex-shrink-0 w-8 h-8 flex items-center justify-center
              rounded-full transition-all duration-200
              ${getCloseButtonStyles(notification.type)}
              focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300
              hover:scale-110 active:scale-90
              group
            `} 
            onClick={handleClose}
          >
            <svg 
              className="w-4 h-4 transition-transform duration-200 group-hover:rotate-90" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Progress bar */}
        <div className="h-1 w-full bg-gray-100 overflow-hidden">
          <div className={`
            h-full animate-[progress_5s_linear_forwards]
            ${notification.type === 'success' && 'bg-gradient-to-r from-green-400 to-green-600'}
            ${notification.type === 'error' && 'bg-gradient-to-r from-red-400 to-red-600'}
            ${notification.type === 'warning' && 'bg-gradient-to-r from-amber-400 to-amber-600'}
            ${notification.type === 'info' && 'bg-gradient-to-r from-blue-400 to-blue-600'}
          `} />
        </div>
      </div>
    </div>
  );
};

export default NotificationComponent;