const Dashboard = () => {
  return (
    <div className="grid grid-cols-[0.5fr_2fr] gap-[27px] p-[25px] ">
      <div className="flex flex-col gap-4 h-[900px] overflow-y-auto [&::-webkit-scrollbar]:hidden">
        <div className="flex justify-between">
          <span className="text-[22px] font-medium ">Live Matches</span>
          <div className="flex gap-2.5 items-center">
            <img
              src="arrow-right (11) 2.png"
              alt=""
              className="h-[24px] w-[24px]"
            />
            <img
              src="arrow-right (11) 1.png"
              alt=""
              className="h-[24px] w-[24px]"
            />
          </div>
        </div>
        <div className="flex justify-between gap-[15px] border border-[#3D5266] rounded-[8px] p-4">
          <div className="flex flex-col gap-[13px] justify-center items-center">
            <div className="flex flex-col gap-[7px] items-center">
              <img
                src="FC_Chelsea_Logo 1.png"
                alt=""
                className="h-[48px] w-[48px]"
              />
              <span className="text-[12px] font-bold">Chelsea</span>
            </div>
            <div className="rounded-[6px] border border-[#3D5266] bg-[#3D5266] py-[8px] px-[30px]">
              <span className="text-[12px] font-bold">1.8</span>
            </div>
          </div>
          <div className="flex flex-col gap-[13px] justify-center items-center">
            <div className="flex flex-col gap-[10px] justify-center items-center">
              <span className="text-[10px] text-[#778593] font-bold">
                Premier League
              </span>
              <img src="1 _ 2.png" alt="" />
            </div>
            <div className="flex items-center gap-1">
              <div className="h-[8px] w-[8px] bg-[#FF824D] rounded"></div>
              <span className="text-[12px] text-[#778593] font-bold">
                49:30
              </span>
            </div>
            <div className="rounded-[6px] border border-[#3D5266] bg-[#3D5266] py-[8px] px-[30px]">
              <span className="text-[12px] font-bold">1.8</span>
            </div>
          </div>
          <div className="flex flex-col gap-[13px] justify-center items-center">
            <div className="flex flex-col gap-[7px] items-center">
              <img
                src="FC_Leicester_City_Logo 1.png"
                alt=""
                className="h-[48px] w-[48px]"
              />
              <span className="text-[12px] font-bold">Leicester C</span>
            </div>
            <div className="rounded-[6px] border border-[#3D5266] bg-[#3D5266] py-[8px] px-[30px]">
              <span className="text-[12px] font-bold">1.8</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2.5">
            <div className="flex justify-between items-center">
              <div className="flex gap-2.5 items-center">
                <img src="image 9.png" alt="" className="h-[24px] w-[24px]" />
                <span className="text-[16px] font-semibold ">
                  Premier League
                </span>
                <span className="text-[12px] font-normal">England</span>
              </div>
              <img
                src="Arrow - Right 2.png"
                alt=""
                className="h-[16px] w-[16px]"
              />
            </div>
            <div className="bg-[#3D52664D] border border-[#102A71]  rounded-[10px]">
              <div className="grid grid-cols-[5fr_repeat(5,1fr)] items-center px-[17px] py-[10px] border-b border-[#FFFFFF1A]">
                <span>Team</span>
                <span className="text-center">D</span>
                <span className="text-center">L</span>
                <span className="text-center">Ga</span>
                <span className="text-center">Gd</span>
                <span className="text-center">Pts</span>
              </div>
              <div className="grid grid-cols-[5fr_repeat(5,1fr)] items-center px-[17px] py-[10px] border-b border-[#FFFFFF1A]">
                <div className="flex items-center gap-3">
                  <img src="liverpool.png" className="w-4 h-4" />
                  <span>Liverpool</span>
                </div>

                <span className="text-center">6</span>
                <span className="text-center">2</span>
                <span className="text-center">21</span>
                <span className="text-center">16</span>
                <span className="text-center">33</span>
              </div>
              <div className="grid grid-cols-[5fr_repeat(5,1fr)] items-center px-[17px] py-[10px] border-b border-[#FFFFFF1A]">
                <div className="flex items-center gap-3">
                  <img src="manchester.png" className="w-4 h-4" />
                  <span>Man United</span>
                </div>

                <span className="text-center">3</span>
                <span className="text-center">3</span>
                <span className="text-center">24</span>
                <span className="text-center">9</span>
                <span className="text-center">33</span>
              </div>
              <div className="grid grid-cols-[5fr_repeat(5,1fr)] items-center px-[17px] py-[10px] border-b border-[#FFFFFF1A]">
                <div className="flex items-center gap-3">
                  <img src="leicester.png" className="w-4 h-4" />
                  <span>Leicester City</span>
                </div>

                <span className="text-center">2</span>
                <span className="text-center">5</span>
                <span className="text-center">21</span>
                <span className="text-center">10</span>
                <span className="text-center">35</span>
              </div>
              <div className="grid grid-cols-[5fr_repeat(5,1fr)] items-center px-[17px] py-[10px] border-b border-[#FFFFFF1A]">
                <div className="flex items-center gap-3">
                  <img src="villareal.png" className="w-4 h-4" />
                  <span>Villareal</span>
                </div>

                <span className="text-center">8</span>
                <span className="text-center">2</span>
                <span className="text-center">20</span>
                <span className="text-center">16</span>
                <span className="text-center">33</span>
              </div>
              <div className="grid grid-cols-[5fr_repeat(5,1fr)] items-center px-[17px] py-[10px]">
                <div className="flex items-center gap-3">
                  <img src="villareal.png" className="w-4 h-4" />
                  <span>Villareal</span>
                </div>

                <span className="text-center">8</span>
                <span className="text-center">2</span>
                <span className="text-center">20</span>
                <span className="text-center">16</span>
                <span className="text-center">33</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2.5">
            <div className="flex justify-between items-center">
              <div className="flex gap-2.5 items-center">
                <img src="image 10.png" alt="" className="h-[24px] w-[24px]" />
                <span className="text-[16px] font-semibold ">La Liga</span>
                <span className="text-[12px] font-normal">Spain</span>
              </div>
              <img
                src="Arrow - Right 2.png"
                alt=""
                className="h-[16px] w-[16px]"
              />
            </div>
            <div className="bg-[#3D52664D] border border-[#102A71]  rounded-[10px]">
              <div className="grid grid-cols-[5fr_repeat(5,1fr)] items-center px-[17px] py-[10px] border-b border-[#FFFFFF1A]">
                <span>Team</span>
                <span className="text-center">D</span>
                <span className="text-center">L</span>
                <span className="text-center">Ga</span>
                <span className="text-center">Gd</span>
                <span className="text-center">Pts</span>
              </div>
              <div className="grid grid-cols-[5fr_repeat(5,1fr)] items-center px-[17px] py-[10px] border-b border-[#FFFFFF1A]">
                <div className="flex items-center gap-3">
                  <img src="liverpool.png" className="w-4 h-4" />
                  <span>Liverpool</span>
                </div>

                <span className="text-center">6</span>
                <span className="text-center">2</span>
                <span className="text-center">21</span>
                <span className="text-center">16</span>
                <span className="text-center">33</span>
              </div>
              <div className="grid grid-cols-[5fr_repeat(5,1fr)] items-center px-[17px] py-[10px] border-b border-[#FFFFFF1A]">
                <div className="flex items-center gap-3">
                  <img src="manchester.png" className="w-4 h-4" />
                  <span>Man United</span>
                </div>

                <span className="text-center">3</span>
                <span className="text-center">3</span>
                <span className="text-center">24</span>
                <span className="text-center">9</span>
                <span className="text-center">33</span>
              </div>
              <div className="grid grid-cols-[5fr_repeat(5,1fr)] items-center px-[17px] py-[10px] border-b border-[#FFFFFF1A]">
                <div className="flex items-center gap-3">
                  <img src="leicester.png" className="w-4 h-4" />
                  <span>Leicester City</span>
                </div>

                <span className="text-center">2</span>
                <span className="text-center">5</span>
                <span className="text-center">21</span>
                <span className="text-center">10</span>
                <span className="text-center">35</span>
              </div>
              <div className="grid grid-cols-[5fr_repeat(5,1fr)] items-center px-[17px] py-[10px] border-b border-[#FFFFFF1A]">
                <div className="flex items-center gap-3">
                  <img src="villareal.png" className="w-4 h-4" />
                  <span>Villareal</span>
                </div>

                <span className="text-center">8</span>
                <span className="text-center">2</span>
                <span className="text-center">20</span>
                <span className="text-center">16</span>
                <span className="text-center">33</span>
              </div>
              <div className="grid grid-cols-[5fr_repeat(5,1fr)] items-center px-[17px] py-[10px]">
                <div className="flex items-center gap-3">
                  <img src="villareal.png" className="w-4 h-4" />
                  <span>Villareal</span>
                </div>

                <span className="text-center">8</span>
                <span className="text-center">2</span>
                <span className="text-center">20</span>
                <span className="text-center">16</span>
                <span className="text-center">33</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-between gap-[15px] border border-[#3D5266] rounded-[8px] p-4">
          <div className="flex flex-col gap-[13px] justify-center items-center">
            <div className="flex flex-col gap-[7px] items-center">
              <img
                src="FC_Chelsea_Logo 1.png"
                alt=""
                className="h-[48px] w-[48px]"
              />
              <span className="text-[12px] font-bold">Chelsea</span>
            </div>
            <div className="rounded-[6px] border border-[#3D5266] bg-[#3D5266] py-[8px] px-[30px]">
              <span className="text-[12px] font-bold">1.8</span>
            </div>
          </div>
          <div className="flex flex-col gap-[13px] justify-center items-center">
            <div className="flex flex-col gap-[10px] justify-center items-center">
              <span className="text-[10px] text-[#778593] font-bold">
                Premier League
              </span>
              <img src="1 _ 2.png" alt="" />
            </div>
            <div className="flex items-center gap-1">
              <div className="h-[8px] w-[8px] bg-[#FF824D] rounded"></div>
              <span className="text-[12px] text-[#778593] font-bold">
                49:30
              </span>
            </div>
            <div className="rounded-[6px] border border-[#3D5266] bg-[#3D5266] py-[8px] px-[30px]">
              <span className="text-[12px] font-bold">1.8</span>
            </div>
          </div>
          <div className="flex flex-col gap-[13px] justify-center items-center">
            <div className="flex flex-col gap-[7px] items-center">
              <img
                src="FC_Leicester_City_Logo 1.png"
                alt=""
                className="h-[48px] w-[48px]"
              />
              <span className="text-[12px] font-bold">Leicester C</span>
            </div>
            <div className="rounded-[6px] border border-[#3D5266] bg-[#3D5266] py-[8px] px-[30px]">
              <span className="text-[12px] font-bold">1.8</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-[31px]  ">
        <div className="flex h-[335px] bg-[#3D52664D] relative">
          <div className="w-[70%] flex">
            <div>
              <div className="absolute left-6 z-10 ">
                <img src="path56.png" alt="" />
              </div>
              <div className="absolute top-0 left-[-20px]">
                <img src="Mask Group.png" alt="" />
              </div>
            </div>

            <div className="flex flex-col gap-[13px] items-center mt-14 w-full text-white z-10 relative left-30">
              {/* Barcelona */}
              <div className="flex flex-col gap-3.5 text-5xl font-extrabold">
                <div>BARCELONA</div>
                <div className="flex flex-col gap-1 ml-[250px] rotate-[-25deg] absolute top-10">
                  <div className="bg-[#0D0D0D] w-[34px] h-px mr-[55px]"></div>
                  <div className="bg-[#0D0D0D] w-[80px] h-px"></div>
                  <div className="bg-[#0D0D0D] w-[34px] h-px ml-[55px]"></div>
                </div>
                <div className="ml-[250px]">REAL MADRID</div>
              </div>
              <div className="flex flex-col justify-center items-center gap-[28px]">
                <div className="flex gap-2 text-center">
                  <img
                    src="barcelona.png"
                    alt=""
                    className="h-[22px] w-[22px]"
                  />
                  <span>vs</span>
                  <img
                    src="realmadrid.png"
                    alt=""
                    className="h-[22px] w-[22px]"
                  />
                </div>
                <div className="flex gap-[30px]">
                  <div className="flex items-center gap-2">
                    <img src="clock (8) 1.png" alt="" className="h-6 w-6" />
                    <span className="text-[17px] font-bold">5:00 pm</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <img src="map-pin (9) 1.png" alt="" className="h-6 w-6" />
                    <span className="text-[17px] font-bold">Spain</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="w-[30%] relative h-full overflow-hidden flex items-center justify-center">
            {/* Curved Background (rotated safely inside) */}
            <div className="absolute right-[-120px] top-19 h-full w-[120%] bg-[#FFFFFF1A] rounded-l-[120px] rotate-[-25deg] scale-110" />

            {/* Content */}
            <div className="relative  text-white z-10 mt-28">
              <p className="text-[30px] font-medium">Up To $50</p>
              <p className="text-[30px] font-medium">Free Matched</p>

              <button className="mt-4 bg-white text-black px-6 py-2 rounded-full font-medium">
                Join Now
              </button>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 ">
          <div className="flex justify-between">
            <span className="text-[18px] font-medium">Latest Matches</span>
            <div className="flex gap-[18px] items-center">
              <span className="text-[18px] font-normal">Filter : </span>
              <div className="rounded-[32px] border border-[#FFFFFF] flex gap-[11px] px-2.5 py-2">
                <span>Football</span>
                <img src="chevron-down (17) 1.png" alt="" />
              </div>
              <div className="rounded-[32px] border border-[#FFFFFF] flex gap-[11px] px-2.5 py-2">
                <span>Anywhere</span>
                <img src="chevron-down (17) 1.png" alt="" />
              </div>
              <span className="text-[18px] font-normal">View All</span>
            </div>
          </div>
          <div className="flex flex-col gap-[15px] overflow-y-auto [&::-webkit-scrollbar]:hidden h-[476px]">
            <div className="grid grid-cols-[2fr_1fr_1fr] gap-[93px] bg-[#3D526633] px-[32px] py-[23px] border border-[#FFFFFF80] rounded-[10px] ">
              <div className="flex gap-[44px] items-center">
                <div className="flex gap-2 items-center">
                  <img src="barcelona.png" alt="" className="h-9 w-9" />
                  <span>Barcelona</span>
                </div>
                <img src="Group 3100.png" alt="" />
                <div className="flex gap-2 items-center">
                  <img src="barcelona.png" alt="" className="h-9 w-9" />
                  <span>Barcelona</span>
                </div>
              </div>
              <div className="flex gap-[46px]">
                <div className="flex items-center gap-2">
                  <img src="clock (8) 1.png" alt="" className="h-6 w-6" />
                  <span className="text-[17px] font-bold">5:00 pm</span>
                </div>
                <div className="flex items-center gap-2">
                  <img src="map-pin (9) 1.png" alt="" className="h-6 w-6" />
                  <span className="text-[17px] font-bold">Spain</span>
                </div>
              </div>
              <div className="flex gap-[92px]">
                <div className="flex items-center gap-2">
                  <img
                    src="heart.png"
                    alt=""
                    className="h-6 w-6 bg-transparent"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[17px] font-bold">View Details</span>
                  <img
                    src="chevron-down (17) 1.png"
                    alt=""
                    className="h-6 w-6"
                  />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-[2fr_1fr_1fr] gap-[93px] bg-[#3D526633] px-[32px] py-[23px] border border-[#FFFFFF80] rounded-[10px] ">
              <div className="flex gap-[44px] items-center">
                <div className="flex gap-2 items-center">
                  <img src="barcelona.png" alt="" className="h-9 w-9" />
                  <span>Barcelona</span>
                </div>
                <img src="Group 3100.png" alt="" />
                <div className="flex gap-2 items-center">
                  <img src="barcelona.png" alt="" className="h-9 w-9" />
                  <span>Barcelona</span>
                </div>
              </div>
              <div className="flex gap-[46px]">
                <div className="flex items-center gap-2">
                  <img src="clock (8) 1.png" alt="" className="h-6 w-6" />
                  <span className="text-[17px] font-bold">5:00 pm</span>
                </div>
                <div className="flex items-center gap-2">
                  <img src="map-pin (9) 1.png" alt="" className="h-6 w-6" />
                  <span className="text-[17px] font-bold">Spain</span>
                </div>
              </div>
              <div className="flex gap-[92px]">
                <div className="flex items-center gap-2">
                  <img
                    src="heart.png"
                    alt=""
                    className="h-6 w-6 bg-transparent"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[17px] font-bold">View Details</span>
                  <img
                    src="chevron-down (17) 1.png"
                    alt=""
                    className="h-6 w-6"
                  />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-[2fr_1fr_1fr] gap-[93px] bg-[#3D526633] px-[32px] py-[23px] border border-[#FFFFFF80] rounded-[10px] ">
              <div className="flex gap-[44px] items-center">
                <div className="flex gap-2 items-center">
                  <img src="barcelona.png" alt="" className="h-9 w-9" />
                  <span>Barcelona</span>
                </div>
                <img src="Group 3100.png" alt="" />
                <div className="flex gap-2 items-center">
                  <img src="barcelona.png" alt="" className="h-9 w-9" />
                  <span>Barcelona</span>
                </div>
              </div>
              <div className="flex gap-[46px]">
                <div className="flex items-center gap-2">
                  <img src="clock (8) 1.png" alt="" className="h-6 w-6" />
                  <span className="text-[17px] font-bold">5:00 pm</span>
                </div>
                <div className="flex items-center gap-2">
                  <img src="map-pin (9) 1.png" alt="" className="h-6 w-6" />
                  <span className="text-[17px] font-bold">Spain</span>
                </div>
              </div>
              <div className="flex gap-[92px]">
                <div className="flex items-center gap-2">
                  <img
                    src="heart.png"
                    alt=""
                    className="h-6 w-6 bg-transparent"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[17px] font-bold">View Details</span>
                  <img
                    src="chevron-down (17) 1.png"
                    alt=""
                    className="h-6 w-6"
                  />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-[2fr_1fr_1fr] gap-[93px] bg-[#3D526633] px-[32px] py-[23px] border border-[#FFFFFF80] rounded-[10px] ">
              <div className="flex gap-[44px] items-center">
                <div className="flex gap-2 items-center">
                  <img src="barcelona.png" alt="" className="h-9 w-9" />
                  <span>Barcelona</span>
                </div>
                <img src="Group 3100.png" alt="" />
                <div className="flex gap-2 items-center">
                  <img src="barcelona.png" alt="" className="h-9 w-9" />
                  <span>Barcelona</span>
                </div>
              </div>
              <div className="flex gap-[46px]">
                <div className="flex items-center gap-2">
                  <img src="clock (8) 1.png" alt="" className="h-6 w-6" />
                  <span className="text-[17px] font-bold">5:00 pm</span>
                </div>
                <div className="flex items-center gap-2">
                  <img src="map-pin (9) 1.png" alt="" className="h-6 w-6" />
                  <span className="text-[17px] font-bold">Spain</span>
                </div>
              </div>
              <div className="flex gap-[92px]">
                <div className="flex items-center gap-2">
                  <img
                    src="heart.png"
                    alt=""
                    className="h-6 w-6 bg-transparent"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[17px] font-bold">View Details</span>
                  <img
                    src="chevron-down (17) 1.png"
                    alt=""
                    className="h-6 w-6"
                  />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-[2fr_1fr_1fr] gap-[93px] bg-[#3D526633] px-[32px] py-[23px] border border-[#FFFFFF80] rounded-[10px] ">
              <div className="flex gap-[44px] items-center">
                <div className="flex gap-2 items-center">
                  <img src="barcelona.png" alt="" className="h-9 w-9" />
                  <span>Barcelona</span>
                </div>
                <img src="Group 3100.png" alt="" />
                <div className="flex gap-2 items-center">
                  <img src="barcelona.png" alt="" className="h-9 w-9" />
                  <span>Barcelona</span>
                </div>
              </div>
              <div className="flex gap-[46px]">
                <div className="flex items-center gap-2">
                  <img src="clock (8) 1.png" alt="" className="h-6 w-6" />
                  <span className="text-[17px] font-bold">5:00 pm</span>
                </div>
                <div className="flex items-center gap-2">
                  <img src="map-pin (9) 1.png" alt="" className="h-6 w-6" />
                  <span className="text-[17px] font-bold">Spain</span>
                </div>
              </div>
              <div className="flex gap-[92px]">
                <div className="flex items-center gap-2">
                  <img
                    src="heart.png"
                    alt=""
                    className="h-6 w-6 bg-transparent"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[17px] font-bold">View Details</span>
                  <img
                    src="chevron-down (17) 1.png"
                    alt=""
                    className="h-6 w-6"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
