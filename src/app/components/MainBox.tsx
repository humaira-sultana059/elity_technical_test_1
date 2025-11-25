"use client";
import { useState } from "react";

type CheckboxProps = {
  label: string;
  checked: boolean;
  onToggle: () => void;
};

function Checkbox({ label, checked, onToggle }: CheckboxProps) {
  return (
    <div
      className="flex items-center justify-between py-2 cursor-pointer select-none"
      onClick={onToggle}
    >
      <span className="text-gray-700 text-base">{label}</span>
      <div
        className={`w-[23px] h-[23px] border rounded-md flex items-center justify-center relative group ${
          checked
            ? "bg-[#2469F6] hover:bg-[#5087F8] border-[#2469F6] hover:border-[#5087F8]"
            : "bg-white border-[#CDCDCD] hover:border-[#c4c3c3]"
        }`}
      >
        {checked ? (
          <img src="/check-mark.png" className="w-3 h-3" />
        ) : (
          <img
            src="/hover-check.png"
            className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity"
          />
        )}
      </div>
    </div>
  );
}

function MainBox() {
  const pages: string[] = ["Page 1", "Page 2", "Page 3", "Page 4"];
  const [selected, setSelected] = useState<string[]>([]);

  const togglePage = (page: string) => {
    setSelected((prev) =>
      prev.includes(page) ? prev.filter((p) => p !== page) : [...prev, page]
    );
  };

  const toggleAll = () => {
    if (selected.length === pages.length) setSelected([]);
    else setSelected([...pages]);
  };
  return (
    <div className="w-[370px] h-[326px] bg-white border border-[#eee] rounded-md drop-shadow-lg drop-shadow-[#14141421]  py-2.5 px-5 mt-[85px]">
      <Checkbox
        label="All pages"
        checked={selected.length === pages.length}
        onToggle={toggleAll}
      />

      <div className="border-t-[0.7px] border-[#CDCDCD] my-2"></div>

      {pages.map((page) => (
        <Checkbox
          key={page}
          label={page}
          checked={selected.includes(page)}
          onToggle={() => togglePage(page)}
        />
      ))}
      <div className="border-t-[0.7px] border-[#CDCDCD] my-2  "></div>

      <button
        className="w-full bg-[#FFCE22] text-gray-800 font-medium py-2.5 rounded-md mt-4 hover:bg-yellow-500"
        onClick={() => console.log("Selected pages:", selected)}
      >
        Done
      </button>
    </div>
  );
}

export default MainBox;
