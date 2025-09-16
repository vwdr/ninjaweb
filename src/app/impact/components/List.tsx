import React from "react";
import ninjahacks from "../../../../public/impact/Ninjahacks.png";
import yt from "../../../../public/impact/yt.png";
import np from "../../../../public/impact/np.jpg";
import Image from "next/image";

export default function List() {
  return (
    <div className="relative mb-10 mt-20">
      {[
        {
          title: "Annual International Hackathon",
          subtitle: "NinjaHacks",
          description:
          <>
            "NinjaHacks is a virtual hackathon hosted by the members of the FTC team Ninjabotics. Open to students aged 13-18 from middle or high school, the event welcomes participants of all experience levels. With over <strong>1 million dollars </strong> in prizes, participants can submit projects in various categories and attend workshops to help guide them through the process. The hackathon features 9 technical expert judges from leading companies like Amazon, Indeed, DoorDash, Azure, Airbnb, Instacart, and Meta. Join our Discord server for updates and more information."
          </>,
          src: ninjahacks,
        },
        {
          title: "On Youtube",
          subtitle: "Ninjabotics, an education channel",
          description:
          <>
            "Ninjabotics has made a significant impact in the STEM community, reaching over 23,000+ views and 330 subscribers on our educational YouTube channel. Our content taught students worldwide to excel in Python programming, CAD design, and more. By sharing our expertise, we're not just teaching; we're building a global community of learners who are equipped to make their own mark on the world of technology."
          </>,
          src: yt,
        },
        {
          title: "Community Partners",
          subtitle: "Non-Profit Collaborations",
          description:
          <>
            "We’re proud to partner with mission-driven nonprofits to widen access to STEM. With <strong>HYPE</strong>, whose focus on sustainable solutions to global challenges mirrors our FTC team’s values, we co-led STEM workshops and mentoring that blend robotics with real-world problem-solving. With <strong>STEM4ALL</strong> in Baku, Azerbaijan, we delivered joint virtual workshops, interactive engineering sessions, and resource-sharing initiatives that opened new doors for under-resourced students. And with <strong>The Youth Tutoring Project</strong>, we paired innovative robotics education with personalized tutoring, inspiring and equipping hundreds of learners. Together, these collaborations amplify our impact—bringing hands-on STEM, mentorship, and practical skills to underserved communities locally and abroad."
          </>,
          src: np,
        },
      ].map((v, i) => (
        <React.Fragment key={i}>
          <div className="border-l-[1px] border-slate-300 h-36 right-1/2 absolute" />
          <div
            className={`flex flex-col ${
              i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
            } pt-20 items-center`}
          >
            <div className="p-10 bg-white shadow-md rounded-lg">
              <p className="text-red-500 tracking-wide text-lg sm:text-xl lg:text-2xl mb-1 font-medium">
                {v.title}
              </p>
              <h3 className="lg:text-3xl tracking-wide font-medium sm:text-2xl text-xl mb-4">
                {v.subtitle}
              </h3>
              <p className="text-gray-500 text-sm lg:text-base">
                {v.description}
              </p>
            </div>
            <Image
              src={v.src}
              alt="Image: FTC Team 26014 team members helping the local community at the event being described."
              className={`w-4/5 ${
                i % 2 === 0 ? "lg:ml-6" : "lg:mr-6"
              } mt-8 lg:mt-0 lg:w-2/5 rounded-lg
                ${["Annual International Hackathon", "On Youtube", "Community Partners"].includes(v.title) ? "border-4 border-black" : ""}`}
            />
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}
