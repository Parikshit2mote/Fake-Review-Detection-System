// Fake Review Detection
function checkReview() {
    const review = document.getElementById('reviewInput').value;
    const resultElement = document.getElementById('reviewResult');
    
    if (review.trim() === "") {
        resultElement.textContent = "Please enter a review.";
    } else {
        // Call to backend (simulated for now)
        const isFake = Math.random() < 0.5; // Simulated result
        resultElement.textContent = isFake ? "Fake Review" : "Real Review";

        // Update chart with new accuracy data
        updateAccuracyChart(isFake);
    }
}

// Chart.js Configuration for Accuracy
let accuracyChart;

function createAccuracyChart() {
    const ctx = document.getElementById('accuracyChart').getContext('2d');
    accuracyChart = new Chart(ctx, {
        type: 'pie', // Change to pie to remove the hole
        data: {
            labels: ['Fake Reviews', 'Real Reviews'],
            datasets: [{
                label: 'Review Accuracy',
                data: [0, 0], // Initial values, updated dynamically
                backgroundColor: ['#FF0000', '#00FF00'], // Red for Fake, Green for Real
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                }
            }
        }
    });
}

// Update Chart Data
function updateAccuracyChart(isFake) {
    const chartData = accuracyChart.data.datasets[0].data;
    
    if (isFake) {
        chartData[0]++; // Fake Review Count
    } else {
        chartData[1]++; // Real Review Count
    }
    
    accuracyChart.update();
}

// Initialize the chart on page load
window.onload = function() {
    createAccuracyChart();
};
