const EntryList = ({ entries, onEdit, onDelete }) => {
  const format = (n) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(n);

  if (entries.length === 0)
    return <p className="text-center text-gray-500">No entries yet.</p>;

  return (
    <ul className="space-y-3">
      {entries.map((e) => (
        <li
          key={e.id}
          className="flex justify-between items-center bg-white p-3 rounded-xl shadow"
        >
          <div>
            <p className="font-medium">{e.description}</p>
            <p
              className={`text-sm ${
                e.type === "income" ? "text-green-600" : "text-red-600"
              }`}
            >
              {format(e.amount)} ({e.type})
            </p>
          </div>
          <div className="flex gap-2">
            <button
              className="border px-3 py-1 rounded hover:bg-gray-100"
              onClick={() => onEdit(e)}
            >
              Edit
            </button>
            <button
              className="border px-3 py-1 rounded hover:bg-gray-100"
              onClick={() => onDelete(e.id)}
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default EntryList;
