function scrollToSection(event, id) {
    event.preventDefault();
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Log pembuka di console browser
console.log("%c ARINA_OS INITIALIZED ", "background: #FF00FF; color: #fff; font-weight: bold;");