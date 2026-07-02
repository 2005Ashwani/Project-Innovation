import { SquareArrowOutUpRight } from "lucide-react";

export default function SubNavbar() {
  return (
    <div>
      {/* // Page 1 Navbar */}
      <div className="flex h-[48px]  bg-[#F5F5F5] text-[12px] text-[#666666] border-b-1 border-solid border-[#bdc0c9] flex-wrap">
        <button className="ml-8 pr-4 pl-4 mt-3 rounded-t-[3px] hov">All items</button>
{/* 
<div className="flex flex-col relative top-15">
  <div>1</div>
  <div>1</div>
  <div>1</div>
  <div>1</div>
  <div>1</div>
  <div>1</div>
  <div>1</div>
</div> */}


        <button className=" pr-4 hov pl-4 mt-3 rounded-t-[3px] hov">PHP Script</button>
        <button className=" pr-4 hov pl-4 mt-3 rounded-t-[3px] hov">eCommerce</button>
        <button className=" pr-4 hov pl-4 mt-3 rounded-t-[3px] hov">Java Script</button>
        <button className=" pr-4 hov pl-4 mt-3 rounded-t-[3px] hov">Mobile</button>
        <button className=" pr-4 hov pl-4 mt-3 rounded-t-[3px] hov">HTML5</button>
        <button className=" pr-4 hov pl-4 mt-3 rounded-t-[3px] hov">AI Tools</button>
        <button className=" pr-4 hov pl-4 mt-3 rounded-t-[3px] hov">WP Themes</button>
        <button className=" pr-4 hov pl-4 mt-3 rounded-t-[3px] hov">Plugins</button>
        <button className=" pr-4 pt-1.5 pl-5 rounded-t-[3px] hov flex mt-3.5">
          <p>Client Workspace</p>
          <SquareArrowOutUpRight height="12px" className="mt-1" />
        </button>
        <button className="hov pl-4 mt-3 rounded-t-[3px] hov pr-4 ">More</button>
      </div>
    </div>
  );
}
