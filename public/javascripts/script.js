// Wait for the DOM content to fully load
document.addEventListener('DOMContentLoaded', () => {
  const themeToggleBtn = document.getElementById('theme-toggle');

  // 1. Check saved user preference in localStorage or system settings
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  // Apply dark mode if previously saved or system prefers it
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.body.classList.add('dark-mode');
    themeToggleBtn.textContent = 'Toggle Light Mode';
  } else {
    themeToggleBtn.textContent = 'Toggle Dark Mode';
  }

  // 2. Theme Toggle Click Handler
  themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    const isDarkMode = document.body.classList.contains('dark-mode');
    
    // Update button text and store preference
    if (isDarkMode) {
      themeToggleBtn.textContent = 'Toggle Light Mode';
      localStorage.setItem('theme', 'dark');
    } else {
      themeToggleBtn.textContent = 'Toggle Dark Mode';
      localStorage.setItem('theme', 'light');
    }
  });

  // 3. Simple Form Submission Handler
    const contactForm = document.querySelector('#contact-section form');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        try {
            // Port 3000 par request bheji ja rahi hai
            const response = await fetch('http://localhost:3000/api/contact', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify({ name, email, message })
            });

            const data = await response.json();

            if (response.ok) {
            alert('Success! Aapka data data.json file me save ho gaya hai.');
            contactForm.reset();
            } else {
            alert('Error: ' + data.message);
            }

        } catch (error) {
            console.error('Fetch error:', error);
            alert('Server running nahi hai ya connect nahi ho pa raha!');
        }
        });
    }
});