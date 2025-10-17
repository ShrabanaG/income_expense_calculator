import { useEffect, useState } from "react";
import EntryForm from "./components/EntryForm";
import EntryList from "./components/EntryList";
import Summary from "./components/Summary";

const STORAGE_KEY = "react_income_expense_entries_v1";

const App = () => {
  const [entries, setEntries] = useState([]);
  const [filter, setFilter] = useState("all");
  const [editEntry, setEditEntry] = useState(null);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setEntries(JSON.parse(saved));
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  const handleAddOrUpdate = (entry) => {
    if (editEntry) {
      setEntries((prev) =>
        prev.map((e) => (e.id === editEntry.id ? { ...entry, id: e.id } : e))
      );
      setEditEntry(null);
    } else {
      setEntries((prev) => [{ ...entry, id: crypto.randomUUID() }, ...prev]);
    }
  };

  const handleDelete = (id) => {
    if (confirm("Delete this entry?"))
      setEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const filteredEntries =
    filter === "all" ? entries : entries.filter((e) => e.type === filter);

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 p-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-2">
          Income & Expense Calculator
        </h1>
        <p className="text-center text-gray-500 mb-6">
          Track your money easily with CRUD operations
        </p>

        <Summary entries={entries} />

        <div className="my-6 flex flex-col md:flex-row gap-4">
          <EntryForm
            onSubmit={handleAddOrUpdate}
            editEntry={editEntry}
            onCancelEdit={() => setEditEntry(null)}
          />

          <div className="flex gap-3 items-center">
            <label className="font-medium">Filter:</label>
            {["all", "income", "expense"].map((f) => (
              <label key={f} className="flex gap-1 items-center">
                <input
                  type="radio"
                  name="filter"
                  value={f}
                  checked={filter === f}
                  onChange={(e) => setFilter(e.target.value)}
                />
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </label>
            ))}
          </div>
        </div>

        <EntryList
          entries={filteredEntries}
          onEdit={setEditEntry}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
};

export default App;
