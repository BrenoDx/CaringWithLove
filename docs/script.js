const WHATSAPP = "447533843696"
const MSG = {en: "Hello! I would like to know more about your elderly care.",
            pt: "Olá! Gostaria de saber mais sobre o cuidado para idosos."
};
const texts = [...document.querySelectorAll("[data-pt]")];
texts.forEach(el => el.dataset.en = el.textContent);
const button = document.getElementById("lang");
let lang = "en";

 function apply() {
    texts.forEach(el => el.textContent = el.dataset[lang]);
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    button.textContent = lang === "pt" ? "English" : "Português";
    document.querySelectorAll(".wa").forEach(a => {
      a.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(MSG[lang]);
      a.target = "_blank";
      a.rel = "noopener";
    });
  }
  button.addEventListener("click", () => { lang = lang === "en" ? "pt" : "en"; apply(); });
  apply();
