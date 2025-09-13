import React from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiCalendar } from "react-icons/fi";

const ViewPaste = () => {
  const { id } = useParams();
  const allPastes = useSelector((state) => state.paste.pastes);
  const paste = allPastes.find((p) => p._id === id);

  if (!paste) {
    return (
      <div className="max-w-[1000px] mx-auto mt-10 text-center text-gray-600">
        Paste not found.
      </div>
    );
  }

  return (
    <div className="max-w-[1000px] mx-auto mt-8">
      {/* Title */}
      <input
        className="w-full p-3 border border-gray-300 rounded-xl bg-white focus:outline-none text-gray-800 font-semibold text-lg"
        type="text"
        value={paste.title}
        disabled
      />

      {/* Content */}
      <textarea
        className="w-full mt-5 p-4 border border-gray-300 rounded-xl bg-white focus:outline-none text-gray-700 leading-relaxed"
        value={paste.content}
        disabled
        rows={15}
      />

      {/* Date bottom right */}
      <div className="flex justify-end items-center gap-2 text-sm text-gray-500 mt-4">
        <FiCalendar size={14} />
        {new Date(paste.createdAt).toLocaleDateString(undefined, {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </div>
    </div>
  );
};

export default ViewPaste;
