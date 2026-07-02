import { SquareArrowOutUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Page_2() {
  const [response, setResponse] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const handlePosterLoad = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/category/PosterHome",
      );
      setResponse(response?.data?.reply);
    } catch (error) {
      console.error("Error fetching poster data:", error);
    }
  };

  useEffect(() => {
    handlePosterLoad();
    // console.log("PosterHome function called", response);
  }, []);

  // useEffect(() => {
  //   console.log("PosterHome function called", response);
  //   console.log("PosterHome function called", currentIndex);
  // }, [response, currentIndex]);

  // AutoSlide

  useEffect(() => {
    if (!response || response.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, [response]);

  const handleTransitionEnd = () => {
    if (!response || response.length === 0) return;

    if (currentIndex >= response.length - 1) {
      setAnimate(false);
      setCurrentIndex(0);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimate(true);
        });
      });
    }
  };

  return (
    <div className="overflow-hidden w-full mb-10 rounded-2xl  ">
      <div
        className={`flex ${animate ? "transition-transform duration-700" : ""}`}
        style={{
          transform: `translateX(-${currentIndex * 100}%)`,
          rounded: "2xl",
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        {response?.map((item) => (
          <div
            key={item.id}
            className="min-w-full h-[21rem] bg-[#1A1A1A] flex rounded-2xl justify-center ml-0.5"
          >
            {/* Left */}
            <div
              key={`text-${currentIndex}`}
              className="w-[50%] px-20 pt-1.5 flex flex-col justify-center animate-fade rounded-2xl"
            >
              <h1 className="text-[#87E645] text-[36px] font-semibold overflow-hidden">
                {item?.title}
              </h1>

              <h2 className="text-white text-[34px] underline font-semibold overflow-hidden leading-tight mt-2">
                {item?.thought}
              </h2>

              <p className="text-gray-300 mt-6 text-lg leading-8 overflow-hidden">
                {item?.description}
              </p>

              <button className="mt-4 mb-4 w-fit bg-[#9CEE69] text-black font-bold px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-[#87E645] transition">
                Start Now
                <SquareArrowOutUpRight size={16} />
              </button>
            </div>

            {/* Right */}
            <div className="w-[50%] pt-5 flex justify-center">
              <img src={item.image} alt={item.tittle} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
