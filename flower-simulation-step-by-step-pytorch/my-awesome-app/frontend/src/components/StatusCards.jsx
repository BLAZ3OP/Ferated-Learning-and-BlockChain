import React from "react";

const StatusCards = ({ metrics }) => {
    const rounds = metrics?.rounds?.length ?? 0;
    const accuracy = metrics?.central_acc?.at(-1) ?? "--";

    return (
        <div className="grid grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-xl shadow">
                <p className="text-gray-500">Training Status</p>
                <h2 className="text-lg font-semibold text-gray-700">Idle</h2>
                <p className="text-sm text-gray-400">Ready to start training</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow">
                <p className="text-gray-500">Active Clients</p>
                <h2 className="text-lg font-semibold text-blue-600">10</h2>
                <p className="text-sm text-gray-400">Connected participants</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow">
                <p className="text-gray-500">Global Accuracy</p>
                <h2 className="text-lg font-semibold text-purple-700">{(accuracy * 100).toFixed(2)}%</h2>
                <p className="text-sm text-gray-400">Current model performance</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow">
                <p className="text-gray-500">Training Rounds</p>
                <h2 className="text-lg font-semibold text-orange-500">{rounds}</h2>
                <p className="text-sm text-gray-400">Completed iterations</p>
            </div>
        </div>
    );
};

export default StatusCards;
