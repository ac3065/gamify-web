import React from 'react';

const Header = ({ onMenuClick }) => {
  return (
    <header className="sticky top-0 z-50 bg-black border-b border-gray-800">
      <div className="flex items-center justify-between px-4 py-3">

        {/* LEFT — Logo only */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-yellow-400 rounded-md flex items-center justify-center font-bold text-black text-sm">
            RB
          </div>
          <span className="text-xl font-bold text-yellow-400 hidden sm:block">ReddyBook</span>
        </div>

        {/* RIGHT — Login + Hamburger */}
        <div className="flex items-center gap-3">

          {/* Login — desktop */}
          <button className="px-5 py-2 bg-[rgb(52,52,53)] text-white font-semibold rounded-full border border-white relative hidden sm:block hover:opacity-90 transition-all">
            <span className="relative z-10">LOGIN</span>
            <span className="absolute inset-0 rounded-full border border-red-400 scale-105"></span>
          </button>

          {/* Login — mobile */}
          <button className="sm:hidden px-4 py-1.5 bg-yellow-400 text-black text-sm font-bold rounded">
            Login
          </button>

          {/* Hamburger — mobile only, RIGHT side */}
          <button
            onClick={onMenuClick}
            className="lg:hidden text-white hover:text-yellow-400 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

        </div>
      </div>
    </header>
  );
};

export default Header;

// import React from 'react';

// const Header = ({ onMenuClick }) => {
//   return (
//     <header className="sticky top-0 z-50 bg-[rgb(235,231,231)] border-b border-gray-800">
//       <div className="flex items-center justify-between px-4 py-3">
//         <div className="flex items-center gap-4">
//           <button 
//             onClick={onMenuClick}
//             className="lg:hidden text-white hover:text-accent-yellow transition-colors"
//           >
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//             </svg>
//           </button>
          
//           <div className="flex items-center gap-2">
//             <div className="w-8 h-8 bg-accent-yellow rounded-md flex items-center justify-center font-bold text-primary-dark">
//               RB
//             </div>
//             <span className="text-xl font-bold text-accent-yellow hidden sm:block">ReddyBook</span>
//           </div>
//         </div>

    

//         <div className="flex items-center gap-3">
//          <button className="px-5 py-2 bg-[rgb(52,52,53)] text-white font-semibold rounded-full border border-white relative hidden sm:block hover:opacity-90 transition-all">
//   <span className="relative z-10">LOGIN</span>

//   {/* red outer glow ring */}
//   <span className="absolute inset-0 rounded-full border border-red-400 scale-105"></span>
// </button>

          
//           <button className="sm:hidden px-3 py-1.5 bg-accent-yellow text-primary-dark text-sm font-semibold rounded">
//             Login
//           </button>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;
