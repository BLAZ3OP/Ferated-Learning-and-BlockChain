import json
import matplotlib.pyplot as plt

# Load metrics from the results file
with open(r"C:\Users\adity\Downloads\flower-main\flower-simulation-step-by-step-pytorch\my-awesome-app\results.json", "r") as f:
    results = json.load(f)

rounds = sorted(int(r) for r in results.keys())

# Collect values
central_loss = [results[str(r)]["loss"] for r in rounds]
central_acc = [results[str(r)].get("cen_accuracy") for r in rounds]

#dist_loss = [results[str(r)].get("train_loss") for r in rounds]
#dist_acc = [results[str(r)].get("accuracy") for r in rounds]

# Plot Loss
plt.figure(figsize=(12, 5))
plt.subplot(1, 2, 1)
plt.plot(rounds, central_loss, label="Central Loss", marker="o")
#plt.plot(rounds, dist_loss, label="Distributed Train Loss", marker="x")
plt.title("Loss Over Rounds")
plt.xlabel("Round")
plt.ylabel("Loss")
plt.legend()
plt.grid(True)

# Plot Accuracy
plt.subplot(1, 2, 2)
plt.plot(rounds, central_acc, label="Central Accuracy", marker="o")
#plt.plot(rounds, dist_acc, label="Distributed Accuracy", marker="x")
plt.title("Accuracy Over Rounds")
plt.xlabel("Round")
plt.ylabel("Accuracy")
plt.legend()
plt.grid(True)

plt.tight_layout()
plt.show()
