import Button from "../components/shared/Button";
import Coder from "../components/vs-as-component/Coder";
import { MdArrowOutward } from "react-icons/md";

export default function Hero() {
  return (
    <section className="flex flex-col lg:flex-row gap-5 justify-between items-center m-4 lg:mt-12">
      <div className="flex-1 px-5 py-20 md:py-5 bg-[linear-gradient(0,0,0)] text-center md:text-left">
        <h6 className="flex items-center justify-center md:justify-start gap-2 mx-sm:text-[.8rem] font-bold ">
          <span className="relative flex size-2 md:size-3 ">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex size-2 md:size-3 rounded-full bg-green-400"></span>
          </span>
          Available To Work
        </h6>
        <div className="hero-text text-transparent">
          <h1 className="text-[3.5rem] md:text-[7rem] leading-14 md:leading-24 font-semibold my-3 lg:my-0">
            ABDULFATAH <br />
            ASLEH
          </h1>
          <div className="">
            <h3 className="text-[1.3rem] md:text-[3.5rem]">
              FRONTEND ENGINEER
            </h3>
            <h5 className="text-[1rem] md:text-[1.3rem]">REACT.JS / NEXT.JS</h5>
          </div>
        </div>
        <Button className="w-full mt-7 text-[1.2rem] md:text-[1.5rem] flex items-center justify-center gap-2 ">
          Get in touch <MdArrowOutward size={25} />
        </Button>
      </div>
      <Coder />
    </section>
  );
}
