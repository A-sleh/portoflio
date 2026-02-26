import "./coder.css";

const USER_INFO = {
  name: "Abdulfatah asleh",
  role: "Frontend Engineer",
  seniority: "Mid-Level",
  location: "Aleepo, Syria",
  skills: [
    ["Next.js", "React.js", "TypeScript"],
    ["JavaScript", "TailwindCSS", "nest.js"],
    ["Git", "HTML5", "CSS3"],
    ["Figma", "GitHub", , "Axios"],
    ["Node.js", "Express", "SQL"],
    ["React-query", "NPM & PNPM"],
  ],
};
const LEFT_SQUARE = "[";
const RIGHT_SQUAER = "]";
const LEFT_BREASE = "{";
const RIGHT_BREASE = "}";

export default function Coder() {
  return (
    <section className="main-container bg-black dark:bg-white rounded-md  border border-green-300 m-4 flex-1 w-full">
      <header className="px-6 py-3 text-white dark:text-black  flex justify-between items-center h-fit border-b-3 border-green-300">
        <div className="controller flex gap-2 ">
          <span className="rounded-full w-3 h-3 bg-red-500 cursor-pointer"></span>
          <span className="rounded-full w-3 h-3 bg-amber-400 cursor-pointer"></span>
          <span className="rounded-full w-3 h-3 bg-green-400 cursor-pointer"></span>
        </div>
        <span>about-me.js</span>
      </header>
      <main className="coder-container  text-white p-4">
        <h6 className="mr-2 text-pink-500 ">
          const
          <span className="mx-2 text-violet-500 ">enginer</span> ={" "}
          <span className="mx-2 text-gray-500">{LEFT_BREASE}</span>
        </h6>
        <h6 className="text-sm md:text-md font-medium dark:text-black">
          name:
          <span className="text-md md:text-lg text-green-400 font-light ml-2">
            '{USER_INFO.name}'
          </span>
        </h6>
        <h6 className="text-sm md:text-md font-medium dark:text-black">
          role:
          <span className="text-md md:text-lg text-green-400 font-light ml-2">
            '{USER_INFO.role}'
          </span>
        </h6>
        <h6 className="text-sm md:text-md font-medium dark:text-black">
          seniority:
          <span className="text-md md:text-lg text-green-400 font-light ml-2">
            '{USER_INFO.seniority}'
          </span>
        </h6>
        <h6 className="text-sm md:text-md font-medium dark:text-black">
          location:
          <span className="text-md md:text-lg text-green-400 font-light ml-2">
            '{USER_INFO.location}'
          </span>
        </h6>
        <h6 className="text-sm md:text-md font-medium dark:text-black">
          skills: <span className="text-gray-400">{LEFT_SQUARE}</span>
          <div className="skills">
            {USER_INFO.skills.map((sub_siklls, Idx) => {
              return (
                <h6 key={Idx}>
                  {sub_siklls.map((skill, S_Idx) => (
                    <span key={skill}>
                      <span className="text-cyan-600  font-light before:content-['\''] after:content-['\''] before:text-gray-400 after:text-gray-400 mx-1">
                        {skill}
                      </span>
                      <span className="font-light">,</span>
                    </span>
                  ))}
                </h6>
              );
            })}
          </div>
        </h6>
        <h6>
          <span className="text-gray-400">{RIGHT_SQUAER},</span>
        </h6>
        <h6 className="text-gray-400">{RIGHT_BREASE};</h6>
      </main>
      <footer className="px-6 py-3 flex justify-between border-t border-gray-200 text-gray-200 dark:text-gray-500">
        <span>UTF-8</span>
        <span>JavaScript</span>
        <span>Ln 14, Col 3</span>
      </footer>
    </section>
  );
}
