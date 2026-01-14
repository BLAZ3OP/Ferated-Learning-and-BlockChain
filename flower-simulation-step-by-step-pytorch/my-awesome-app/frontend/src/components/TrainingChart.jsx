import { Line } from "react-chartjs-2";

const TrainingChart = ({ data }) => {
    return (
        <Line
            data={{
                labels: data.rounds,
                datasets: [
                    {
                        label: "Distributed Accuracy",
                        data: data.dist_acc,
                        fill: true,
                        borderColor: "#3b82f6",
                        backgroundColor: "rgba(59, 130, 246, 0.2)",
                    },
                ],
            }}
            options={{
                responsive: true,
                scales: {
                    y: { min: 0, max: 1 },
                },
            }}
        />
    );
};

export default TrainingChart;
