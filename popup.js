const imageInput = document.getElementById('imageInput');
const output = document.getElementById('output');
const previewImage = document.getElementById('previewImage');

let originalImage = null;

imageInput.onchange = e => {

    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = ev => {

        originalImage = new Image();

        originalImage.onload = compress;

        originalImage.src = ev.target.result;
    };

    reader.readAsDataURL(file);
};

function compress() {

    if (!originalImage) return;

    const width = +document.getElementById('resizeWidth').value || 300;
    const height = +document.getElementById('resizeHeight').value || 300;
    const quality = +document.getElementById('quality').value || 0.4;

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    canvas.width = width;
    canvas.height = height;

    ctx.drawImage(originalImage, 0, 0, width, height);

    const base64 = canvas.toDataURL('image/jpeg', quality);

    previewImage.src = base64;

    output.value = base64;
}

document.getElementById('resizeWidth').oninput = compress;
document.getElementById('resizeHeight').oninput = compress;
document.getElementById('quality').oninput = compress;

document.getElementById('copyBtn').onclick = () =>
    navigator.clipboard.writeText(output.value);