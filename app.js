// Frontend demo only. This does not store accounts or approve users.
const form = document.getElementById('registerForm');
const notice = document.getElementById('notice');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  notice.textContent = 'Demo only: your request is not saved yet. Secure server setup is still required.';
  form.reset();
});
