import CharacterCard from "./CharacterCard";

function CharacterList({ characters, onUpdate, onDelete }) {
  return (
    <ul className="mt-6 space-y-4">
      {characters.map((hero) => (
        <CharacterCard
          key={hero.id}
          hero={hero}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default CharacterList;
