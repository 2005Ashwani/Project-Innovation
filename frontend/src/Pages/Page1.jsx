import image2 from "../photos/hero-image--popular-items-59cb79f0911d5732f203ee2bbae875a364e0877f5e668d4f50c23ed19f1a2742 (4).webp";
import { Search,SquareArrowOutUpRight } from "lucide-react";

export default function Page1() {
  return (
    <div className="text-[#666666] bg-[#EBEDF4] pt-10 pb-8">
  

      {/* paage1 Contents  */}
      <div className="pt-[40px] pb-[32px]  ">
        <div className="  flex">
          {/* Part 1  */}
          <div className="w-[50vw] mr-[64px] ">
            <div className="text-[32px] font-bold text-[#323232] notes">
              Thousands of code, scripts & plugins for every website build
            </div>

            <div className="mt-[8px] text-[18px] notes">
              Choose from ecommerce plugins, mobile app templates, PHP,
              Bootstrap & more for any budget, built by the world’s best
              developers.
            </div>

            <div className=" h-19 bg-[#ffffff] rounded-[8px] mt-20 flex "  id="searchbar">
              <div className="flex justify-center items-center gap-18 ">
                <input
                  type="text"
                  placeholder="e.g. ecommerce Plugin"
                  className=" mt-[12px] mb-[10px] pl-5 pr-5 ml-5 w-[415px] h-[40px] border-none  "
                ></input>
                <button className="bg-[#68A229] p-[8px] pl-3 pr-3 font-semibold text-[#F5F5F5] rounded-[8px] flex gap-2">
                  <Search height="10px  font-semibold"  />
                  Search
                </button>
              </div>
            </div>
          </div>

          {/* part 2  */}
          <div className=" w-[50vw]">
            <img src={image2} />
          </div>
        </div>
      </div>
    </div>
  );
}
