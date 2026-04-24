const Navbar = () => {
  const leftLink = [
    "Live Match",
    "Scorecard",
    "Commentary",
    "Players",
    "My Matches",
  ];

  return (
    <div className="bg-[#3D5266] h-[80px] flex justify-between items-center text-[18px] font-medium pr-5 border-l border-l-white">
      <div className="flex gap-[30px] px-9 py-[30px]">
        {leftLink.map((link, index) => {
          return (
            <a href="#" className="text-[18px] font-medium text-[#FFFFFF]">
              {link}
            </a>
          );
        })}
      </div>
      <div className="flex gap-[32px]">
        <div className="flex gap-[24px] items-center py-[15px]">
          <div className="relative">
            <input
              type="text"
              placeholder="Search Matches, Players, Stats ..."
              className="rounded-full placeholder:text-[#FFFFFF] placeholder:text-[14px] placeholder:font-normal px-[25px] w-[440px] py-2 border border-white text-[#FFFFFF]"
            />
            <img
              src="search (14) 1.png"
              alt=""
              className="absolute right-4 top-1/2 -translate-y-1/2"
            />
          </div>
          <div className="flex gap-[29px]">
            <img src="bell 1.png" alt="" className="h-[24px] w-[24px]" />
            <img src="mail (4) 1.png" alt="" className="h-[24px] w-[24px]" />
            <img src="heart (8) 1.png" alt="" className="h-[24px] w-[24px]" />
          </div>
        </div>
        <div className="flex items-center gap-[10px]">
          <div className="bg-slate-200 rounded-full p-0.5">
            <img
              src="profile.png"
              alt=""
              className="h-[40px] w-[40px] object-cover rounded-full"
            />
          </div>
          <div className="flex gap-[9px] items-center">
            <h1 className="text-[#FFFFFF]">Jane Doe</h1>
            <img src="chevron-down (17) 1.png" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
