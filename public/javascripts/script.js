document.addEventListener('DOMContentLoaded', () => {
  // --- Dark Mode Logic ---
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (themeToggleBtn) {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      document.body.classList.add('dark-mode');
      themeToggleBtn.textContent = 'Toggle Light Mode';
    }

    themeToggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const isDark = document.body.classList.contains('dark-mode');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      themeToggleBtn.textContent = isDark ? 'Toggle Light Mode' : 'Toggle Dark Mode';
    });
  }

  // --- Language Toggle Logic ---
  const langToggleBtn = document.getElementById('lang-toggle');
  
  const translations = {
    en: {
      "nav-home": "Home",
      "nav-about": "About",
      "nav-gallery": "Gallery",
      "nav-contact": "Contact",
      "hero-title": "Hi, I'm Ayush Jaiswal",
      "hero-desc": "Full-Stack Developer & Creative Designer crafting high-quality web experiences.",
      "nav-port":"MyPortfolio",
      "nav-toggle":"Toggle Dark Mode",
      "welcome":"Welcome to my space",
      "view":"View My Work",
      "touch":"Get In Touch",
      "what":"What Do I Do"


    },
    hi: {
      "nav-home": "होम",
      "nav-about": "हमारे बारे में",
      "nav-gallery": "गैलरी",
      "nav-contact": "संपर्क करें",
      "hero-title": "नमस्ते, मैं आयुष जायसवाल हूँ",
      "hero-desc": "फुल-स्टैक डेवलपर जो बेहतरीन और आधुनिक वेब अनुभव तैयार करता है।",
      "nav-port":"मेरा पोर्टफ़ोलियो",
      "nav-toggle":"डार्क मोड चालू/बंद करें",
      "welcome":"मेरी जगह पर आपका स्वागत है",
      "view":"मेरा काम देखें",
      "touch":"संपर्क में रहो",
      "what":"मैं क्या करता हूँ",

    }
  };

  function updateLanguage(lang) {
    const elements = document.querySelectorAll('[data-key]');
    elements.forEach(element => {
      const key = element.getAttribute('data-key');
      if (translations[lang] && translations[lang][key]) {
        element.textContent = translations[lang][key];
      }
    });

    if (langToggleBtn) {
      langToggleBtn.textContent = lang === 'en' ? 'हिं' : 'EN';
    }
  }

  if (langToggleBtn) {
    let currentLang = localStorage.getItem('language') || 'en';
    updateLanguage(currentLang);

    langToggleBtn.addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'hi' : 'en';
      localStorage.setItem('language', currentLang);
      updateLanguage(currentLang);
    });
  }

  //3. Simple Form Submission Handler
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