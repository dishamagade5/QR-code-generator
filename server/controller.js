const QRCode = require('qrcode');

/**
 * Ensures the QR generation doesn't hang by using the 
 * library's Promise-based API or a timeout.
 */
exports.generateQRCode = async (text) => {
    // Setting a safety timeout of 5 seconds
    const timeout = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('QR Generation timed out')), 5000)
    );

    try {
        // Use the buffer version of the library
        const qrPromise = QRCode.toBuffer(text);
        return await Promise.race([qrPromise, timeout]);
    } catch (err) {
        throw err;
    }
};

exports.formatData = (data) => {
    return JSON.stringify(data);
};