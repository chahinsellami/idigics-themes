import React from "react";

interface ProfileMilestonesProps {
  titleClasses?: string;
}

const milestones = [
  { text: "Started my entrepreneurial journey", year: "2020" },
  { text: "Launched first successful product", year: "2021" },
  { text: "Reached 10,000 customers", year: "2022" },
  { text: "Expanded to international markets", year: "2023" },
  { text: "Building the next big thing", year: "2024" },
];

const ProfileMilestones: React.FC<ProfileMilestonesProps> = ({
  titleClasses = "font-bold text-xl text-slate-800 mb-6 pl-4 relative drop-shadow-sm",
}) => (
  <div className="mb-8 text-left">
    <h3 className={titleClasses}>
      Milestones
      <div className="absolute bottom-0 left-4 w-14 h-1 bg-gradient-to-r from-slate-700 to-blue-600 rounded-full" />
    </h3>
    <ul className="border-l-4 border-slate-300/50 pl-6 ml-4 space-y-6">
      {milestones.map((milestone, index) => (
        <li
          key={index}
          className="relative bg-white/80 p-5 rounded-xl border border-slate-200/60 shadow-md"
        >
          <div className="absolute -left-10 top-6 w-5 h-5 rounded-full bg-gradient-to-br from-slate-700 to-blue-600 border-4 border-white shadow-lg"></div>
          <div className="flex justify-between items-center">
            <div>{milestone.text}</div>
            <span className="inline-block text-xs text-white font-bold mt-2 bg-gradient-to-r from-blue-600 to-slate-700 px-3 py-1 rounded-full shadow-md">
              {milestone.year}
            </span>
          </div>
        </li>
      ))}
    </ul>
  </div>
);

export default ProfileMilestones;
