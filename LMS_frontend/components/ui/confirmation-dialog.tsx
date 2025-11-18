"use client";

import * as Dialog from "@radix-ui/react-dialog";

interface ConfirmationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onStartExam: () => void;
}

export function ConfirmationDialog({ open, onOpenChange, onStartExam }: ConfirmationDialogProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
        <Dialog.Portal>
          {/* Overlay/Backdrop */}
          <Dialog.Overlay className="fixed inset-0 bg-black/50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 z-50" />
          
          {/* Title above dialog - only visible when dialog is open */}
          {open && (
            <div className="fixed left-[50%] top-[15%] translate-x-[-50%] z-[60] w-full">
              <h2 className="text-3xl font-bold text-center text-[#050A30]">Confirmation</h2>
            </div>
          )}

          {/* Dialog Content */}
          <Dialog.Content className="fixed left-[50%] top-[50%] -translate-y-[50%] z-50 w-full max-w-lg translate-x-[-50%] bg-white rounded-3xl shadow-lg border-2 border-[#6954CF] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 duration-300">
            <div className="p-12 pt-20 pb-8">
              {/* Warning Icon */}
              <div className="flex justify-center mb-8">
                <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center">
                  <span className="text-5xl font-bold text-white">!</span>
                </div>
              </div>

              {/* Instructions/Warnings */}
              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <span className="mr-3 text-[#050A30]">•</span>
                  <p className="text-[#050A30] text-base">
                    Do not press the back button or you will lose your progress
                  </p>
                </div>
                <div className="flex items-start">
                  <span className="mr-3 text-[#050A30]">•</span>
                  <p className="text-[#050A30] text-base">
                    Finish within the time limit
                  </p>
                </div>
                <div className="flex items-start">
                  <span className="mr-3 text-[#050A30]">•</span>
                  <p className="text-[#050A30] text-base">
                    You can retake the exam later
                  </p>
                </div>
              </div>

              {/* Start Exam Button */}
              <button
                onClick={onStartExam}
                className="w-full bg-[#EFB966] hover:bg-[#e5a952] text-white font-bold text-lg py-4 rounded-2xl transition-colors shadow-md"
              >
                START EXAM
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
  );
}

