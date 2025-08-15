import { useState } from "react";

function UpdateModal({ character, onUpdate, onClose }) {
  const [form, setForm] = useState({
    name: character.name,
    realName: character.realName,
    universe: character.universe,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(character.id, {
      ...form,
      id: character.id, // ← indispensable pour FastAPI
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded space-y-2 w-80">
        <h2 className="text-xl font-bold">Update Hero</h2>
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border p-2 w-full"
        />
        <input
          type="text"
          value={form.realName}
          onChange={(e) => setForm({ ...form, realName: e.target.value })}
          className="border p-2 w-full"
        />
        <input
          type="text"
          value={form.universe}
          onChange={(e) => setForm({ ...form, universe: e.target.value })}
          className="border p-2 w-full"
        />
        <div className="flex justify-between mt-4">
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
            Update
          </button>
          <button onClick={onClose} className="bg-gray-400 text-white px-4 py-2 rounded">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default UpdateModal;