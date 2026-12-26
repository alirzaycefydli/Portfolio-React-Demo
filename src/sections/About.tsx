import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Write clean and maintainable code that follows best practices.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Optimize your applications for speed and efficiency, ensuring a smooth user experience.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Work effectively with others to achieve common goals.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Think creatively to find new solutions and improve existing ones.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Building the future,
              <span className="font-serif italic font-normal text-white">
                {" "}
                one component at a time
              </span>
            </h2>
            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I am a passionate front-end developer with a strong focus on
                creating visually appealing and user-friendly web applications.
                With a keen eye for detail and a commitment to delivering
                high-quality code, I strive to bring innovative ideas to life
                through clean and efficient development practices.
              </p>
              <p>
                My expertise lies in leveraging modern web technologies to build
                responsive and interactive interfaces that enhance user
                experiences. I am constantly exploring new tools and frameworks
                to stay ahead in the ever-evolving world of web development.
              </p>
              <p>
                Collaboration is at the heart of my work ethic, and I enjoy
                working closely with designers, product managers, and fellow
                developers to bring projects from concept to completion. I am
                always eager to learn and grow, embracing challenges as
                opportunities for personal and professional development.
              </p>
            </div>
            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "My mission is to craft seamless digital experiences that
                captivate users and drive meaningful engagement. I am dedicated
                to pushing the boundaries of front-end development, continuously
                honing my skills to deliver exceptional results. "
              </p>
            </div>
          </div>
          {/* Right Column */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="glass rounded-2xl p-6 animate-fade-in"
                style={{ animationDelay: `${(index + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
