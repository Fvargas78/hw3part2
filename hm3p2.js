
// Number Statistics Calculator

function verify() {

    const values = [
        document.getElementById("num1").value,
        document.getElementById("num2").value,
        document.getElementById("num3").value
    ];

    const result = document.getElementById("result");

    result.style.opacity = "1";

    // Validate user input

    if (values.some(value => value.trim() === "")) {
        result.value = "Please enter all three numbers.";
        return;
    }

    const numbers = values.map(Number);

    if (numbers.some(number => !Number.isFinite(number))) {
        result.value = "Please enter valid numbers.";
        return;
    }

    // Perform calculations

    const sum = numbers.reduce((total, number) => total + number, 0);

    const average = sum / numbers.length;

    const product = numbers.reduce((total, number) => total * number, 1);

    const min = Math.min(...numbers);

    const max = Math.max(...numbers);

    // Display results

    result.value = `Sum: ${sum}
Average: ${average.toFixed(2)}
Product: ${product}
Minimum: ${min}
Maximum: ${max}`;
}

// Toggle result visibility

function fade() {

    const result = document.getElementById("result");

    result.style.opacity =
        result.style.opacity === "0.15" ? "1" : "0.15";
}
