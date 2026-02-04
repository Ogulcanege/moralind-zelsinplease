const noMessages = [
    "Emin misinnn?",
    "ciddiii mii??",
    "Bir daha düşünn yaaa!",
    "Son kararın mı?",
    "Üzülürüm ama...",
    "Bak ağlarım!",
    "Yol yakınken dön benceee!",
    "tıklaayacaaann o tusaaaa!"
];
let noClickCount = 0;

function selectOption(option) {
    if (option === 'yes') {
        document.getElementById('question').style.display = 'none'; 
        displayCatHeart(); 
    } else if (option === 'no') {
        noClickCount++;
        const noButton = document.getElementById('no-button');
        const yesButton = document.getElementById('yes-button');

        // "No" butonu yazısını değiştir
        noButton.innerText = noMessages[noClickCount % noMessages.length];

        // "Yes" butonunu agresif bir şekilde büyüt
        const currentFontSize = window.getComputedStyle(yesButton).getPropertyValue('font-size');
        const newSize = parseFloat(currentFontSize) * 1.6; 
        yesButton.style.fontSize = newSize + 'px';
        yesButton.style.padding = (parseFloat(window.getComputedStyle(yesButton).padding) * 1.2) + 'px';

        // 5 tıklamadan sonra "No" butonu küçülmeye başlasın, 8. tıklamada tamamen kaybolsun
        if (noClickCount > 5) {
            noButton.style.transform = `scale(${1 - (noClickCount - 5) * 0.2})`;
            noButton.style.opacity = 1 - (noClickCount - 5) * 0.2;
        }
        
        if (noClickCount >= 8) {
            noButton.style.display = 'none';
        }
    }
}

function displayCat() {
    const imageContainer = document.getElementById('image-container');
    const catImage = new Image();
    catImage.src = 'cat.gif'; 
    catImage.alt = 'Cat';
    catImage.onload = () => imageContainer.appendChild(catImage);
}

function displayCatHeart() {
    const imageContainer = document.getElementById('image-container');
    imageContainer.innerHTML = '';
    const catHeartImage = new Image();
    catHeartImage.src = 'cat-heart.gif';
    catHeartImage.alt = 'Cat Heart';
    catHeartImage.onload = () => {
        imageContainer.appendChild(catHeartImage);
        document.getElementById('options').style.display = 'none';
        document.getElementById('next-page-button').style.display = 'inline-block';
    };
}

function showContent() {
    document.getElementById('main-page').style.display = 'none';
    document.getElementById('content-section').style.display = 'block';
}

displayCat();