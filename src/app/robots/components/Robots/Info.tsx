import Image from "next/image";
import ITD from "../../../../../public/robots/FULL ROBOT.png";

export const info = [
 
  {
    name: "Into the Deep",
    image: ITD,
    description: `The name of the 2024-2025 game is Into the Deep, where two alliances composed of two robots compete to score as many game pieces as possible. Game pieces can be two types, specimens, or samples. Specimens are scored on the colored bars found in the middle area of the field called the submersible. Specimens are created by the human player, found in the observation zone, who takes samples and attaches a hook that allows it to be attached to the bars. Samples are also found in the submersible zone, and are scored in each respective team's buckets. In the end game, teams can earn points by touching the bar, hanging on the first bar, or hanging on the second bar. `,
  },

];

export default function Info({ active }: { active: number }) {
  return (
    <div className="xl:max-w-4xl flex flex-col items-center">
      <div className="text-center -translate-y-12 mb-4 text-5xl font-medium tracking-tight text-slate-900 sm:text-7xl pt-20">
        <span className="relative whitespace-nowrap text-red-500">
          <svg
            aria-hidden="true"
            viewBox="0 0 418 42"
            className="absolute left-0 top-2/3 h-[0.58em] w-full fill-red-300/70"
            preserveAspectRatio="none"
          >
            <path d="M203.371.916c-26.013-2.078-76.686 1.963-124.73 9.946L67.3 12.749C35.421 18.062 18.2 21.766 6.004 25.934 1.244 27.561.828 27.778.874 28.61c.07 1.214.828 1.121 9.595-1.176 9.072-2.377 17.15-3.92 39.246-7.496C123.565 7.986 157.869 4.492 195.942 5.046c7.461.108 19.25 1.696 19.17 2.582-.107 1.183-7.874 4.31-25.75 10.366-21.992 7.45-35.43 12.534-36.701 13.884-2.173 2.308-.202 4.407 4.442 4.734 2.654.187 3.263.157 15.593-.78 35.401-2.686 57.944-3.488 88.365-3.143 46.327.526 75.721 2.23 130.788 7.584 19.787 1.924 20.814 1.98 24.557 1.332l.066-.011c1.201-.203 1.53-1.825.399-2.335-2.911-1.31-4.893-1.604-22.048-3.261-57.509-5.556-87.871-7.36-132.059-7.842-23.239-.254-33.617-.116-50.627.674-11.629.54-42.371 2.494-46.696 2.967-2.359.259 8.133-3.625 26.504-9.81 23.239-7.825 27.934-10.149 28.304-14.005.417-4.348-3.529-6-16.878-7.066Z" />
          </svg>
          {info[active].name}
        </span>
      </div>
      <Image
        src={info[active].image}
        alt="Image: team 479's powerplay (2023 season) robot in a render"
      />

      <div className="relative pt-20">
        <div className="border-l-[1px] border-slate-300 h-36 right-1/2 absolute top-0" />
        <div className="p-10 bg-white shadow-md rounded-lg">
          <p className="max-w-3xl text-base tracking-wide text-slate-700">
            {info[active].description}
          </p>
        </div>
      </div>

      <div className="border-t-[1px] w-3/4 ml-auto my-8 mr-auto border-slate-300" />
    </div>
  );
}
