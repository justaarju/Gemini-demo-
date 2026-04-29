const btn = document.getElementById('submit');
const geminiResponseContainer = document.getElementById('geminiResponse');

btn.addEventListener('click', async () => {
    const inputText = document.getElementById("userInput");
    const userQuery = inputText.value.trim();
    
    if (!userQuery) {
        geminiResponseContainer.textContent = "Please enter a question";
        return;
    }
    
    geminiResponseContainer.textContent = "Loading...";
    
    try {
        const response = await fetch('/gemini', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ userQuery }),
        });

        if (!response.ok) {
            throw new Error('Network response was not ok: ' + response.status);
        }

        const data = await response.json();
        
        if (typeof data === 'object') {
            geminiResponseContainer.textContent = JSON.stringify(data, null, 2);
        } else {
            geminiResponseContainer.textContent = data;
        }
    } catch (error) {
        console.error('Error:', error);
        geminiResponseContainer.textContent = 'Error: ' + error.message;
    }
});