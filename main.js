let form = document.querySelector("form");
let labelError = document.querySelector(".label-group");
let successMessage = document.querySelector(".success-message");
let signContainer = document.querySelector(".sign-up");

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let email = form.querySelector("input[type='email']");
  let emailValue = email.value.trim();

  let currentError = labelError.querySelector("p");

  if (!emailValue || !emailRegex.test(emailValue)) {
    // CAS ERREUR
    email.classList.add("error");

    if (!currentError) {
      let p = document.createElement("p");
      p.textContent = "Valid email required";
      labelError.appendChild(p);
    }
  } else {
    // CAS SUCCÈS
    email.classList.remove("error");
    if (currentError) {
      currentError.remove();
    }
    isSuccess(emailValue);
  }
});

function valueChange() {
  if (currentError) {
    let email = form.querySelector("input[type='email']");
    let currentError = labelError.querySelector("p");
    email.classList.remove("error");
    currentError.remove();
  }
}
function isSuccess(params) {
  successMessage.style.display = "flex";
  signContainer.style.display = "none";
  let updatedemail = successMessage.querySelector(".updatedemail");
  updatedemail.textContent = params;
}

function dismissMessage() {
  successMessage.style.display = "none";
  signContainer.style.display = "flex";
}

const imgNode = document.querySelector(".img-fluid");
let loadingSkeleton = document.querySelector(".loadingimg");
function debounce(func, wait) {
  let timeout;
  return function () {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, arguments), wait);
  };
}

function updateImageWithSkeleton() {
  const width = window.innerWidth;
  let newSrc = "";

  // Détermination de la source
  if (width >= 1024)
    newSrc = "./assets/images/illustration-sign-up-desktop.svg";
  else if (width >= 501)
    newSrc = "./assets/images/illustration-sign-up-tablet.svg";
  else newSrc = "./assets/images/illustration-sign-up-mobile.svg";

  // Si l'image change, on lance l'effet
  if (imgNode.src !== newSrc) {
    imgNode.style.opacity = "0";
    loadingSkeleton.classList.add("loading-skeleton"); // On met le gris

    const tempImg = new Image();
    tempImg.src = newSrc;

    tempImg.onload = () => {
      imgNode.style.opacity = "1";
      imgNode.src = newSrc;
      loadingSkeleton.classList.remove("loading-skeleton"); // On retire le gris
    };
    tempImg.onerror = () => {
      imgNode.style.opacity = "0";
      loadingSkeleton.classList.remove("loading-skeleton");
    };
  }
}
updateImageWithSkeleton();
// Utilisation du debounce pour ne pas saturer le navigateur
window.addEventListener("resize", debounce(updateImageWithSkeleton, 250));
