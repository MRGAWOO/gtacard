
const wishlistBtn = document.getElementById('wishlist');


wishlistBtn.addEventListener('click', () => {
    if (wishlistBtn.innerText === 'Add to Wishlist') {
        wishlistBtn.innerText = 'Added ❤️';     
        wishlistBtn.style.backgroundColor = '#ff9900';
    } else {
        wishlistBtn.innerText = 'Add to Wishlist';  
        wishlistBtn.style.backgroundColor = '#6c6747'; 
    }
});
