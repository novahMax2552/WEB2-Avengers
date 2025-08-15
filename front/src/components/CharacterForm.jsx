import { useState } from "react";

function CharacterForm({ form, setForm, onSubmit, onClose }) {
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.realName || !form.universe) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      await onSubmit(e);
      setError("");
    } catch (err) {
      if (err.response?.status === 400) {
        setError(err.response.data.detail);
      } else {
        setError("Something went wrong.");
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-4 space-y-2 bg-white p-4 rounded shadow-lg transition-all duration-300 animate-fade-in"
    >
      <h2 className="text-xl font-bold text-blue-700">Create a New Hero</h2>

      {error && (
        <div className="bg-red-100 text-red-700 p-2 rounded animate-pulse">
          {error}
        </div>
      )}

      <input
        type="text"
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className="border p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <input
        type="text"
        placeholder="Real Name"
        value={form.realName}
        onChange={(e) => setForm({ ...form, realName: e.target.value })}
        className="border p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <input
        type="text"
        placeholder="Universe"
        value={form.universe}
        onChange={(e) => setForm({ ...form, universe: e.target.value })}
        className="border p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <div className="flex gap-2 mt-2">
        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition"
        >
          Add Hero
        </button>
        <button
          type="button"
          onClick={onClose}
          className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded transition"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default CharacterForm;
