import { PencilIcon, TrashIcon } from "@heroicons/react/24/solid";

function CharacterCard({ hero, onUpdate, onDelete }) {
  return (
    <li className="border p-4 rounded shadow hover:shadow-lg transition">
      <h2 className="text-xl font-semibold">{hero.name}</h2>
      <p>Real Name: {hero.realName}</p>
      <p>Universe: {hero.universe}</p>
      <div className="flex gap-2 mt-2">
        <button
          onClick={() => onUpdate(hero)}
          className="flex items-center gap-1 bg-yellow-500 text-white px-3 py-1 rounded"
        >
          <PencilIcon className="h-4 w-4" />
          Update
        </button>
        <button
          onClick={() => onDelete(hero)}
          className="flex items-center gap-1 bg-red-600 text-white px-3 py-1 rounded"
        >
          <TrashIcon className="h-4 w-4" />
          Delete
        </button>
      </div>
    </li>
  );
}

export default CharacterCard;