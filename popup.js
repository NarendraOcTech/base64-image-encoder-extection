document.getElementById('imageInput').addEventListener('change', function (event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = function () {
        document.getElementById('output').value = reader.result;
    };
    reader.readAsDataURL(file); // Converts image to Base64
});

document.getElementById('copyBtn').addEventListener('click', function () {
    const output = document.getElementById('output');
    output.select();
    document.execCommand('copy');
    alert('Base64 copied to clipboard!');
});
