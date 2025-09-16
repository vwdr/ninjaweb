import Image from "next/image";
import avatar from "../../../../../public/team/avatar.webp";
import zachary from "../../../../../public/team/zachary.jpg";

export default function Members() {
  return (
    <div className="gap-10 grid auto-rows-fr grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 mt-20">
      {new Array(
        { name: "Ved Dwivedi", role: "Porgramming Team", avatar, },
        { name: "Vivek Nadella", role: "Programming Team", avatar, },        
        { name: "Harshvardan Nihilani", role: "Programming Team", avatar, },
        { name: "Abheek Amin", role: "Mechanical Team", avatar, },
        { name: "Shastha Venkatesh", role: "Mechanical Team", avatar, },
        { name: "Yashvir Hingorani", role: "Mechanical Team", avatar, },
        { name: "Ishaan Ghai", role: "Mechanical Team", avatar, },
        { name: "Atharv Gupta", role: "Mechanical Team", avatar, },
        { name: "Dhairya Punatar", role: "Mechanical Team", avatar, },
        { name: "Nisarg Akolia", role: "Operations Team", avatar, },



      ).map((v, i) => (
        <div key={i}>
          <div className="justify-center pb-8 grid place-items-center">
            <Image
              src={v.avatar}
              height={100}
              width={100}
              alt="img"
              className="rounded-full border-[1.5px] border-slate-300 mb-2"
            />
            <span className="text-base font-semibold md:text-xl text-gray-950">
              {v.name}
            </span>
            <p className="text-xs font-semibold text-blue-500">{v.role}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
