import { Line } from "react-chartjs-2";

const LossChart = ({ data }) => {
    return (
        <Line
            data={{
                labels: data.rounds,
                datasets: [
                    {
                        label: "Training Loss",
                        data: data.dist_loss,
                        borderColor: "#6366f1",
                        backgroundColor: "rgba(99, 102, 241, 0.2)",
                    },
                    {
                        label: "Validation Loss",
                        data: data.central_loss,
                        borderColor: "#a855f7",
                        backgroundColor: "rgba(168, 85, 247, 0.2)",
                    },
                ],
            }}
            options={{
                responsive: true,
                scales: {
                    y: { min: 0 },
                },
            }}
        />
    );
};

export default LossChart;
