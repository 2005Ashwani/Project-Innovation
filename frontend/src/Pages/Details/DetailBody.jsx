import DetailContent from "./BodyContent";

export default function DetailBody() {
  return (
    <div className="flex flex-col ">
      <div className="flex gap-15 mt-10 ">
        {/* 1 Row  */}
        <div className="">
          <div className="w-[45vw] p-[8px]  h-[400px] bg-[#f1f0f0] rounded-[5px] border-[#dedede] border-[0.800px] border-[#5a5959]">
          
            <img
              src="https://market-resized.envatousercontent.com/codecanyon.net/files/817489424/main.png?auto=format&q=94&cf_fit=crop&gravity=top&h=8000&w=590&s=d18b775397c5a494620976de69bf2dfe564a68743b2e82e13e678f90d74467ec"
              className="w-full"
            />

            <div className="flex justify-center mt-[25px] mb-[1px]">
              <button className="mr-3 bg-[#0084b4] text-[14px] pt-[5px] pb-[5px] pr-[50px] pl-[50px]  font-semibold rounded-[2px]">
                Live Preview
              </button>
              <button className="mr-3 bg-[#808080] text-[14px] pt-[5px] pb-[5px] pr-[50px] pl-[50px] font-semibold rounded-[2px]">
                Screenshots
              </button>
            </div>
          </div>

          <DetailContent />
        </div>
        {/* 2 Row  */}
        <div className="w-[26vw]  h-[410px] flex flex-col bg-[#fafafa] rounded-[5px] text-[#666666]  pt-[15px] pb-[15px] pl-[25px] pr-[25px] border-[0.800px] border-[#dedede] border-[0.800px] border-[#5a5959]">
          {/* row1  */}
          <div className="flex justify-between text-[16px] text-[#454545] pt-[10px] pb-[10px] ">
            <div className="font-bold">Regular License</div>
            <div className="text-[36px] font-bold">
              <span className="relative bottom-6   text-[15px]">$</span>49
            </div>
          </div>

          <div className="border-[0.800px] border-[#d9d6d6]"></div>

          {/* row2 */}
          <div className="text-[14px] text-[#545454] flex flex-col gap-0.5 pt-[12px] pb-[8px] pl-[4px] ">
            <div>Quality checked by Envato</div>
            <div>Future updates</div>
            <div>the author does not support this item</div>
            <div className="text-[#0084B4] ">What is support?</div>
          </div>

          {/* row3 */}
          <div>
            <div className="font-bold pt-1">Quantity</div>
            <div className="flex justify-evenly pt-5">
              <div className="border-[0.800px] border-[#cec9c9] p-2 rounded-[40px]">
                -
              </div>
              <div className="border-[0.800px] border-[#c9c7c7] p-2 pl-15 pr-15 rounded-2xl">
                1
              </div>
              <div className="border-[0.800px] border-[#c9c5c5] p-2 rounded-2xl">
                +
              </div>
            </div>
          </div>
          {/* row 4 */}
          <button className="mt-5 mb-5 bg-[#7AA93C] pt-[10px] pb-[10px] rounded-[4px]">
            Add to Cart
          </button>
          <div className="text-[12px] flex justify-center ">
            <div className="pb-[2px]">
              Price is in US dollars and excludes tax and handling fees
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
