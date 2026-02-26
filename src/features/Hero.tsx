import Button from "../components/shared/Button";
import Coder from "../components/vs-as-component/Coder";

export default function Hero() {
  return (
    <section className="flex flex-col lg:flex-row gap-5 justify-between items-center mx-4">
      <div className="flex-1 p-5 bg-[linear-gradient(0,0,0)]">
        <h6 className="flex items-center gap-2 mx-sm:text-[.8rem]">
          <span className="relative flex size-2 md:size-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex size-2 md:size-3 rounded-full bg-green-400"></span>
          </span>
          Available To Work
        </h6>
        <div className="hero-text text-transparent">
          <h1 className="text-[3rem] md:text-[7rem] leading-12 md:leading-24 font-semibold">
            ABDULFATAH <br />
            ASLEH
          </h1>
          <h3 className="text-[1.5rem] md:text-[3.5rem]">FRONTEND ENGINEER</h3>
          <h5 className="text-[0.75rem] md:text-[1.5rem]">REACT.JS / NEXT.JS</h5>
        </div>
        <Button className="w-full mt-7">Get in touch</Button>
      </div>
      <Coder />
    </section>
  );
}
