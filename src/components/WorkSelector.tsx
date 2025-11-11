// ...existing code...
import React from "react";
import { WORK_CATEGORIES } from "../components/data/workCategories";

interface WorkSelectorProps {
  onWorkSelect: (selectedWork: string[]) => void;
}

const WorkSelector: React.FC<WorkSelectorProps> = ({ onWorkSelect }) => {
  const [workItems, setWorkItems] = React.useState<string[]>([]);
  const [inputValue, setInputValue] = React.useState<string>("");
  const [category, setCategory] = React.useState<string>(WORK_CATEGORIES[0]);

  const handleAddWork = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    const itemLabel = `${category} - ${trimmed}`;
    if (workItems.includes(itemLabel)) return;
    const updatedWorkItems = [...workItems, itemLabel];
    setWorkItems(updatedWorkItems);
    onWorkSelect(updatedWorkItems);
    setInputValue("");
  };

  const handleRemoveWork = (work: string) => {
    const updatedWorkItems = workItems.filter((item) => item !== work);
    setWorkItems(updatedWorkItems);
    onWorkSelect(updatedWorkItems);
  };

  return (
    <div>
      <h3>Select Work</h3>
      <div
        style={{
          display: "flex",
          gap: 8,
          alignItems: "center",
          marginBottom: 8,
        }}
      >
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ minWidth: 140 }}
        >
          {WORK_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter work item"
          style={{ flex: 1 }}
        />
        <button onClick={handleAddWork}>Add Work</button>
      </div>

      <ul>
        {workItems.map((work, index) => (
          <li key={index}>
            {work}{" "}
            <button onClick={() => handleRemoveWork(work)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default WorkSelector;
