export default function AISuggestions() {
  const suggestions = [
    "Increase allocation in large-cap funds.",
    "Reduce high-risk crypto exposure.",
    "Start SIP in Nifty 50 index fund.",
  ];

  return (
    <>
      <h2 className="text-2xl font-semibold mb-6">AI Suggestions</h2>

      <div className="space-y-4">
        {suggestions.map((text, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow p-4 border-l-4 border-indigo-500"
          >
            {text}
          </div>
        ))}
      </div>
    </>
  );
}
