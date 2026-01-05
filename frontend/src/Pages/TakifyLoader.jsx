import React from "react";

const TalkifyLoader = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#FF80A4] via-[#AEE2FF] to-[#FF80A4]">
      {/* Spinner */}
      <div className="relative">
        <div className="w-24 h-24 rounded-full border-[6px] border-t-transparent animate-spin border-[#FF005C] border-l-[#47B5FF] border-b-[#FF80A4] border-r-[#AEE2FF]"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#FF005C] to-[#47B5FF] animate-pulse">
            T
          </span>
        </div>
      </div>

      {/* Loading Text */}
      <p className="mt-6 text-lg font-semibold text-[#0f0f0f] tracking-wide animate-pulse">
        Loading Talkify...
      </p>
    </div>
  );
};

export default TalkifyLoader;