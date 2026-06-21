document.addEventListener('DOMContentLoaded', () => {
    const langToggleBtn = document.getElementById('lang-toggle');
    const htmlElement = document.documentElement;

    // Check if there is a saved language preference in localStorage
    const savedLang = localStorage.getItem('site-lang');
    if (savedLang) {
        setLanguage(savedLang);
    } else {
        // Default to Thai
        setLanguage('th');
    }

    // Toggle event listener
    langToggleBtn.addEventListener('click', () => {
        const currentLang = htmlElement.getAttribute('data-lang');
        const newLang = currentLang === 'th' ? 'en' : 'th';
        setLanguage(newLang);
    });

    // Function to set language and update button text
    function setLanguage(lang) {
        htmlElement.setAttribute('data-lang', lang);
        localStorage.setItem('site-lang', lang);
        
        // Update button text to show the language that WILL be switched to when clicked
        // If current is TH, button shows EN. If current is EN, button shows TH.
        if (lang === 'th') {
            langToggleBtn.textContent = 'EN';
        } else {
            langToggleBtn.textContent = 'TH';
        }

        // Update the document title based on the active language
        const activeTitle = document.querySelector(`title.lang-${lang}`);
        if (activeTitle) {
            document.title = activeTitle.textContent;
        }
    }
});
