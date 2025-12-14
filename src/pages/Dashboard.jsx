import Card from "../components/card.jsx";

export default function Dashboard() {
  return (
    <>
      <h2 className="text-2xl font-semibold mb-6">Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="Total Investment" value="₹1,25,000" />
        <Card title="Current Value" value="₹1,42,500" />
        <Card title="AI Confidence" value="87%" />
      </div>
    </>
  );
}
