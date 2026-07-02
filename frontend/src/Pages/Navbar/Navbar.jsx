import { ShoppingCart } from "lucide-react";
import Register from "../Register";
import { useNavigate } from "react-router-dom";
import image1 from "../../photos/codecanyon-09299c50d79dfe5cf129eeceacec330b0ee24ed7bf51a19aea3cb0112e2d4de0.webp";

export default function Navbar() {
  let navigate = useNavigate();
  return (
    <div>
      {/* hambermenu  */}
      <div className="hidden bg-[#181414] text-shadow-xs pt-2 text-[#ffffff] " id="hamber">
        <label className="btn btn-circle swap swap-rotate">
          {/* this hidden checkbox controls the state */}
          <input type="checkbox" />

          {/* hamburger icon */}
          <svg
            className="swap-off fill-current"
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            viewBox="0 0 512 512"
          >
            <path d="M64,384H448V341.33H64Zm0-106.67H448V234.67H64ZM64,128v42.67H448V128Z" />
          </svg>

          {/* close icon */}
          <svg
            className="swap-on fill-current"
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            viewBox="0 0 512 512"
          >
            <polygon points="400 145.49 366.51 112 256 222.51 145.49 112 112 145.49 222.51 256 112 366.51 145.49 400 256 289.49 366.51 400 400 366.51 289.49 256 400 145.49" />
          </svg>
        </label>
      </div>

      {/* // Without hamber  */}
      <div className=" bg-[#181414]  text-shadow-xs pt-2" id="nonhamber">
        {/* Row - 1 */}
        <div className="flex justify-around text-[13px] row1 ">
          {/* left  */}
          <img
            className="pt-3 w-[150px] h-[30px]"
            src="https://assets.market-storefront.envato-static.com/storefront/assets/logos/envato-market-0c6ef0bdbf918a098bf915273cd4ca39cb1afd7992deef185dafe33b2c623b2f.svg"
            height="20"
            alt="Envato Market logo"
          />

          {/* Right  */}
          <div className="">
            <button className="pt-[16px] pr-[16px] pl-[12px] pb-[12px] rounded-2xl h-100.16 w-49.7 hover:text-[#ffff] cursor-pointer">
              Start Selling
            </button>
            <button className="p-3 rounded-2xl h-131.16 w-49.7 hover:text-[#ffffff] cursor-pointer">
              Our Products
            </button>
            <button
              className="flex p-3 gap-3 absolute right-35 top-2 h-125.16 w-49.7 hover:text-[#333333] hover:text-[#ffffff] bg-[#313131]  cursor-pointer"
              onClick={() => {
                navigate("/login");
              }}
            >
              <ShoppingCart />
              Sign In
            </button>
          </div>
        </div>

        {/* Row 2 */}
        <div className="notes flex justify-around text-[16px] w-[70%] p-3 row2 ">
          <button className="hover:text-[#ffff] cursor-pointer ">
            Web Themes & Templates
          </button>
          <button className="hover:text-[#ffff] cursor-pointer">Code</button>
          <button className="hover:text-[#ffff] cursor-pointer">Video</button>
          <button className="hover:text-[#ffff] cursor-pointer">Audio</button>
          <button className="hover:text-[#ffff] cursor-pointer">
            Graphics
          </button>
          <button className="hover:text-[#ffff] cursor-pointer">Photos</button>
          <button className="hover:text-[#ffff] cursor-pointer">
            3D Files
          </button>
          {/* <button>|</button> */}
          <button className="hover:text-[#ffff] cursor-pointer">
            AI Tools & Unlimited Stock Assets
          </button>

          <button className="p-1 rounded-3xl flex absolute top-21 right-25 bg-[#323131]">
            <img src={image1} height="10" width="110px" alt=" Code Canyon" />
          </button>

        </div>
      </div>
    </div>
  );
}
