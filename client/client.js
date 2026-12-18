let currentQrUrl = null; // <-- submit च्या बाहेर (फाइलच्या सुरुवातीला) ठेवा

document.getElementById('qr-form').addEventListener('submit', function (e) {
    e.preventDefault();

    const id = document.getElementById('qr-id').value;
    const price = document.getElementById('qr-price').value;
    const data = { id, price };

    fetch('http://localhost:3000/generate-qr', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ data })
    })
        .then(async response => {
            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`Server error (${response.status}): ${errorText}`);
            }
            return response.blob();
        })
        .then(blob => {
            const qrImage = document.createElement('img');
            const qrImageUrl = URL.createObjectURL(blob);
            qrImage.src = qrImageUrl;

            const qrResultDiv = document.getElementById('qr-result');
            qrResultDiv.innerHTML = '';
            qrResultDiv.appendChild(qrImage);

            // After joining new image to the blob cleaning memory leak
            if (currentQrUrl) {
                URL.revokeObjectURL(currentQrUrl);
            }
            currentQrUrl = qrImageUrl;
        })
        .catch(error => console.error('Error generating QR code:', error));
});