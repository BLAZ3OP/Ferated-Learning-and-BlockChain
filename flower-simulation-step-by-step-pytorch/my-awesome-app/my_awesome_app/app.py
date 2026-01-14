from flask import Flask, jsonify
import subprocess
import threading
import json
import os

app = Flask(__name__)
training_thread = None
training_running = False

def run_flower():
    global training_running
    try:
        subprocess.run(["cmd", "/c", "flwr run ."], check=True, cwd="C:/Users/adity/Downloads/flower-main/flower-simulation-step-by-step-pytorch/my-awesome-app")
    finally:
        training_running = False

@app.route("/start-training", methods=["POST"])
def start_training():
    global training_thread, training_running

    if training_running:
        return jsonify({"status": "Training already running"}), 200

    training_running = True
    training_thread = threading.Thread(target=run_flower)
    training_thread.start()

    return jsonify({"status": "Training started"}), 200


@app.route("/results", methods=["GET"])
def get_results():
    try:
        with open("my-awesome-app/results.json", "r") as f:
            results = json.load(f)

        rounds = sorted(map(int, results.keys()))
        central_loss = [results[str(r)]["loss"] for r in rounds]
        central_acc = [results[str(r)].get("cen_accuracy", 0.0) for r in rounds]
        dist_loss = [results[str(r)].get("train_loss", 0.0) for r in rounds]
        dist_acc = [results[str(r)].get("accuracy", 0.0) for r in rounds]

        return jsonify({
            "rounds": rounds,
            "central_loss": central_loss,
            "central_acc": central_acc,
            "dist_loss": dist_loss,
            "dist_acc": dist_acc,
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/status", methods=["GET"])
def get_status():
    return jsonify({
        "training": training_running
    })

if __name__ == "__main__":
    app.run(debug=True)
