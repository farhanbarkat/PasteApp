import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPastes } from "../Redux/PasteSlice";
import toast from "react-hot-toast";
import {
  FiEdit,
  FiEye,
  FiTrash2,
  FiCopy,
  FiShare2,
  FiCalendar,
} from "react-icons/fi";

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();

  const filterData = pastes
    .filter((paste) =>
      paste.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  function handleDelete(pasteId) {
    dispatch(removeFromPastes(pasteId));
  }

  function handleShare(pasteId) {
    const link = `${window.location.origin}/paste/${pasteId}`;
    navigator.clipboard
      .writeText(link)
      .then(() => toast.success("Link copied!"))
      .catch(() => toast.error("Failed to copy link"));
  }

  return (
    <div className="max-w-[1200px] mx-auto mt-6 text-gray-800">
      {/* Search */}
      <input
        className="p-2 rounded-xl w-full bg-white border border-gray-300 focus:outline-none focus:ring focus:ring-gray-200 placeholder-gray-400"
        type="search"
        placeholder="Search Here..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* All Pastes Container */}
      <div className="mt-8 border border-gray-300 rounded-xl bg-gray-50 p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-700">All Pastes</h2>

        <div className="flex flex-col gap-5">
          {filterData.length > 0 ? (
            filterData.map((paste) => (
              <div
                key={paste._id}
                className="relative border border-gray-300 rounded-lg p-5 bg-white hover:shadow transition text-left"
              >
                {/* Top right icons */}
                <div className="absolute top-4 right-4 flex gap-2">
                  <a
                    href={`/?pasteId=${paste?._id}`}
                    className="p-2 bg-gray-100 rounded-md text-gray-700 hover:bg-gray-200 transition"
                  >
                    <FiEdit size={16} />
                  </a>
                  <button
                    onClick={() => handleDelete(paste?._id)}
                    className="p-2 bg-gray-100 rounded-md text-gray-700 hover:bg-gray-200 transition"
                  >
                    <FiTrash2 size={16} />
                  </button>
                  <button
                    onClick={() => handleShare(paste?._id)}
                    className="p-2 bg-gray-100 rounded-md text-gray-700 hover:bg-gray-200 transition"
                  >
                    <FiShare2 size={16} />
                  </button>
                  <a
                    href={`/pastes/${paste?._id}`}
                    className="p-2 bg-gray-100 rounded-md text-gray-700 hover:bg-gray-200 transition"
                  >
                    <FiEye size={16} />
                  </a>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(paste?.content);
                      toast.success("Copied");
                    }}
                    className="p-2 bg-gray-100 rounded-md text-gray-700 hover:bg-gray-200 transition"
                  >
                    <FiCopy size={16} />
                  </button>
                </div>

                {/* Title + content */}
                <div className="pr-36">
                  <h3 className="text-lg font-semibold mb-1">{paste.title}</h3>
                  <p className="text-gray-600 whitespace-pre-wrap">
                    {paste.content}
                  </p>
                </div>

                {/* Date bottom right */}
                <div className="absolute bottom-4 right-4 flex items-center gap-2 text-sm text-gray-500">
                  <FiCalendar size={14} />
                  {new Date(paste.createdAt).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center">No pastes found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Paste;
