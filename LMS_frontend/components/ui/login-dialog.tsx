"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react"; // or any icon library

interface LoginDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onForgotPassword: () => void;
}

export function LoginDialog({ open, onOpenChange, onForgotPassword }: LoginDialogProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        {/* Overlay/Backdrop */}
        <Dialog.Overlay className="fixed inset-0 bg-black/50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 z-50" />
        
        {/* Dialog Content */}
        <Dialog.Content className="fixed left-[50%] top-[20%] z-50 w-full max-w-md translate-x-[-50%] bg-white rounded-3xl shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:slide-out-to-top-[10%] data-[state=open]:slide-in-from-top-[10%] duration-300">
          
          {/* Close Button */}
          <Dialog.Close className="absolute left-6 top-6 rounded-full p-2 hover:bg-gray-100 transition-colors">
            <X className="h-6 w-6 text-gray-500" />
          </Dialog.Close>

          {/* Login Form */}
          <div className="p-12 pt-16">
            <form className="space-y-6">
              {/* Username Field */}
              <div>
                <input
                  type="text"
                  placeholder="USERNAME"
                  className="w-full px-6 py-4 border-4 border-[#7B8FE8] rounded-full text-gray-500 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7B8FE8] focus:border-transparent"
                />
              </div>

              {/* Password Field */}
              <div>
                <input
                  type="password"
                  placeholder="PASSWORD"
                  className="w-full px-6 py-4 border-4 border-[#7B8FE8] rounded-full text-gray-500 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7B8FE8] focus:border-transparent"
                />
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="w-full bg-[#EFB966] text-white py-4 rounded-full font-medium text-lg hover:bg-[#e5a952] transition-colors"
              >
                LOG IN
              </button>

              {/* Forgot Password Link */}
              <button
                type="button"
                onClick={onForgotPassword}
                className="text-center text-sm mt-4 hover:underline cursor-pointer"
                >
                Forgot password ?
              </button>
            </form>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}