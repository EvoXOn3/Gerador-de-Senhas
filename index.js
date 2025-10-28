let passwordLength = 16;
let refreshIconAngle = 0;

const upperCaseChars = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const numberChars = "123456789";
const symbolChars = "?!%#$@&*()[]";

const inputEl = document.querySelector("#password");
const lengthText = document.querySelector("#length-text");

const copyIcon = document.querySelector("#copy-icon");
const refreshIcon = document.querySelector("#refresh-icon");
const strengthBarEl = document.querySelector("#strength-bar");

const upperCaseCheckEl = document.querySelector("#uppercase-check");
const numberCheckEl = document.querySelector("#number-check");
const symbolCheckEl = document.querySelector("#symbol-check");

function generatePassword() {
  let chars = "abcdefghjklmnpqrstuvwxyz";

  if (upperCaseCheckEl.checked) {
    chars += upperCaseChars;
  }
  if (numberCheckEl.checked) {
    chars += numberChars;
  }
  if (symbolCheckEl.checked) {
    chars += symbolChars;
  }

  let password = "";

  for (let i = 0; i < passwordLength; i++) {
    const randomNumber = Math.floor(Math.random() * chars.length);
    password += chars.substring(randomNumber, randomNumber + 1);
  }

  inputEl.value = password;
  lengthText.innerHTML = "Tamanho:&nbsp;" + passwordLength;

  strengthBar(password);
}

function colChangeStrengthBar(strength) {
  if (strength <= 33) {
    strengthBarEl.style.backgroundColor = "#ff0000";
  } else if (strength <= 66) {
    strengthBarEl.style.backgroundColor = "#f1f10a";
  } else if (strength > 66) {
    strengthBarEl.style.backgroundColor = "#13ff13";
  }
}

function adjustFontSize() {
  if (passwordLength > 35) {
    inputEl.style.fontSize = `${(80 - passwordLength) / 2}px`;
  } else {
    inputEl.style.fontSize = "20px";
  }
}

function strengthBar(password) {
  let passwordStrength = 100;

  let factor = 1;

  let uppCheck = 0;
  let numCheck = 0;
  let symCheck = 0;

  for (let char of password) {
    for (let char2 of upperCaseChars) {
      if (char === char2) uppCheck++;
    }
    for (let char2 of numberChars) {
      if (char === char2) numCheck++;
    }
    for (let char2 of symbolChars) {
      if (char === char2) symCheck++;
    }
  }

  let uppPorcentagem = (uppCheck / passwordLength) * 100;
  let numPorcentagem = (numCheck / passwordLength) * 100;
  let symPorcentagem = (symCheck / passwordLength) * 100;
  const media = (uppPorcentagem + numPorcentagem + symPorcentagem) / 3;

  if (passwordLength < 8 && media > 0) {
    factor = media / (passwordLength * 2.8);
    if (uppPorcentagem < 25) {
      passwordStrength -= 25 * factor;
    }
    if (numPorcentagem < 20) {
      passwordStrength -= 25 * factor;
    }
    if (symPorcentagem < 30) {
      passwordStrength -= 25 * factor;
    }
  } else if (passwordLength < 8 && media <= 0) {
    factor = 1.8 / (passwordLength / 10);
    passwordStrength -= 60 * factor;
  }
  if (passwordLength <= 16 && media > 0) {
    factor = factor = media / (passwordLength * 2.2);
    if (uppPorcentagem < 30) {
      passwordStrength -= 25 * factor;
    }
    if (numPorcentagem < 15) {
      passwordStrength -= 25 * factor;
    }
    if (symPorcentagem < 15) {
      passwordStrength -= 25 * factor;
    }
  } else if (passwordLength <= 16 && media <= 0) {
    factor = 1.3 / (passwordLength / 10);
    passwordStrength -= 40 * factor;
  }
  if (passwordLength > 16 && media > 0) {
    factor = factor = media / (passwordLength * 1.6);
    if (uppPorcentagem < 30) {
      passwordStrength -= 25 * factor;
    }
    if (numPorcentagem * 100 < 10) {
      passwordStrength -= 25 * factor;
    }
    if (symPorcentagem < 10) {
      passwordStrength -= 25 * factor;
    }
  } else if (passwordLength > 16 && media <= 0) {
    factor = 1.2 / (passwordLength / 10);
    passwordStrength -= 30 * factor;
  }

  if (passwordStrength > 0) {
    strengthBarEl.style.width = `${passwordStrength}%`;
    colChangeStrengthBar(passwordStrength);
  } else {
    strengthBarEl.style.width = "5%";
    colChangeStrengthBar(5);
  }

  adjustFontSize();

  console.log(
    "Total: ",
    passwordLength,
    "\nMaiusculas: ",
    uppCheck,
    "\nNumeros: ",
    numCheck,
    "\nSimbolos: ",
    symCheck,
    "\nMedia: ",
    media
  );
  console.log(
    "%Maiusculas: ",
    uppPorcentagem,
    "\n%Numeros: ",
    numPorcentagem,
    "\n%Simbolos: ",
    symPorcentagem
  );
  console.log("Força: ", passwordStrength);
}

function copy() {
  navigator.clipboard.writeText(inputEl.value);
}

const sliderEl = document.querySelector("#password-length");
sliderEl.addEventListener("input", () => {
  passwordLength = sliderEl.value;
  generatePassword();
});

const copyBtnEl = document.querySelector("#copy-btn");
copyBtnEl.addEventListener("click", copy);

copyIcon.addEventListener("click", copy);
refreshIcon.addEventListener("click", () => {
  refreshIconAngle += 360;
  refreshIcon.style.transform = `rotate(${refreshIconAngle}deg)`;
  generatePassword();
});
upperCaseCheckEl.addEventListener("click", generatePassword);
symbolCheckEl.addEventListener("click", generatePassword);
numberCheckEl.addEventListener("click", generatePassword);

generatePassword();
