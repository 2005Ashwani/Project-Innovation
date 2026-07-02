import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

export default function Page_3() {
  const navigate = useNavigate();

  const [response, setResponse] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleCategoryClick = async () => {
    try {
      const res = await axios.get("http://localhost:3000/category/CategoryHome");

      console.log("Complete Response:", res);
      console.log("Reply:", res.data.reply);

      setResponse(res.data.reply);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleCategoryClick();
  }, []);

  return (
    <div>
      <div className="flex flex-wrap gap-7">
        {response.map((item, index) => (
          <div
            key={index}
            className="boxs group hover:bg-white cursor-pointer rounded-xl bg-[#ffffff80] pt-[20px] px-[48px] h-[378px] w-[410.800px] flex flex-col justify-between overflow-hidden transition-all duration-300 "
          >
            {/* Top Section */}
            <div className="text-[#333333]">
              <div className="flex justify-center">
                <button
                  className="notes text-[32px] font-bold hover:underline cursor-pointer"
                  onClick={() =>
                    navigate("/category", {
                      state: {
                        parentId: item.parent_id,
                      },
                    })
                  }
                >
                  {item.name}
                </button>
              </div>

              <p className="notes text-[14.8px] mt-[8px] mb-[4px] text-center">
                {item.slug}
              </p>

              <div className="text-[14px] flex justify-around text-[#0982AF]">
                <div className="notes">Newest</div>
                <div className="notes">Bestsellers</div>
              </div>
            </div>

            {/* Bottom Section (Image Container) */}
            <div>
              <img
                src={item.categoriesImage}
                className="rounded-xs w-full object-cover relative top-5 transform translate-y-0 group-hover:-translate-y-5 transition-all duration-500 boxshadow pl-[4px] pr-[4px] pt-[4px] rounded-xs hoverimage"
                alt={item.title}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-8">
        <button className="rounded-[8px] p-2.5 bg-[#78B530] text-white">
          View all Categories
        </button>
      </div>
    </div>
  );
}
