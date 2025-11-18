"use client";

import * as Dialog from "@radix-ui/react-dialog";
import * as Select from "@radix-ui/react-select";
import { ChevronLeft, ChevronDown, Check } from "lucide-react";

interface SignupDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SignupDialog({ open, onOpenChange }: SignupDialogProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        {/* Overlay/Backdrop */}
        <Dialog.Overlay className="fixed inset-0 bg-black/50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 z-50" />
        
        {/* Dialog Content */}
        <Dialog.Content className="fixed left-[50%] top-[5%] z-50 w-full max-w-2xl translate-x-[-50%] bg-white rounded-3xl shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:slide-out-to-top-[10%] data-[state=open]:slide-in-from-top-[10%] duration-300 max-h-[90vh] overflow-y-auto">
          
          {/* Close/Back Button */}
          <Dialog.Close className="absolute left-6 top-6 rounded-full p-2 hover:bg-gray-100 transition-colors">
            <ChevronLeft className="h-8 w-8 text-[#7B8FE8]" strokeWidth={3} />
          </Dialog.Close>

          {/* Signup Form */}
          <div className="p-12 pt-20 pb-16">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              {/* Username Field */}
              <div>
                <input
                  type="text"
                  placeholder="USERNAME"
                  className="w-full px-6 py-4 border-4 border-[#7B8FE8] rounded-full text-gray-500 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7B8FE8] focus:border-transparent"
                />
              </div>

              {/* Phone Number Field */}
              <div>
                <input
                  type="tel"
                  placeholder="PHONE NUMBER"
                  className="w-full px-6 py-4 border-4 border-[#7B8FE8] rounded-full text-gray-500 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7B8FE8] focus:border-transparent"
                />
              </div>

              {/* Email Field */}
              <div>
                <input
                  type="email"
                  placeholder="E-MAIL"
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

              {/* Exam Question Dropdown */}
              <div>
                <Select.Root>
                  <Select.Trigger className="w-full px-6 py-4 border-4 border-[#7B8FE8] rounded-full text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#7B8FE8] focus:border-transparent flex items-center justify-between">
                    <Select.Value placeholder="Are you planning to take the exam?" />
                    <Select.Icon>
                      <ChevronDown className="h-5 w-5 text-[#7B8FE8]" />
                    </Select.Icon>
                  </Select.Trigger>

                  <Select.Portal>
                    <Select.Content className="overflow-hidden bg-white rounded-2xl shadow-lg border-2 border-[#7B8FE8]">
                      <Select.Viewport className="p-2">
                        <Select.Item 
                          value="yes" 
                          className="relative flex items-center px-8 py-3 rounded-lg text-gray-700 cursor-pointer hover:bg-[#E7F5FF] focus:bg-[#E7F5FF] outline-none"
                        >
                          <Select.ItemText>Yes</Select.ItemText>
                          <Select.ItemIndicator className="absolute left-2">
                            <Check className="h-4 w-4 text-[#7B8FE8]" />
                          </Select.ItemIndicator>
                        </Select.Item>

                        <Select.Item 
                          value="no" 
                          className="relative flex items-center px-8 py-3 rounded-lg text-gray-700 cursor-pointer hover:bg-[#E7F5FF] focus:bg-[#E7F5FF] outline-none"
                        >
                          <Select.ItemText>No</Select.ItemText>
                          <Select.ItemIndicator className="absolute left-2">
                            <Check className="h-4 w-4 text-[#7B8FE8]" />
                          </Select.ItemIndicator>
                        </Select.Item>

                        <Select.Item 
                          value="maybe" 
                          className="relative flex items-center px-8 py-3 rounded-lg text-gray-700 cursor-pointer hover:bg-[#E7F5FF] focus:bg-[#E7F5FF] outline-none"
                        >
                          <Select.ItemText>Maybe</Select.ItemText>
                          <Select.ItemIndicator className="absolute left-2">
                            <Check className="h-4 w-4 text-[#7B8FE8]" />
                          </Select.ItemIndicator>
                        </Select.Item>
                      </Select.Viewport>
                    </Select.Content>
                  </Select.Portal>
                </Select.Root>
              </div>

              {/* Signup Button */}
              <div className="flex justify-center pt-8">
                <button
                  type="submit"
                  className="bg-[#EFB966] text-white py-4 px-20 rounded-full font-medium text-lg hover:bg-[#e5a952] transition-colors"
                >
                  SIGN UP
                </button>
              </div>
            </form>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}