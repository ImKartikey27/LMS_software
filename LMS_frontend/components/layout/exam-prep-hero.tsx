export function ExamPrepHero() {
  return (
    <section className="relative bg-[#000C66] py-16 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Left Side - Course Info */}
          <div className="flex-1">
            <h1 className="text-white text-6xl md:text-7xl font-bold mb-6 uppercase">
              CA INDIA
            </h1>
            <div className="space-y-3">
              <p className="text-white text-xl">50% Completed</p>
              {/* Progress Bar */}
              <div className="w-full h-2 bg-[#050A30] rounded-full overflow-hidden">
                <div 
                  className="h-full bg-white transition-all duration-300"
                  style={{ width: '50%' }}
                />
              </div>
            </div>
          </div>

          {/* Right Side - Countdown Timer */}
          <div className="flex-1 flex flex-col items-center md:items-end">
            <p className="text-white text-lg mb-4">You have</p>
            
            {/* Timer Boxes */}
            <div className="flex gap-3 mb-4">
              {/* Days */}
              <div className="flex items-center gap-1">
                <div className="bg-white rounded-lg w-16 h-16 flex items-center justify-center">
                  <span className="text-black text-3xl font-bold">
                    6
                  </span>
                </div>
                <div className="bg-white rounded-lg w-16 h-16 flex items-center justify-center">
                  <span className="text-black text-3xl font-bold">
                    D
                  </span>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-center gap-1">
                <div className="bg-white rounded-lg w-16 h-16 flex items-center justify-center">
                  <span className="text-black text-3xl font-bold">
                    6
                  </span>
                </div>
                <div className="bg-white rounded-lg w-16 h-16 flex items-center justify-center">
                  <span className="text-black text-3xl font-bold">
                    H
                  </span>
                </div>
              </div>
            </div>

            <p className="text-white text-lg">left till your trial ends</p>
          </div>
        </div>
      </div>
    </section>
  );
}

