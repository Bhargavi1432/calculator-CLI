// Get reference to input field
const input = document.getElementById("command");

// Get reference to output container
const output = document.getElementById("output");

// Listen for key presses in the input field
input.addEventListener("keydown", function (e) {

  // Check if the pressed key is Enter
  if (e.key === "Enter") {

    // Get the command and remove extra spaces
    const command = input.value.trim();

    // If command is empty, do nothing
    if (command === "") return;

    // Print the entered command to the terminal
    printLine("> " + command);

    try {
      // Evaluate the mathematical expression
      // Example: 2 + 3 => 5
      const result = eval(command);

      // Print the result
      printLine(result);
    } catch (err) {
      // Print error if evaluation fails
      printLine("Error");
    }

    // Clear input field after execution
    input.value = "";

    // Auto-scroll terminal to bottom
    output.scrollTop = output.scrollHeight;
  }
});

// Function to print a line in the output area
function printLine(text) {
  // Create a new div element
  const line = document.createElement("div");

  // Set its text content
  line.textContent = text;

  // Append it to the output container
  output.appendChild(line);
}
