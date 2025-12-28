
const generateQRcode = () => {
    const qrTextInput = document.getElementById("qrTextInput").value;
    const qrImage = document.getElementById("qrImage");


    if (qrTextInput.trim() !== "") {
        qrImage.src = ` https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrTextInput)}`;
        qrImage.style.display = "block"
    }
    else {
        alert("Please Enter a Text or URL to generate a QR Code");
    }
}