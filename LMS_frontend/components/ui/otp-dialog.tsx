"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft } from "lucide-react";
import { useRef, KeyboardEvent, ClipboardEvent } from "react";

interface OTPDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onVerify: (otp: string) => void;
}

export function OTPDialog({ 
  open, 
  onOpenChange,
  onVerify 
}: OTPDialogProps) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  
  const handleChange = (index: number, value: string) => {
    // Only allow single digit
    if (value.length > 1) {
      return;
    }

    // Move to next input if value is entered
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    // Move to previous input on backspace if current is empty
    if (e.key === "Backspace" && !e.currentTarget.value && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData("text").slice(0, 6);
    
    // Fill inputs with pasted data
    pasteData.split("").forEach((char, index) => {
      if (inputRefs.current[index]) {
        inputRefs.current[index]!.value = char;
      }
    });

    // Focus last filled input
    const lastIndex = Math.min(pasteData.length - 1, 5);
    inputRefs.current[lastIndex]?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const otp = inputRefs.current.map(input => input?.value || "").join("");
    
    if (otp.length === 6) {
      onVerify(otp);
    }
  };

  const handleResendOTP = () => {
    // Clear all inputs
    inputRefs.current.forEach(input => {
      if (input) input.value = "";
    });
    inputRefs.current[0]?.focus();
    
    // TODO: Trigger resend OTP API call
    console.log("Resending OTP...");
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
            <ChevronLeft className="h-8 w-8 text-gray-900" strokeWidth={3} />
          </button>

          {/* Content */}
          <div className="px-16 py-12">
            {/* Title */}
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
              Enter OTP
            </h2>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-12">
              {/* OTP Input Boxes */}
              <div className="flex justify-center gap-4">
                {[0, 1, 2, 3, 4, 5].map((index) => (
                  <input
                    key={index}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={handlePaste}
                    className="w-16 h-16 sm:w-20 sm:h-20 border-4 border-[#7B8FE8] rounded-2xl text-center text-2xl font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#7B8FE8] focus:border-transparent"
                    required
                  />
                ))}
              </div>

              {/* Resend OTP */}
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={handleResendOTP}
                  className="text-gray-900 text-base hover:underline"
                >
                  Resend OTP?
                </button>
              </div>

              {/* Verify Button */}
              <div className="flex justify-center pt-8">
                <button
                  type="submit"
                  className="bg-[#EFB966] text-white py-4 px-24 rounded-full font-medium text-xl hover:bg-[#e5a952] transition-colors"
                >
                  VERIFY
                </button>
              </div>
            </form>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}