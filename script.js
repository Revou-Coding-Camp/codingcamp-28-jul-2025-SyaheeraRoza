  const hamburger = document.getElementById('hamburger');
  const navLinks = document.querySelector('.nav-links');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });

  document.getElementById("messageForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const birthdate = document.getElementById("birthdate").value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const message = document.getElementById("message").value;
    const currentTime = new Date();

    const output = `
      <p><strong>Current time:</strong> ${currentTime}</p>
      <p><strong>Nama:</strong> ${name}</p>
      <p><strong>Tanggal Lahir:</strong> ${birthdate}</p>
      <p><strong>Jenis Kelamin:</strong> ${gender}</p>
      <p><strong>Pesan:</strong> ${message}</p>
    `;

    document.getElementById("output").innerHTML = output;
  });

  // Prompt user for their name
let userName = prompt("What is your name?");

// If name is entered (not canceled or empty), update the text
if (userName && userName.trim() !== "") {
  document.getElementById("welcome-text").textContent = `Hi ${userName}, Welcome To Website`;
}

