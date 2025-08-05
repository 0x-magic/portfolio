import Typewriter from "typewriter-effect";

export default function Typing() {
  return (
    <div className="text-center h-8">
      <Typewriter
        onInit={(typewriter) => {
          typewriter
            .typeString('<span style="color: #f59e0b; font-size: 14px; font-weight: 400;">Senior Full Stack Engineer</span>')
            .pauseFor(2500)
            .deleteAll(17)

            .typeString('<span style="color: #f59e0b; font-size: 14px; font-weight: 400;">Web Development</span>')
            .pauseFor(2500)
            .deleteAll(17)

            .typeString('<span style="color: #f59e0b; font-size: 14px; font-weight: 400;">Mobile App Development</span>')
            .pauseFor(2500)
            .deleteAll(17)
            .start()

            .typeString('<span style="color: #f59e0b; font-size: 14px; font-weight: 400;">Blockchain Development</span>')
            .pauseFor(2500)
            .deleteAll(17)
            .start()

            .typeString('<span style="color: #f59e0b; font-size: 14px; font-weight: 400;">Team Lead</span>')
            .pauseFor(2500)
            .deleteAll(17)

            .typeString('<span style="color: #f59e0b; font-size: 14px; font-weight: 400;">Cloud Engineer</span>')
            .pauseFor(2500)
            .deleteAll(17);
        }}
        options={{
          autoStart: true,
          loop: true,
          cursor: "",
          delay: 17,
        }}
      />
    </div>
  );
}
