import React, { useState } from "react";
import ActionButton from "./components/Button";
import { CheckboxRow } from "./components/CheckBoxRow";
import { LineSeparator } from "./components/Separator";

export default function App() {
  const pageLabels = ["Page 1", "Page 2", "Page 3", "Page 4"];
  // State for all checkboxes
  const [checkedList, setCheckedList] = useState([false, false, false, false]);
  // Select all: true if all are checked
  const allChecked = checkedList.every(Boolean);

  // Handle individual checkbox click
  const handleRowClick = (idx: number) =>
    setCheckedList((list) =>
      list.map((v, i) => (i === idx ? !v : v))
    );

  // Handle "select all" click
  const handleAllClick = () => {
    const newValue = !allChecked;
    setCheckedList(pageLabels.map(() => newValue));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start p-6">
      <div
        className="flex flex-col items-stretch"
        style={{
          width: 370,
          minHeight: 326,
          borderRadius: 6,
          border: "1px solid #E0E0E0",
          background: "#fff",
          boxShadow:
            "0px 8px 15px 0px rgba(20, 20, 43, 0.12), 0px 0px 4px rgba(20, 20, 43, 0.10)",
          paddingTop: 10,
          paddingBottom: 10,
        }}
      >
        {/* Select All row (controls all) */}
        <CheckboxRow
          label="All pages"
          checked={allChecked}
          onClick={handleAllClick}
        />
        <div className="my-2">
          <LineSeparator color="#E0E0E0" width={333} thickness={0.7} />
        </div>
        {/* Page checkboxes */}
        <div>
          {pageLabels.map((label, i) => (
            <CheckboxRow
              key={label}
              label={label}
              checked={checkedList[i]}
              onClick={() => handleRowClick(i)}
              style={i < pageLabels.length - 1 ? { marginBottom: 6 } : undefined}
            />
          ))}
        </div>
        <div className="my-2">
          <LineSeparator color="#E0E0E0" width={333} thickness={0.7} />
        </div>
        <div className="flex flex-row justify-center mt-4 mb-1 px-2">
          <ActionButton label="Done" />
        </div>
      </div>
    </div>
  );
}
