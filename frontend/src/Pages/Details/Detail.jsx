import DetailBody from "../Details/DetailBody";
import Footer from "../Footer";
import MiniNavbar from "../Navbar/MiniNavbar";
import Navbar from "../Navbar/Navbar";
import SubNavbar from "../Navbar/SubNavbar";
import { useEffect } from "react";

export default function DetailPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#fafafa] relative top-0" id="DetailPageFont">
      <div className="">
        <Navbar />
        <SubNavbar className="" />
      </div>

      <MiniNavbar />
      <div className="ml-[139.200px] mr-[139.200px] pt-1 ">
        <DetailBody />
      </div>
      <Footer />
    </div>
  );
}
