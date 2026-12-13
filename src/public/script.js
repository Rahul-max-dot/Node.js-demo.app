
const healthButton = document.getElementById("healthButton");
const healthResult = document.getElementById("healthResult");

healthButton.addEventListener("click", async () => {
    healthResult.textContent = "Checking server...";

    try {
        const response = await fetch("/api/health");

        if (!response.ok) {
            throw new Error("Server returned an error");
        }

        const data = await response.json();

        healthResult.textContent =
            "✓ " + data.message + " | " + data.technology;

    } catch (error) {
        healthResult.textContent =
            "✗ Unable to connect to the backend.";
    }
});
