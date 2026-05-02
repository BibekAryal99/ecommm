"use client";

import { useEffect } from "react";
import { useToast, ToastIcons, ToastStyles } from "@/hooks/useToast";
import { X } from "lucide-react";

const ToastContainer = () => {
  const { toasts, removeToast } = useToast();

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {toasts.map((toast) => {
        const Icon = ToastIcons[toast.type];
        
        return (
          <div
            key={toast.id}
            className={`max-w-sm w-full p-4 rounded-lg border shadow-lg flex items-start gap-3 animate-in slide-in-from-right-full duration-300 ${ToastStyles[toast.type]}`}
          >
            <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-sm">{toast.title}</h4>
              {toast.message && (
                <p className="text-sm mt-1 opacity-90">{toast.message}</p>
              )}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="flex-shrink-0 p-1 rounded-md hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default ToastContainer;
