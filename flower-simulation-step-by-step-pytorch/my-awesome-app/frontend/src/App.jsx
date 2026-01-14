import React, { useState } from "react";
import axios from "axios";
import StatusCards from "./components/StatusCards";
import TrainingChart from "./components/TrainingChart";
import LossChart from "./components/LossChart";

function App() {
    const [metrics, setMetrics] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleStart = async () => {
        setLoading(true);
        await axios.post("http://localhost:5000/start-training");
        const res = await axios.get("http://localhost:5000/results");
        setMetrics(res.data);
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-[#f3f7fd] p-8 font-sans">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-4xl font-bold text-blue-600">
                    Federated Learning Dashboard
                </h1>
                <div>
                    <button
                        onClick={handleStart}
                        className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-2 rounded-md shadow"
                        disabled={loading}
                    >
                        ⚡ {loading ? "Running..." : "Start Training"}
                    </button>
                </div>
            </div>

            <p className="text-gray-500 mb-6">Monitor and manage your distributed machine learning models</p>

            <StatusCards metrics={metrics} />

            <div className="flex gap-4 mt-8">
                <div className="w-1/2 bg-white p-6 rounded-xl shadow">
                    <h2 className="text-xl font-semibold mb-2">📈 Training Progress</h2>
                    {metrics && <TrainingChart data={metrics} />}
                </div>
                <div className="w-1/2 bg-white p-6 rounded-xl shadow">
                    <h2 className="text-xl font-semibold mb-2">📉 Loss Metrics</h2>
                    {metrics && <LossChart data={metrics} />}
                </div>
            </div>
        </div>
    );
}

export default App;
