"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft } from "lucide-react";

interface ForgotPasswordDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onProceed: () => void;
}

export function ForgotPasswordDialog({ 
  open, 
  onOpenChange,
  onProceed 
}: ForgotPasswordDialogProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onProceed();
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        {/* Overlay/Backdrop */}
        <Dialog.Overlay className="fixed inset-0 bg-black/50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 z-50" />
        
        {/* Dialog Content */}
        <Dialog.Content className="fixed left-[50%] top-[50%] -translate-y-[50%] z-50 w-full max-w-3xl translate-x-[-50%] bg-white rounded-3xl shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 duration-300">
          
          {/* Back Button */}
          <button
            onClick={() => onOpenChange(false)}
            className="absolute left-8 top-8 rounded-full p-2 hover:bg-gray-100 transition-colors"
          >
            <ChevronLeft className="h-8 w-8 text-[#7B8FE8]" strokeWidth={3} />
          </button>

          {/* Content */}
          <div className="px-16 py-12">
            {/* Title */}
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
              Enter Details
            </h2>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-12">
              {/* Instruction Text */}
              <p className="text-center text-gray-900 text-lg px-8">
                Please enter your Username or registered mobile number.
              </p>

              {/* Input Field */}
              <div className="flex justify-center">
                <input
                  type="text"
                  placeholder="USERNAME or MOBILE NUMBER"
                  className="w-full max-w-2xl px-8 py-5 border-4 border-[#7B8FE8] rounded-full text-gray-500 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#7B8FE8] focus:border-transparent text-center"
                  required
                />
              </div>

              {/* Proceed Button */}
              <div className="flex justify-center pt-8">
                <button
                  type="submit"
                  className="bg-[#EFB966] text-white py-4 px-24 rounded-full font-medium text-xl hover:bg-[#e5a952] transition-colors"
                >
                  Proceed
                </button>
              </div>
            </form>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}