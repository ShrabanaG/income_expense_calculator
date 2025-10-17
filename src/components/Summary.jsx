const Summary = ({ entries }) => {
  const income = entries
    .filter((e) => e.type === "income")
    .reduce((sum, e) => sum + Number(e.amount), 0);
  const expense = entries
    .filter((e) => e.type === "expense")
    .reduce((sum, e) => sum + Number(e.amount), 0);
  const balance = income - expense;

  const format = (n) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(n);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="text-xl font-semibold">Balance</h2>
        <p className="text-2xl text-green-600">{format(balance)}</p>
      </div>
      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="text-lg font-medium">Total Income</h2>
        <p className="text-lg text-green-700">{format(income)}</p>
      </div>
      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="text-lg font-medium">Total Expense</h2>
        <p className="text-lg text-red-700">{format(expense)}</p>
      </div>
    </div>
  );
};

export default Summary;
