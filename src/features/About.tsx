import Image from "next/image";
import { assets } from "@/assets/index";
import SectionHeader from "@/components/Section-header";

export default function About() {
  return (
    <section className="m-4 mt-8 lg:mt-12">
      <SectionHeader title="About Me" />

      <div className="flex flex-col md:flex-row gap-3 items-end py-10">
        <div className="md:w-[60%]">
          <h2 className="font-semibold text-[1.5rem] md:text-[2.5rem]">
            WHO'S ME
          </h2>
          <p className="font-light text-[0.9rem] md:text-[1.4rem] md:leading-12 mb-5 md:mb-0">
            I'm Abdulfatah Asleh, a frontend developer. Passionate about
            creating modern websites and web applications with smooth user
            experiences, using the latest technologies like <b>React.js</b>, <b>Next.js</b>,
            and <b>TailwindCSS</b>. I am a quick learner with a self-learning attitude.
            I love to enhance the performance of any website. I have strong
            knowledge about how the website works behind the scenes; this point
            makes me build a professional website. I am available for any
            opportunity.
          </p>
        </div>
        <div className="development-skills space-y-5 w-full md:w-fit relative ">
          <span className="hidden md:block absolute -left-5 top-10 bottom-5 -right-5 border-3 border-dashed border-primary -z-10 translate-x-[45%]"></span>
          <div className="skill relative flex items-center gap-5 p-5 bg-primary text-white group hover:bg-white hover:text-black border-2 border-primary rounded-md md:translate-x-[70%] transition-all duration-300">
            <Image
              className="w-7 md:w-10 invert group-hover:invert-0 transition-all duration-300"
              src={assets.web_development_icon}
              alt="websit_devlopment"
            />
            <h3 className="text-[1rem] md:text-[1.3rem]">Website Development</h3>
          </div>
          <div  className="skill relative flex items-center gap-5 p-5 border-2 border-primary group hover:bg-primary hover:text-white rounded-md md:translate-x-[50%] transition-all duration-300">
            <Image
              className="w-7 md:w-10 group-hover:invert transition-all duration-300"
              src={assets.system_analysis_icon}
              alt="system_analysis"
            />
            <h3 className="text-[1rem] md:text-[1.3rem]">System Analysis</h3>
          </div>
          <div className="skill relative flex items-center gap-5 p-5 bg-primary text-white group hover:bg-white hover:text-black border-2 border-primary rounded-md transition-all duration-300">
            <Image
              className="w-7 md:w-10 invert group-hover:invert-0 transition-all duration-300"
              src={assets.deployment_icon}
              alt="deployment"
            />
            <h3 className="text-[1rem] md:text-[1.3rem]">Web Deployment</h3>
          </div>
        </div>
      </div>
    </section>
  );
}
