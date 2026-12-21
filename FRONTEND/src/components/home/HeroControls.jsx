import { ChevronLeft, ChevronRight } from "lucide-react";

const buttonClasses = `
group
absolute
top-1/2
z-30
hidden
h-14
w-14
-translate-y-1/2
items-center
justify-center
rounded-full

border
border-white/20

bg-white/10
backdrop-blur-xl

text-white

shadow-[0_10px_40px_rgba(0,0,0,0.25)]

transition-all
duration-300

hover:scale-110
hover:bg-white
hover:text-black
hover:border-white
hover:shadow-[0_20px_50px_rgba(0,0,0,0.35)]

active:scale-95

focus:outline-none
focus:ring-2
focus:ring-white/60

lg:flex
`;

const HeroControls = ({ prev, next }) => {
  return (
    <>
      {/* Previous */}

      <button
        type="button"
        onClick={prev}
        aria-label="Previous Banner"
        className={`${buttonClasses} left-8 xl:left-12`}
      >
        <ChevronLeft
          size={28}
          strokeWidth={2.2}
          className="transition-transform duration-300 group-hover:-translate-x-1"
        />
      </button>

      {/* Next */}

      <button
        type="button"
        onClick={next}
        aria-label="Next Banner"
        className={`${buttonClasses} right-8 xl:right-12`}
      >
        <ChevronRight
          size={28}
          strokeWidth={2.2}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </button>
    </>
  );
};

export default HeroControls;
