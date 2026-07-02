import { useNavigate } from "react-router-dom";
import photo1 from "../photos/category-tiles-javascript-a58ab417448d4403b5029342c52ec58cf0f97c139fd68b136ef0780d3c6cc648.avif";
import { ShoppingCart } from "lucide-react";


export default function Page_4() {
  const navigvate=useNavigate();
  return (
    <div>
      <div className="">
        <div className="flex justify-center">
          <h1 className="text-[32px] notes item-center text-[#333333] pt-[64px]">
            Check out our newest code, scripts and templates
          </h1>
        </div>

        <div className="flex justify-center pl-20 pr-20">
          <h className="text-[16px] notes text-[#666666] pb[96px]">
            We carefully review new entries from our community one by one to
            make sure they meet high-quality design and functionality standards.
            From PHP scripts to Bootstrap skins, you’re always sure to find
            high-quality assets created by brilliant professionals.
          </h>
        </div>
      </div>

      {/* Navigation Section  */}
      <div className="mt-[16px] mb-[35px] mr-[20px] space-y-3 mb-[16px] flex justify-between   gap-2  flex-wrap">
        <button className="pt-4 pb-4 pl-10 pr-10 rounded-xl text-[#333333] bg-[#ffffff] text-[14px] flex justify-center">
          <p>JavaScript</p>
        </button>
        <button className="pt-4 pb-4 pl-10  pr-10 rounded-xl text-[#333333] bg-[#ffffff] text-[14px]">
          PHP Script
        </button>
        <button className="pt-4 pb-4 pl-8  pr-8 rounded-xl text-[#333333] bg-[#ffffff] text-[14px]">
          .NET
        </button>
        <button className="pt-4 pb-4 pl-8  pr-8 rounded-xl text-[#333333] bg-[#ffffff] text-[14px]">
          WordPress
        </button>
        <button className="pt-4 pb-4 pl-8  pr-8 rounded-xl text-[#333333] bg-[#ffffff] text-[14px] ">
          Plugins
        </button>
        <button className="pt-4 pb-4 pl-8  pr-8 rounded-xl text-[#333333] bg-[#ffffff] text-[14px]">
          CSS
        </button>
        <button className="pt-4 pb-4 pl-8  pr-8 rounded-xl text-[#333333] bg-[#ffffff] text-[14px]">
          HTML5
        </button>
        <button className="pt-4 pb-4 pl-8  pr-8 rounded-xl text-[#333333] bg-[#ffffff] text-[14px]">
          Mobile
        </button>
        <button className="pt-4 pb-4 pl-8  pr-8 rounded-xl text-[#333333] bg-[#ffffff] text-[14px]">
          Apps
        </button>
        <button className="pt-4 pb-4 pl-8  pr-8 rounded-xl text-[#333333] bg-[#ffffff] text-[14px]">
          Skins
        </button>
        <button className="pt-4 pb-4 pl-8 pr-8 rounded-xl text-[#333333] bg-[#ffffff] text-[14px]">
          Edge Animate Templates
        </button>
      </div>

      {/* // cards  */}
      <div className="notex flex gap-14  flex-wrap">
        {/* card1 */}
        <div className="h-[272px] w-[285px] bg-[#ffffff] rounded-[5px] p-1  ">
          {/* // image  */} 

          <div className="h-[155px] ">
            <img
              src={photo1}
              className="boxsaded h-[140px] rounded-[5px] w-full "
            />
          </div>

          {/* content  */}
          <div className="">
            <h1 className="text-[13px] font-semibold text-[#4D4D4D] flex justify-center-safe">
              <p className="font-bold">
                {" "}
                Autismia - Autistic Children Care Figma ...
              </p>
            </h1>
            <h4 className="text-[11px] pt-0.8 text-[#0c08084d] pl-4">
              by
              <span className="pl-1 font-semibold">
                HtmlDesign Templates in Children
              </span>
            </h4>
            <div className="flex justify-between pt-4 text-[#4D4D4D]">
              <h1 className="text-[15px] pl-4 font-bold">$20</h1>
            </div>

            <div className="flex justify-end pr-5 gap-2 text-[#4D4D4D] ">
              <button className="border-1 p-1   border-[#b4aaaa] border-[0.8px] bg-[#ffffff] text-[#666666] hover:bg-[#938e8e] hover:text-[#ffffff] cursor-pointer">
                <ShoppingCart />
              </button>
              <button className="border-1 pl-[16px] pr-[16px]  border-[0.8px]   border-[#087096] text-[#087096] text-[12px] hover:bg-[#087096] cursor-pointer hover:text-[#ffffff] font-semibold">
                Live Preview{" "}
              </button>
            </div>
          </div>
        </div>

        {/* card-2  */}
        <div className="h-[272px] w-[285px] bg-[#ffffff]  p-1 rounded-[5px]  ">
          {/* // image  */}

          <div className="h-[155px] ">
            <img src={photo1} className="h-[140px] w-full rounded-[5px] " />
          </div>

          {/* content  */}
          <div className="">
            <h1 className="text-[13px] font-semibold text-[#4D4D4D] flex justify-center-safe">
              <p className="font-bold">
                {" "}
                Autismia - Autistic Children Care Figma ...
              </p>
            </h1>
            <h4 className="text-[11px] pt-0.8 text-[#0c08084d] pl-4">
              by
              <span className="pl-1 font-semibold">
                HtmlDesign Templates in Children
              </span>
            </h4>
            <div className="flex justify-between pt-4 text-[#4D4D4D]">
              <h1 className="text-[15px] pl-4 font-bold">$20</h1>
            </div>

            <div className="flex justify-end pr-5 gap-2 text-[#4D4D4D] ">
              <button className="border-1 p-1   border-[#b4aaaa] border-[0.8px] bg-[#ffffff] text-[#666666] hover:bg-[#938e8e] hover:text-[#ffffff] cursor-pointer">
                <ShoppingCart />
              </button>
              <button className="border-1 pl-[16px] pr-[16px]  border-[0.8px]   border-[#087096] text-[#087096] text-[12px] hover:bg-[#087096] cursor-pointer hover:text-[#ffffff] font-semibold">
                Live Preview{" "}
              </button>
            </div>
          </div>
        </div>
        {/* card1 3 */}
        <div className="h-[272px] w-[285px] bg-[#ffffff]   p-1 rounded-[5px]  ">
          {/* // image  */}

          <div className="h-[155px] ">
            <img src={photo1} className="h-[140px] w-full   rounded-[5px]  " />
          </div>

          {/* content  */}
          <div className="">
            <h1 className="text-[13px] font-semibold text-[#4D4D4D] flex justify-center-safe">
              <p className="font-bold">
                {" "}
                Autismia - Autistic Children Care Figma ...
              </p>
            </h1>
            <h4 className="text-[11px] pt-0.8 text-[#0c08084d] pl-4">
              by
              <span className="pl-1 font-semibold">
                HtmlDesign Templates in Children
              </span>
            </h4>
            <div className="flex justify-between pt-4 text-[#4D4D4D]">
              <h1 className="text-[15px] pl-4 font-bold">$20</h1>
            </div>

            <div className="flex justify-end pr-5 gap-2 text-[#4D4D4D] ">
              <button className="border-1 p-1   border-[#b4aaaa] border-[0.8px] bg-[#ffffff] text-[#666666] hover:bg-[#938e8e] hover:text-[#ffffff] cursor-pointer">
                <ShoppingCart />
              </button>
              <button className="border-1 pl-[16px] pr-[16px]  border-[0.8px]   border-[#087096] text-[#087096] text-[12px] hover:bg-[#087096] cursor-pointer hover:text-[#ffffff] font-semibold">
                Live Preview{" "}
              </button>
            </div>
          </div>
        </div>
        {/* card1 4*/}
        <button className="h-[272px] w-[285px] bg-[#ffffff]  p-1 rounded-[5px] cursor-pointer"
        onClick={()=>navigvate("/productdetails")}
        >
          
          {/* // image  */}

          <div className="h-[155px] ">
            <img
              src="https://market-resized.envatousercontent.com/codecanyon.net/files/817489424/main.png?auto=format&q=94&cf_fit=crop&gravity=top&h=8000&w=590&s=d18b775397c5a494620976de69bf2dfe564a68743b2e82e13e678f90d74467ec"
              className="h-[140px] w-full   rounded-[5px]  "
            />{" "}
          </div>

          {/* content  */}
          <div className="">
            <h1 className="text-[13px] font-semibold text-[#4D4D4D] flex justify-center-safe">
              <p className="font-bold">
                {" "}
                Autismia - Autistic Children Care Figma ...
              </p>
            </h1>
            <h4 className="text-[11px] pt-0.8 text-[#0c08084d] pl-4">
              by
              <span className="pl-1 font-semibold">
                HtmlDesign Templates in Children
              </span>
            </h4>
            <div className="flex justify-between pt-4 text-[#4D4D4D]">
              <h1 className="text-[15px] pl-4 font-bold">$20</h1>
            </div>

            <div className="flex justify-end pr-5 gap-2 text-[#4D4D4D] ">
              <button className="border-1 p-1   border-[#b4aaaa] border-[0.8px] bg-[#ffffff] text-[#666666] hover:bg-[#938e8e] hover:text-[#ffffff] cursor-pointer">
                <ShoppingCart />
              </button>
              <button className="border-1 pl-[16px] pr-[16px]  border-[0.8px]   border-[#087096] text-[#087096] text-[12px] hover:bg-[#087096] cursor-pointer hover:text-[#ffffff] font-semibold">
                Live Preview{" "}
              </button>
            </div>
          </div>
        </button>
        {/* card5 */}
        <div className="h-[272px] w-[285px] bg-[#ffffff]   p-1 rounded-[5px]  ">
          {/* // image  */}

          <div className="h-[155px]  rounded-[5px] ">
            <img src={photo1} className="h-[140px] w-full " />
          </div>

          {/* content  */}
          <div className="">
            <h1 className="text-[13px] font-semibold text-[#4D4D4D] flex justify-center-safe">
              <p className="font-bold">
                {" "}
                Autismia - Autistic Children Care Figma ...
              </p>
            </h1>
            <h4 className="text-[11px] pt-0.8 text-[#0c08084d] pl-4">
              by
              <span className="pl-1 font-semibold">
                HtmlDesign Templates in Children
              </span>
            </h4>
            <div className="flex justify-between pt-4 text-[#4D4D4D]">
              <h1 className="text-[15px] pl-4 font-bold">$20</h1>
            </div>

            <div className="flex justify-end pr-5 gap-2 text-[#4D4D4D] ">
              <button className="border-1 p-1   border-[#b4aaaa] border-[0.8px] bg-[#ffffff] text-[#666666] hover:bg-[#938e8e] hover:text-[#ffffff] cursor-pointer">
                <ShoppingCart />
              </button>
              <button className="border-1 pl-[16px] pr-[16px]  border-[0.8px]   border-[#087096] text-[#087096] text-[12px] hover:bg-[#087096] cursor-pointer hover:text-[#ffffff] font-semibold">
                Live Preview{" "}
              </button>
            </div>
          </div>
        </div>
        
        {/* card-6  */}
        <div className="h-[272px] w-[285px] bg-[#ffffff]   p-1 rounded-[5px]  ">
          {/* // image  */}

          <div className="h-[155px] rounded-[5px]  ">
            <img src={photo1} className="h-[140px] w-full " />
          </div>

          {/* content  */}
          <div className="">
            <h1 className="text-[13px] font-semibold text-[#4D4D4D] flex justify-center-safe">
              <p className="font-bold">
                {" "}
                Autismia - Autistic Children Care Figma ...
              </p>
            </h1>
            <h4 className="text-[11px] pt-0.8 text-[#0c08084d] pl-4">
              by
              <span className="pl-1 font-semibold">
                HtmlDesign Templates in Children
              </span>
            </h4>
            <div className="flex justify-between pt-4 text-[#4D4D4D]">
              <h1 className="text-[15px] pl-4 font-bold">$20</h1>
            </div>

            <div className="flex justify-end pr-5 gap-2 text-[#4D4D4D] ">
              <button className="border-1 p-1   border-[#b4aaaa] border-[0.8px] bg-[#ffffff] text-[#666666] hover:bg-[#938e8e] hover:text-[#ffffff] cursor-pointer">
                <ShoppingCart />
              </button>
              <button className="border-1 pl-[16px] pr-[16px]  border-[0.8px]   border-[#087096] text-[#087096] text-[12px] hover:bg-[#087096] cursor-pointer hover:text-[#ffffff] font-semibold">
                Live Preview{" "}
              </button>
            </div>
          </div>
        </div>

        {/* card1 7*/}
        <div className="h-[272px] w-[285px] bg-[#ffffff]   p-1 rounded-[5px]  ">
          {/* // image  */}

          <div className="h-[155px] rounded-[5px] ">
            <img src={photo1} className="h-[140px] w-full " />
          </div>

          {/* content  */}
          <div className="">
            <h1 className="text-[13px] font-semibold text-[#4D4D4D] flex justify-center-safe">
              <p className="font-bold">
                {" "}
                Autismia - Autistic Children Care Figma ...
              </p>
            </h1>
            <h4 className="text-[11px] pt-0.8 text-[#0c08084d] pl-4">
              by
              <span className="pl-1 font-semibold">
                HtmlDesign Templates in Children
              </span>
            </h4>
            <div className="flex justify-between pt-4 text-[#4D4D4D]">
              <h1 className="text-[15px] pl-4 font-bold">$20</h1>
            </div>

            <div className="flex justify-end pr-5 gap-2 text-[#4D4D4D] ">
              <button className="border-1 p-1   border-[#b4aaaa] border-[0.8px] bg-[#ffffff] text-[#666666] hover:bg-[#938e8e] hover:text-[#ffffff] cursor-pointer">
                <ShoppingCart />
              </button>
              <button className="border-1 pl-[16px] pr-[16px]  border-[0.8px]   border-[#087096] text-[#087096] text-[12px] hover:bg-[#087096] cursor-pointer hover:text-[#ffffff] font-semibold">
                Live Preview{" "}
              </button>
            </div>
          </div>
        </div>
        {/* card1 8*/}
        <div className="h-[272px] w-[285px] bg-[#ffffff]   p-1 rounded-[5px]  ">
          {/* // image  */}

          <div className="h-[155px] rounded-[5px] ">
            <img src={photo1} className="h-[140px] w-full " />
          </div>

          {/* content  */}
          <div className="">
            <h1 className="text-[13px] font-semibold text-[#4D4D4D] flex justify-center-safe">
              <p className="font-bold">
                {" "}
                Autismia - Autistic Children Care Figma ...
              </p>
            </h1>
            <h4 className="text-[11px] pt-0.8 text-[#0c08084d] pl-4">
              by
              <span className="pl-1 font-semibold">
                HtmlDesign Templates in Children
              </span>
            </h4>
            <div className="flex justify-between pt-4 text-[#4D4D4D]">
              <h1 className="text-[15px] pl-4 font-bold">$20</h1>
            </div>

            <div className="flex justify-end pr-5 gap-2 text-[#4D4D4D] ">
              <button className="border-1 p-1   border-[#b4aaaa] border-[0.8px] bg-[#ffffff] text-[#666666] hover:bg-[#938e8e] hover:text-[#ffffff] cursor-pointer">
                <ShoppingCart />
              </button>
              <button className="border-1 pl-[16px] pr-[16px]  border-[0.8px]   border-[#087096] text-[#087096] text-[12px] hover:bg-[#087096] cursor-pointer hover:text-[#ffffff] font-semibold">
                Live Preview{" "}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-8">
        <button className="rounded-[5px] p-2 bg-[#78B530]">
          View More New Items
        </button>
      </div>
    </div>
  );
}
