import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToPastes, updateToPastes } from "../Redux/PasteSlice";
import { FiCopy } from 'react-icons/fi';
import toast from "react-hot-toast";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");

  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes);

  useEffect(() => {
    if (pasteId) {
      const paste = allPastes.find((p) => p._id === pasteId);
      if (paste) {
        setTitle(paste.title);
        setValue(paste.content);
      }
    }
  }, [pasteId, allPastes]);

  const createPaste = () => {
    if (!title.trim() || !value.trim()) return;

    const paste = {
      title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };

    if (pasteId) {
      dispatch(updateToPastes(paste));
    } else {
      dispatch(addToPastes(paste));
    }

    setTitle("");
    setValue("");
    setSearchParams({});
  };

  const copyContent = () => {
    if (value.trim()) {
      navigator.clipboard.writeText(value);
      toast.success("Copied!")
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 px-4">
      {/* Title + Button */}
      <div className="flex gap-4 justify-between">
        <input
          className="p-2 rounded-xl border w-2/3 text-gray-800"
          type="text"
          placeholder="Enter title here..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button
          className="px-5 py-2 rounded-xl bg-purple-600 text-white font-semibold hover:bg-purple-700 active:bg-purple-800 transition-colors"
          onClick={createPaste}
        >
          {pasteId ? "Update Paste" : "Create Paste"}
        </button>
      </div>

      {/* Content box */}
      <div className="mt-6 border rounded-xl overflow-hidden">
        {/* Mini navbar - smaller */}
        <div className="flex items-center justify-between bg-gray-100 px-3 py-1.5">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
          </div>
          <button
            onClick={copyContent}
            className="text-xs text-gray-600 hover:text-gray-800 font-medium"
          >
          <FiCopy size={16} />
          </button>
        </div>

        <textarea
          className="w-full p-4 min-h-[300px] outline-none text-gray-800"
          placeholder="Write your content here..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </div>
    </div>
  );
};

export default Home;
