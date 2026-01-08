// Get references to the button and the message elements
const surpriseButton = document.getElementById('surpriseButton');
const message = document.getElementById('message');

// Add an event listener to the button
surpriseButton.addEventListener('click', function() {
    // Toggle the 'visible' class on the message element
    message.classList.add('visible');
    // Hide the button after it's clicked
    surpriseButton.style.display = 'none';
    // Optional: Add an alert
    alert('Surprise! 🎉🎂');
});
