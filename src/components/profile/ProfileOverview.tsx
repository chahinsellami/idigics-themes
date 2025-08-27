import React from "react";
import { generateStars } from "./profileUtils";

interface ProfileOverviewProps {
  titleClasses?: string;
}

const ProfileOverview: React.FC<ProfileOverviewProps> = ({
  titleClasses = "font-bold text-xl text-slate-800 mb-6 pl-4 relative drop-shadow-sm",
}) => (
  <div className="mb-8 text-left">
    <h3 className={titleClasses}>
      Profile Overview
      <div className="absolute bottom-0 left-4 w-14 h-1 bg-gradient-to-r from-slate-700 to-blue-600 rounded-full" />
    </h3>
    <div className="mb-8 bg-gradient-to-b from-slate-50 to-white p-7 rounded-2xl border-2 border-slate-200/80 text-center shadow-lg">
      <h4 className="font-bold text-lg text-slate-800 mb-3">Global Rating</h4>
      <div className="text-amber-500 text-2xl flex justify-center gap-1 mb-4 drop-shadow-sm">
        {generateStars(4.8)}
      </div>
      <span className="text-slate-600 block mb-6">
        (4.8/5 based on 156 reviews)
      </span>
      <div className="flex justify-center gap-4 flex-wrap">
        <button
          className="bg-gradient-to-r from-slate-700 to-slate-600 text-white font-bold px-6 py-3 rounded-xl shadow-xl transition-all duration-300 hover:shadow-2xl"
          onClick={() => alert("Give Rating")}
        >
          Give Rating
        </button>
        <button
          className="bg-gradient-to-r from-slate-700 to-slate-600 text-white font-bold px-6 py-3 rounded-xl shadow-xl transition-all duration-300 hover:shadow-2xl"
          onClick={() => alert("Reserve Coupon")}
        >
          Reserve Coupon
        </button>
      </div>
    </div>
    <div className="mb-8 bg-gradient-to-b from-slate-50 to-white p-7 rounded-2xl border-2 border-slate-200/80 shadow-lg">
      <h4 className="font-bold text-lg text-slate-800 mb-4 text-center">
        Detailed Rating
      </h4>
      <ul className="max-w-md mx-auto space-y-3">
        {[
          { category: "Quality", score: 4.9 },
          { category: "Communication", score: 4.7 },
          { category: "Timeliness", score: 4.8 },
          { category: "Value", score: 4.6 },
        ].map((rating) => (
          <li
            key={rating.category}
            className="flex justify-between items-center p-3 bg-white/70 rounded-lg border border-slate-200/60"
          >
            <span className="font-medium text-slate-800">
              {rating.category}
            </span>
            <div className="text-amber-500 text-sm flex gap-px">
              {generateStars(rating.score)}
            </div>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default ProfileOverview;
