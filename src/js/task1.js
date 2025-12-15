import { save, load } from "./storage/storage";

const input = document.querySelector("#bookmarkInput");
const addBtn = document.querySelector("#addBookmarkBtn");
const list = document.querySelector("#bookmarkList");

let bookmarks = load("bookmarkData") || [];

function renderBookmark(url) {
  const li = document.createElement("li");

  const link = document.createElement("a");
  link.href = url;
  link.textContent = url;
  link.target = "_blank";

  const btn = document.createElement("button");
  btn.textContent = "Delete";

  btn.onclick = () => {
    li.remove();

    for (let i = 0; i < bookmarks.length; i++) {
      if (bookmarks[i] === url) {
        bookmarks.splice(i, 1);
        break;
      }
    }

    save("bookmarkData", bookmarks);
  };

  li.append(link, btn);
  list.appendChild(li);
}

function addBookmark() {
  const url = input.value.trim();
  if (!url) return;

  bookmarks.push(url);
  save("bookmarkData", bookmarks);
  renderBookmark(url);

  input.value = "";
}

addBtn.addEventListener("click", addBookmark);
