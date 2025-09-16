import Image from "next/image";
import team from "../../../public/landing/team.jpeg";

export default function About() {
  return (
    <div className="relative bg-white p-10 shadow-md mt-24 rounded-lg">
      <div className="border-l-[1px] border-slate-300 h-28 right-1/2 absolute -top-[4.5rem]" />
      <h1 className="decoration-wavy max-w-4xl mb-8 mx-auto text-center font-display text-3xl font-medium tracking-tight text-red-500 md:text-5xl sm:text-48xl">
        Who are we?
      </h1>{" "}
      <div className="flex flex-col lg:flex-row mt-2 items-center justify-center">
        <Image
          src={team}
          alt="Image: a photo of team 26014's members together holding up a banner"
          className="lg:w-5/12 rounded-lg md:mr-6"
        />
        <div className="max-w-2xl md:text-lg tracking-tight text-slate-700">
          <p>
            We are Team 26014 Ninjabotics, a robotics team from Edison, New Jersey. Our
            team is made up of 8 high school friends who all strive to become a leader in their 
            community. Through the wonderful platform FIRST gives us, we aim to leave a
            lasting impact on our community. By doing so, not only do we help our community, 
            we inspire others to do so, too. Through this process, we are also able to better our
            own knowledge for future endeavors. 
          </p>
          <p className="mt-6">
            FTC 26014 Ninjabotics is a team dedicated to pushing the boundaries of
            innovation in the field of FIRST Tech Challenge (FTC). We epitomize
            excellence through their unwavering commitment to engineering
            brilliance and teamwork.
          </p>
        </div>
      </div>
    </div>
  );
}
