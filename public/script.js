// Global state
let petData = null;
let updateInterval = null;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    checkPetStatus();
});

// Create a new pet
async function createPet() {
    const petName = document.getElementById('petName').value.trim();
    
    if (!petName) {
        showMessage('Please enter a pet name!', 'error');
        return;
    }

    try {
        const response = await fetch('/api/pet/create', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: petName })
        });

        const data = await response.json();
        petData = data;
        
        // Show game section
        document.getElementById('createSection').style.display = 'none';
        document.getElementById('gameSection').style.display = 'block';
        
        // Start auto-update
        startStatusUpdate();
        updateUI();
    } catch (error) {
        console.error('Error creating pet:', error);
        showMessage('Error creating pet!', 'error');
    }
}

// Feed the pet
async function feedPet() {
    try {
        const response = await fetch('/api/pet/feed', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        });

        const data = await response.json();
        
        if (data.success) {
            petData = data.status;
            updateUI();
            showMessage(data.message, 'success');
            playAnimation('happy');
        } else {
            showMessage(data.message, 'error');
        }
    } catch (error) {
        console.error('Error feeding pet:', error);
        showMessage('Error feeding pet!', 'error');
    }
}

// Play with the pet
async function playWithPet() {
    try {
        const response = await fetch('/api/pet/play', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        });

        const data = await response.json();
        
        if (data.success) {
            petData = data.status;
            updateUI();
            showMessage(data.message, 'success');
            playAnimation('happy');
        } else {
            showMessage(data.message, 'error');
        }
    } catch (error) {
        console.error('Error playing with pet:', error);
        showMessage('Error playing!', 'error');
    }
}

// Put the pet to sleep
async function putToSleep() {
    try {
        const response = await fetch('/api/pet/sleep', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        });

        const data = await response.json();
        
        if (data.success) {
            petData = data.status;
            updateUI();
            showMessage(data.message, 'success');
            playAnimation('sleep');
        } else {
            showMessage(data.message, 'error');
        }
    } catch (error) {
        console.error('Error putting pet to sleep:', error);
        showMessage('Error sleeping!', 'error');
    }
}

// Check and load pet status
async function checkPetStatus() {
    try {
        const response = await fetch('/api/pet/status');
        const data = await response.json();
        petData = data;
        
        if (petData && petData.name) {
            document.getElementById('createSection').style.display = 'none';
            document.getElementById('gameSection').style.display = 'block';
            startStatusUpdate();
            updateUI();
        }
    } catch (error) {
        console.log('No existing pet, showing creation screen');
    }
}

// Update UI with current pet data
function updateUI() {
    if (!petData) return;

    // Update stats
    document.getElementById('hungerBar').style.width = petData.hunger + '%';
    document.getElementById('hungerValue').textContent = Math.min(100, petData.hunger) + '/100';
    
    document.getElementById('energyBar').style.width = petData.energy + '%';
    document.getElementById('energyValue').textContent = Math.min(100, petData.energy) + '/100';
    
    document.getElementById('moodBar').style.width = petData.mood + '%';
    document.getElementById('moodValue').textContent = Math.min(100, petData.mood) + '/100';

    // Update health status
    document.getElementById('healthStatus').textContent = petData.health_status;
    updatePetExpression();

    // Update counters
    document.getElementById('fedCount').textContent = petData.fed_count;
    document.getElementById('playedCount').textContent = petData.played_count;
    document.getElementById('sleptCount').textContent = petData.slept_count;

    // Update pet name
    document.getElementById('petName').textContent = petData.name;
}

// Update pet's expression based on mood and hunger
function updatePetExpression() {
    const mouth = document.getElementById('petMouth');
    mouth.className = 'pet-mouth';
    
    if (petData.mood > 70) {
        mouth.classList.add('happy');
    } else if (petData.mood < 30) {
        mouth.classList.add('sad');
    }
}

// Play animation on pet
function playAnimation(type) {
    const pet = document.getElementById('petCharacter');
    pet.style.animation = 'none';
    
    setTimeout(() => {
        if (type === 'happy') {
            pet.style.animation = 'float 3s ease-in-out infinite';
        } else if (type === 'sleep') {
            pet.style.animation = 'float 3s ease-in-out infinite';
        }
    }, 10);
}

// Show message in the message box
function showMessage(message, type = 'info') {
    const messageBox = document.getElementById('messageBox');
    messageBox.textContent = message;
    messageBox.className = 'message-box ' + type;
    
    setTimeout(() => {
        messageBox.className = 'message-box hidden';
    }, 3000);
}

// Start automatic status update
function startStatusUpdate() {
    if (updateInterval) clearInterval(updateInterval);
    
    updateInterval = setInterval(async () => {
        try {
            const response = await fetch('/api/pet/status');
            const data = await response.json();
            petData = data;
            updateUI();
        } catch (error) {
            console.error('Error updating pet status:', error);
        }
    }, 2000); // Update every 2 seconds
}

// Reset the game
async function resetGame() {
    if (!confirm('Are you sure you want to reset the game? Your pet will be gone forever!')) {
        return;
    }

    try {
        await fetch('/api/pet/reset', { method: 'POST' });
        
        if (updateInterval) clearInterval(updateInterval);
        
        petData = null;
        document.getElementById('gameSection').style.display = 'none';
        document.getElementById('createSection').style.display = 'block';
        document.getElementById('petName').value = 'Tamagotchi';
    } catch (error) {
        console.error('Error resetting game:', error);
        showMessage('Error resetting game!', 'error');
    }
}
