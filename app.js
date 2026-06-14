// js/app.js

// 1. Form Submission Logic
const kapslForm = document.getElementById('kapslForm');

if(kapslForm) {
    kapslForm.addEventListener('submit', function(e) {
        e.preventDefault(); 
        
        const submitBtn = kapslForm.querySelector('button[type="submit"]');
        submitBtn.innerText = "Sealing...";
        
        // Create the Kapsl object
        const newKapsl = {
            id: Date.now().toString(),
            recipient: document.getElementById('recipient').value,
            unlockDate: document.getElementById('date').value,
            message: document.getElementById('message').value,
            mediaLink: document.getElementById('media').value,
            sealedAt: new Date().toISOString(),
            status: "locked"
        };

        // Get existing memories from local storage, or start a new array
        let memories = JSON.parse(localStorage.getItem('kapsl_memories')) || [];
        
        // Add the new memory
        memories.push(newKapsl);
        
        // Save back to local storage
        localStorage.setItem('kapsl_memories', JSON.stringify(memories));

        // Simulate a slight delay so it feels like it's saving securely
        setTimeout(() => {
            alert("Your Kapsl has been securely sealed!");
            window.location.href = "vault.html"; 
        }, 800);
    });
}