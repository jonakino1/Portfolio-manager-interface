export default function Settings() {
  return (
    <>
      <h2 className="text-2xl font-semibold mb-6">Settings</h2>

      <div className="bg-white rounded-xl shadow p-6 max-w-md">
        <label className="block mb-4">
          <span className="text-sm font-medium">Risk Preference</span>
          <select className="mt-1 w-full border rounded-lg p-2">
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </label>

        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
          Save Settings
        </button>
      </div>
    </>
  );
}
