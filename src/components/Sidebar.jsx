const Sidebar = () => {
  const icons = [
    "dashboard-24px 1.png",
    "users (3) 1.png",
    "bar-chart-2 (4) 1.png",
    "soccer-ball 1.png",
    "sports_football-24px 1.png",
    "shuttlecock 1.png",
    "ping-pong 1.png",
    "cricket-ball 1.png",
    "tennis-ball 1.png",
    "basketball-ball 1.png",
  ];
  return (
    <div className="flex flex-col justify-between h-full">
      <div className="flex flex-col justify-center gap-[25px]">
        <div className="h-[80px] border-b border-b-[#0D0D0D] flex flex-col justify-center items-center">
          <div className="h-[48px] w-[48px] bg-[#1D2B3A] rounded-[4px] p-[10px] flex flex-col justify-center gap-[5px]">
            <div className="h-0.5 w-full bg-[#FFFFFF] rounded-full"></div>
            <div className="h-0.5 w-full bg-[#FFFFFF] rounded-full"></div>
            <div className="h-0.5 w-2/3 bg-[#FFFFFF] rounded-full"></div>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center gap-[40px]">
          {icons.map((icon, index) => {
            return (
              <div key={index} className="h-[28px] w-[28px]">
                <img src={icon} alt="" />
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex justify-center items-center mb-[30px]">
        <div className="h-[50px] w-[50px] bg-[#FFFFFF] rounded-full flex items-center justify-center">
          <img src="plus (22) 1.png" alt="" />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
