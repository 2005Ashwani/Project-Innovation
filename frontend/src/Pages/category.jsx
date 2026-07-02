import { useState } from "react";
import Navbar from "./Navbar/Navbar";
import SubNavbar from "./Navbar/SubNavbar";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import axios from "axios";
import { ShoppingCart } from "lucide-react";
import { ChevronRight } from "lucide-react";

export default function Category() {
  const location = useLocation();
  const navigate = useNavigate();
  const parentId = location.state?.parentId;
  console.log("Parent ID:", parentId);

  // Handle the category data based on the parentId
  const [categories, setCategories] = useState(null);
  const handleCategoryLoad = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3000/category/parent/${parentId}`,
      );
      setCategories(response?.data?.reply);
    } catch (error) {
      console.error("Error fetching category data:", error);
    }
  };

  useEffect(() => {
    handleCategoryLoad();
  }, []);

  useEffect(() => {
    console.log("The categories are:", categories);
  }, [categories]);

  const name = categories?.[0]?.name;
  const slug = categories?.[0]?.slug;
  const description = categories?.[0]?.description;
  console.log("The name is:", name);

  return (
    <div className="min-h-screen w-full bg-[#EBEDF4] ">
      <Navbar />
      <SubNavbar />

      {/* // Mini navbar show   */}
      <div className="bg-[#f1f1f1]">
        <div className="ml-[10px] pr-[10px] ml-[139.200px] mr-[139.200px]  text-[12px]   text-[#666666] pt-1.5 ">
          {/* Navbar  */}
          <div className="flex">
            <button className="pr-2 flex">
              <div> Home </div>
              <ChevronRight className="h-4.5 w-4" />{" "}
            </button>
            <button className="pr-2 flex">
              <div>{name}</div>
              <ChevronRight className="h-4.5 w-4" />{" "}
            </button>
          </div>

          {/* Row2  */}
          <div className="mt-1">
            <h1 className=" font-bold text-[28px] text-[#454545] leading-9 ">
              {description} Paddle Checkout for WooCommerce – Supports
              Subscriptions & Recurring Payments
            </h1>

            {/* Row3  */}
            <div className=" pb-[14px] text-[16px] flex pt-[7px]">
              <div className="text-[#454545]">{slug}</div>
            </div>
          </div>
        </div>
        <div className="border-[0.800px] border-[#d9d6d6] "></div>
      </div>

      {/* Showing one by one category  */}
      <button
        className="notex flex gap-14  flex-wrap mt-10 ml-[139.200px] mr-[139.200px] mb-10"
        onClick={() => {
          navigate("/productdetails", {
            state: { category_id: categories.category_id },
          });
        }}
      >
        {categories && categories.length > 0 ? (
          categories.map((category) => (
            <div key={category.id}>
              <div className="h-[272px] w-[285px] bg-[#ffffff]   p-1 rounded-[5px]  ">
                {/* // image  */}

                <div className="h-[155px] rounded-[5px]  ">
                  <img
                    src={categories?.categoriesImage}
                    className="h-[140px] w-full "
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
            </div>
          ))
        ) : (
          <p>No categories found.</p>
        )}
      </button>
    </div>
  );
}
