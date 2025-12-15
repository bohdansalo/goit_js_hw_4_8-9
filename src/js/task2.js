import { save, load } from "./storage/storage.js";

const formUser = document.querySelector(".form");
const savedUser = load("userSettings");

if (savedUser) {
  formUser.username.value = savedUser.username;
  formUser.password.value = savedUser.password;
}

function handleSaveUserContent(event) {
  const user = {
    username: formUser.username.value,
    password: formUser.password.value,
  };

  save("userSettings", user);
  event();
}

formUser.addEventListener("submit", handleSaveUserContent);
