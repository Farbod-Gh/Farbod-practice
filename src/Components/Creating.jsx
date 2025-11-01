import { useState } from "react";

export default function Creating({ onCancel, onSave }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    tasks: []
  });
  function handleInputChange(event) {
    const { name, value } = event.target;
    setFormData((state) => ({ ...state, [name]: value }));
  }
  function handleSave() {
    if (!formData.title) return;
    onSave(formData);
  }
  return (
    <section>
      <div className="flex justify-end gap-2">
        <button
          onClick={onCancel}
          className="bg-white text-gray-400 rounded px-4 py-2 hover:bg-red-500 hover:text-white"
        >
          Cancel
        </button>
        <button
          onClick={handleSave}
          className="bg-gray-600 text-gray-400 rounded px-4 py-2 hover:bg-green-500 hover:text-white"
        >
          Save
        </button>
      </div>
      <div className="flex flex-col">
        <label htmlFor="" className=" uppercase text-2xl text-gray-800">
          Title
        </label>
        <input
          name="title"
          value={formData.title}
          type="text"
          onChange={handleInputChange}
          className="mb-6 bg-gray-200"
        />
        <label htmlFor="" className=" uppercase text-2xl text-gray-800">
          Description
        </label>
        <textarea
          name="description"
          id="description"
          className="mb-6 bg-gray-200 h-20"
          onChange={handleInputChange}
        ></textarea>
        <label htmlFor="" className=" uppercase text-2xl text-gray-800">
          Due date
        </label>
        <input
          name="date"
          value={formData.date}
          onChange={handleInputChange}
          type="date"
          className="mb-6 bg-gray-200"
        />
      </div>
    </section>
  );
}
