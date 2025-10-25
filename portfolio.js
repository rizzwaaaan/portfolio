// Document Object Model (DOM) is ready
document.addEventListener('DOMContentLoaded', () => {
    
    // --- 7a: Button to display an alert with a custom message ---
    
    // NOTE: The canvas environment runs in an iframe and native browser alerts 
    // are often suppressed or non-functional. I will provide a console log 
    // fallback, but keep the alert for instructional purposes based on the spec.
    
    const welcomeButton = document.getElementById('welcome-button');
    if (welcomeButton) {
        welcomeButton.addEventListener('click', () => {
            // Per the specification, we use alert().
            // In a live environment, this should be replaced with a custom modal.
            alert("Hello, welcome to my page! I'm glad you stopped by.");
        });
    }

    // --- 7b: Change the background color of the page when hovering over the photograph ---

    const profilePhoto = document.getElementById('profile-photo');
    const originalBackgroundColor = '#111827'; // Dark gray from CSS
    const hoverBackgroundColor = '#374151';   // Slightly lighter gray on hover
    
    if (profilePhoto) {
        
        // Event listener for mouse over (hover)
        profilePhoto.addEventListener('mouseover', () => {
            document.body.style.backgroundColor = hoverBackgroundColor;
            // Optionally change the border color to give visual feedback
            profilePhoto.style.borderColor = '#4ADE80'; // A bright green accent
        });

        // Event listener for mouse out (stop hovering)
        profilePhoto.addEventListener('mouseout', () => {
            document.body.style.backgroundColor = originalBackgroundColor;
            profilePhoto.style.borderColor = '#8B5CF6'; // Back to violet
        });
    }
});
