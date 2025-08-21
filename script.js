async function submitForm() {
    const form = document.getElementById('asset-form');
    const statusMessage = document.getElementById('status-message');
    statusMessage.textContent = 'Submitting...';

    const formData = new FormData();
    
    // Append form data
    formData.append('tournament', document.getElementById('tournament').value);
    formData.append('partner', document.getElementById('partner').value);
    
    // Append file data
    formData.append('final-asset-1', document.getElementById('final-asset-1').files[0]);
    formData.append('final-asset-2', document.getElementById('final-asset-2').files[0]);
    formData.append('working-file-1', document.getElementById('working-file-1').files[0]);
    formData.append('working-file-2', document.getElementById('working-file-2').files[0]);

    try {
        const response = await fetch('http://localhost:5000/submit-assets', {
            method: 'POST',
            body: formData,
        });

        if (response.ok) {
            statusMessage.textContent = 'Assets uploaded successfully!';
            statusMessage.style.color = 'green';
            form.reset();
        } else {
            statusMessage.textContent = 'Submission failed. Please try again.';
            statusMessage.style.color = 'red';
        }
    } catch (error) {
        console.error('Error:', error);
        statusMessage.textContent = 'An error occurred. Please check your network.';
        statusMessage.style.color = 'red';
    }
}

document.getElementById('asset-form').addEventListener('submit', function(e) {
    e.preventDefault();
    submitForm();
});