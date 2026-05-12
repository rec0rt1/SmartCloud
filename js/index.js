logoutBtn = document.getElementById('logout-button');
logoutModal = document.getElementById('logout-modal');
continueBtn = document.getElementById('continue-button');

logoutBtn.addEventListener('click', (event) => {
    logoutModal.style.display = 'block';
    console.log(123);
});

continueBtn.addEventListener('click', (event) => {
    logoutModal.style.display = 'none';
    console.log(123);
});