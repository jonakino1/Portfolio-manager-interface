import portfolioData from "../data/portfoliodata";

export default function Portfolio() {
  return (
    <>
      <h2 className="text-2xl font-semibold mb-6">My Portfolio</h2>

      <div className="bg-white rounded-xl shadow p-4 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Asset</th>
              <th className="p-3">Invested</th>
              <th className="p-3">Current</th>
              <th className="p-3">Profit / Loss</th>
            </tr>
          </thead>
          <tbody>
            {portfolioData.map((item, index) => (
              <tr key={index} className="border-b">
                <td className="p-3">{item.asset}</td>
                <td className="p-3 text-center">{item.invested}</td>
                <td className="p-3 text-center">{item.current}</td>
                <td
                  className={`p-3 text-center font-medium ${
                    item.pl.startsWith("+")
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {item.pl}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
