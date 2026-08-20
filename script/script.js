const form = document.querySelector('.sign-up-form');
const email = document.querySelector('#email');
const errorMessage = document.querySelector('.error-message');
const successCard = document.querySelector('.success-card');
const signUpCard = document.querySelector('.sign-up-card');
const userEmail = document.querySelector('.user-email');
const dismissMessage = document.querySelector('.dismiss-message');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    console.log(email.value);
    console.log(email.validity.valid)

    if (email.validity.valid && email.value !== '') {
        successCard.classList.remove('hidden');
        signUpCard.classList.add('hidden');
        userEmail.textContent = email.value;
    } else {
        errorMessage.classList.remove('hidden');
        email.classList.add('invalid');
    }
});

dismissMessage.addEventListener('click', () => {
    successCard.classList.add('hidden');
    signUpCard.classList.remove('hidden');

    form.reset();
    email.classList.remove('invalid');
    errorMessage.classList.add('hidden');
    email.value = '';
    userEmail.textContent = '';

});