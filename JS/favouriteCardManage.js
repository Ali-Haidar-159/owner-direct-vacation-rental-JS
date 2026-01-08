// favourite card manage 

function getFavorites() {
    const favorites = localStorage.getItem('favoriteCards');
    return favorites ? JSON.parse(favorites) : [];
}


function saveFavorites(favorites) {
    localStorage.setItem('favoriteCards', JSON.stringify(favorites));
}

function toggleFavorite(cardId, event) {
    event.stopPropagation(); 
    
    const favorites = getFavorites();
    const heartIcon = document.getElementById('heart-' + cardId);
    const favoriteBtn = heartIcon.parentElement;
    
    const index = favorites.indexOf(cardId);
    
    if (index > -1) {
        favorites.splice(index, 1);
        heartIcon.classList.remove('fas');
        heartIcon.classList.add('far');
        favoriteBtn.classList.remove('active');
    } else {
        favorites.push(cardId);
        heartIcon.classList.remove('far');
        heartIcon.classList.add('fas');
        favoriteBtn.classList.add('active');
    }
    
    saveFavorites(favorites);
}

function initializeFavorites() {
    const favorites = getFavorites();
    
    favorites.forEach(cardId => {
        const heartIcon = document.getElementById('heart-' + cardId);
        const favoriteBtn = heartIcon.parentElement;
        
        if (heartIcon) {
            heartIcon.classList.remove('far');
            heartIcon.classList.add('fas');
            favoriteBtn.classList.add('active');
        }
    });
}
document.addEventListener('DOMContentLoaded', function() {
    const allHearts = document.querySelectorAll('.fa-heart');
    allHearts.forEach(heart => {
        heart.classList.add('far');
    });
    
    initializeFavorites();
});