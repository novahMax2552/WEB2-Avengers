import { useState, useEffect } from "react";
import axios from "axios";
import CharacterForm from "./components/CharacterForm";
import CharacterList from "./components/CharacterList";
import UpdateModal from "./components/UpdateModal";
import ConfirmDelete from "./components/ConfirmDelete";

const API_URL = "http://localhost:8000/characters";

function App() {
  const [characters, setCharacters] = useState([]);
  const [form, setForm] = useState({ name: "", realName: "", universe: "" });
  const [showForm, setShowForm] = useState(false);
  const [selected, setSelected] = useState(null);
  const [toDelete, setToDelete] = useState(null);

  const fetchCharacters = async () => {
    try {
      const res = await axios.get(API_URL);
      setCharacters(res.data);
    } catch (err) {
      console.error("Error fetching characters:", err);
    }
  };

  useEffect(() => {
    fetchCharacters();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newHero = {
      ...form,
      id: Date.now(),
    };
    try {
      await axios.post(API_URL, newHero);
      setForm({ name: "", realName: "", universe: "" });
      setShowForm(false);
      fetchCharacters();
    } catch (err) {
      console.error("Error adding hero:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setToDelete(null);
      fetchCharacters();
    } catch (err) {
      console.error("Error deleting hero:", err);
    }
  };

  const handleUpdate = async (id, updatedHero) => {
    try {
      await axios.put(`${API_URL}/${id}`, updatedHero);
      setSelected(null);
      fetchCharacters();
    } catch (err) {
      console.error("Error updating hero:", err);
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Avengers CRUD</h1>
      <button
        onClick={() => setShowForm(true)}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Create a Hero
      </button>

      {showForm && (
        <CharacterForm
          form={form}
          setForm={setForm}
          onSubmit={handleSubmit}
          onClose={() => setShowForm(false)}
        />
      )}

      <CharacterList
        characters={characters}
        onUpdate={(hero) => setSelected(hero)}
        onDelete={(hero) => setToDelete(hero)}
      />

      {selected && (
        <UpdateModal
          character={selected}
          onUpdate={handleUpdate}
          onClose={() => setSelected(null)}
        />
      )}

      {toDelete && (
        <ConfirmDelete
          hero={toDelete}
          onConfirm={handleDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  );
}

export default App;