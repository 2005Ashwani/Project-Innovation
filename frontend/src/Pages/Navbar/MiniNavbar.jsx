import { ChevronRight } from "lucide-react";
export default function MiniNavbar() {
  return (
    <div className="bg-[#f1f1f1]">
      <div className="ml-[10px] pr-[10px] ml-[139.200px] mr-[139.200px]  text-[12px]   text-[#666666] pt-1.5 ">
        {/* Navbar  */}
        <div className="flex">
          <button className="pr-2 flex">
            <div> Home </div>
            <ChevronRight className="h-4.5 w-4" />{" "}
          </button>
          <button className="pr-2 flex">
            <div> Files </div>
            <ChevronRight className="h-4.5 w-4" />{" "}
          </button>
          <button className="pr-2 flex">
            <div> WordPress </div>
            <ChevronRight className="h-4.5 w-4" />{" "}
          </button>
          <button className="pr-2 flex">
            <div> eCommerce</div>
            <ChevronRight className="h-4.5 w-4" />{" "}
          </button>
          <button className="pr-2 flex">
            <div> WooCommerce</div>
            <ChevronRight className="h-4.5 w-4" />{" "}
          </button>

          <button>Getway</button>
        </div>

        {/* Row2  */}
        <div className="mt-1">
          <h1 className=" font-bold text-[28px] text-[#454545] leading-9 ">
            Paddle Checkout for WooCommerce – Supports Subscriptions & Recurring
            Payments
          </h1>

          {/* Row3  */}
          <div className=" pb-[14px] text-[16px] flex pt-[7px]">
            <div className="text-[#454545]">
              By{" "}
              <span className="text-[#0084B4]  pr-[18px]">Codevibe_studio</span>
            </div>
            <div className="text-[#82B440]">Recently Updated </div>
          </div>

          {/* Row 3  */}
          <div className="flex gap-2">
            <div className="pr-4 pt-2 pb-2 pl-4 hover:bg-[#d9d6d6] cursor-pointer rounded-t-[2px] hover:border-l-[0.800px] hover:border-t-[0.800px] hover:border-r-[0.800px] hover:border-l-[0.800px]">
              Item Details
            </div>
            <div className="pr-4 pt-2 pb-2 pl-4 hover:bg-[#d9d6d6] cursor-pointer rounded-t-[2px] hover:border-l-[0.800px] hover:border-t-[0.800px] hover:border-r-[0.800px] hover:border-l-[0.800px]">Comments</div>
            <div className="pr-4 pt-2 pb-2 pl-4 hover:bg-[#d9d6d6] cursor-pointer rounded-t-[2px] hover:border-l-[0.800px] hover:border-t-[0.800px] hover:border-r-[0.800px] hover:border-l-[0.800px]">Support</div>
          </div>
        </div>
      </div>
      <div className="border-[0.800px] border-[#d9d6d6] "></div>
    </div>
  );
}
