
function setLanguage(lang) {
    localStorage.setItem("tonhal-language", lang);

    document.documentElement.lang = lang;

    document.querySelectorAll("[data-hu]").forEach(element => {
        const translation = element.getAttribute("data-" + lang);

        if (translation !== null) {
            element.textContent = translation;
        }
    });

    document.querySelectorAll(".language-switch button").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.lang === lang
        );
    });

    document.querySelectorAll("[data-alt-hu]").forEach(element => {
        element.alt = element.getAttribute("data-alt-" + lang);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".language-switch button").forEach(button => {
        button.addEventListener("click", () => {
            setLanguage(button.dataset.lang);
        });
    });

    const savedLanguage =
        localStorage.getItem("tonhal-language") || "hu";

    setLanguage(savedLanguage);
});
