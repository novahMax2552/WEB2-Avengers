function ConfirmDelete({ hero, onConfirm, onCancel }) {
  if (!hero) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded space-y-4 w-80 shadow-lg">
        <h2 className="text-xl font-bold text-red-600">Delete {hero.name}?</h2>
        <p className="text-gray-700">Are you sure you want to remove this hero from the list?</p>
        <div className="flex justify-between">
          <button
            onClick={() => onConfirm(hero.id)}
            className="bg-red-600 text-white px-4 py-2 rounded"
          >
            Confirm
          </button>
          <button
            onClick={onCancel}
            className="bg-gray-400 text-white px-4 py-2 rounded"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDelete;