import { useEffect, useState } from "react";

const EntryForm = ({ onSubmit, editEntry, onCancelEdit }) => {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");

  useEffect(() => {
    if (editEntry) {
      setDescription(editEntry.description);
      setAmount(editEntry.amount);
      setType(editEntry.type);
    }
  }, [editEntry]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description || !amount) return alert("Please fill all fields.");
    const newEntry = {
      description,
      amount: parseFloat(amount),
      type,
    };
    onSubmit(newEntry);
    setDescription("");
    setAmount("");
    setType("income");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded-xl shadow flex-1 min-w-[260px]"
    >
      <h2 className="text-xl font-semibold mb-3">
        {editEntry ? "Edit Entry" : "Add Entry"}
      </h2>
      <div className="mb-2">
        <label className="block text-gray-600">Description</label>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border rounded w-full p-2"
          placeholder="e.g. Salary or Rent"
        />
      </div>
      <div className="mb-2">
        <label className="block text-gray-600">Amount</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border rounded w-full p-2"
          placeholder="0.00"
        />
      </div>
      <div className="flex gap-4 mb-3">
        <label className="flex items-center gap-1">
          <input
            type="radio"
            value="income"
            checked={type === "income"}
            onChange={(e) => setType(e.target.value)}
          />
          Income
        </label>
        <label className="flex items-center gap-1">
          <input
            type="radio"
            value="expense"
            checked={type === "expense"}
            onChange={(e) => setType(e.target.value)}
          />
          Expense
        </label>
      </div>
      <div className="flex gap-2">
        <button
          type="submit"
          className="bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700"
        >
          {editEntry ? "Save Changes" : "Add Entry"}
        </button>
        {editEntry && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="border px-4 py-2 rounded"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default EntryForm;
