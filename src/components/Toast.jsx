import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { hideToast } from '../features/ui/uiSlice';

const Toast = () => {
  const dispatch = useDispatch();
  const { isOpen, message, type } = useSelector((state) => state.ui.toast);

  // Auto-dismiss after 3 seconds
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        dispatch(hideToast());
      }, 3000);
      return () => clearTimeout(timer); // Cleanup if user closes manually
    }
  }, [isOpen, dispatch]);

  if (!isOpen) return null;

  // Dynamic Styles based on type
  const isSuccess = type === 'success';
  const bgColor = isSuccess ? 'bg-yellow-300' : 'bg-red-500 text-white';

  return (
    <div className="fixed bottom-5 right-5 z-50 animate-bounce">
      <div className={`${bgColor} border-4 border-black p-4 neo-shadow flex items-center gap-4 min-w-[300px]`}>
        
        {/* ICON */}
        <div className="bg-black text-white w-8 h-8 flex items-center justify-center font-black border-2 border-white">
          {isSuccess ? '✓' : '!'}
        </div>

        {/* TEXT */}
        <div>
          <h4 className="font-black uppercase text-sm">{isSuccess ? 'Nice Choice' : 'Error'}</h4>
          <p className="font-bold text-sm uppercase">{message}</p>
        </div>

        {/* CLOSE BUTTON */}
        <button 
          onClick={() => dispatch(hideToast())}
          className="ml-auto font-black hover:scale-125 transition-transform"
        >
          X
        </button>
      </div>
    </div>
  );
};

export default Toast;