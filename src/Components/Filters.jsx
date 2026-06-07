import { useRef,useEffect } from "react";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";

const Filters = () => {

    const scrollRef = useRef();

    const filters = [
        "All",
        "Mixes",
        "Music",
        "Podcasts",
        "Live",
        "Gaming",
        "News",
        "Sports",
        "Learning",
        "Technology",
        "Trending",
        "Movies",
        "Shopping",
        "Stories",
        "Beauty",
        "Comedy Movies",
        "Apps",
        "LifeStyle"
    ];

    const scrollLeft = () => {
        scrollRef.current.scrollLeft -= 200;
    };

    const scrollRight = () => {
        scrollRef.current.scrollLeft += 200;
    };

    return (

        <div className="flex items-center bg-white px-4 py-3 sticky  z-40">

            <button
                onClick={scrollLeft}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-200"
            >
                <FaAngleLeft />
            </button>

            <div
                ref={scrollRef}
       
                className="flex gap-3 overflow-x-auto scrollbar-hide scroll-smooth whitespace-nowrap flex-1 mx-3"
            >
      

                {filters.map((item, index) => (

                    <button
                        key={index}
                        className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium ${index === 0
                                ? "bg-black text-white"
                                : "bg-black-100 hover:bg-gray-200 "
                            }`}
                    >
                        {item}
                    </button>

                ))}

            </div>

            <button
                onClick={scrollRight}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-200"
            >
                <FaAngleRight />
            </button>
        
        </div>

    );
};

export default Filters;