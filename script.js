//your code here
const images = [
    "https://picsum.photos/id/237/200/300",
    "https://picsum.photos/seed/picsum/200/300",
    "https://picsum.photos/200/300?grayscale",
    "https://picsum.photos/200/300/",
    "https://picsum.photos/200/300.jpg"
];

const imageContainer = document.getElementById('imageContainer');
const resetBtn = document.getElementById('reset');
const verifyBtn = document.getElementById('verify');
const para = document.getElementById('para');

let selectedImages = [];

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function loadImages() {
    imageContainer.innerHTML = '';
    para.textContent = '';
    selectedImages = [];

    const imagesCopy = [...images];
    const duplicateIndex = Math.floor(Math.random() * imagesCopy.length);
    const duplicateImage = imagesCopy[duplicateIndex];

    imagesCopy.push(duplicateImage); // total 6 images
    shuffle(imagesCopy);

    imagesCopy.forEach((src, idx) => {
        const img = document.createElement('img');
        img.src = src;
        img.dataset.index = idx;
        img.addEventListener('click', () => selectImage(img));
        imageContainer.appendChild(img);
    });

    resetBtn.style.display = 'none';
    verifyBtn.style.display = 'none';
}

function selectImage(img) {
    if (selectedImages.length >= 2) return; // Only two selections allowed
    if (selectedImages.includes(img)) return; // Ignore double click

    img.classList.add('selected');
    selectedImages.push(img);

    if (selectedImages.length === 1) {
        resetBtn.style.display = 'inline-block';
    }

    if (selectedImages.length === 2) {
        verifyBtn.style.display = 'inline-block';
    }
}

resetBtn.addEventListener('click', () => {
    selectedImages.forEach(img => img.classList.remove('selected'));
    selectedImages = [];
    verifyBtn.style.display = 'none';
    resetBtn.style.display = 'none';
    para.textContent = '';
});

verifyBtn.addEventListener('click', () => {
    if (selectedImages.length !== 2) return;

    const [img1, img2] = selectedImages;

    if (img1.src === img2.src) {
        para.textContent = "You are a human. Congratulations!";
    } else {
        para.textContent = "We can't verify you as a human. You selected the non-identical tiles.";
    }

    verifyBtn.style.display = 'none';
});

loadImages();
