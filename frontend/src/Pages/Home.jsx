import SubNavbar from "./Navbar/SubNavbar";
import Navbar from "./Navbar/Navbar";
import Page_1 from "./Page1";
import Page_2 from "./Page_2";
import Page_3 from "./Page_3";
import Page_4 from "./Page_4";
import Footer from "./Footer";
import DetailPage from "./Details/DetailBody";
export default function Home() {
  return (
    <div className="min-h-screen w-full bg-[#EBEDF4]">
      <Navbar />
      <SubNavbar />

      <div className=" pl-[28px] pr-[28px]">
        <Page_1 />
        <Page_2 />
        <Page_3 />
        <Page_4 />

        
      </div>
      <Footer />
    </div>
  );
}
