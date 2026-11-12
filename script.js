const toast = document.querySelector("#toast");
let toastTimer;

function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1700);
}

document.querySelector("#likeBtn").addEventListener("click", event => {
  event.currentTarget.classList.toggle("is-on");
  notify(event.currentTarget.classList.contains("is-on") ? "You liked this card" : "Like removed");
});

document.querySelector("#saveBtn").addEventListener("click", event => {
  event.currentTarget.classList.toggle("is-on");
  notify(event.currentTarget.classList.contains("is-on") ? "Card saved locally" : "Save removed");
});

document.querySelector("#shareBtn").addEventListener("click", async () => {
  if (navigator.share) {
    try {
      await navigator.share({ title: document.title, text: "Check out this CSS card hover details effect!" });
    } catch { /* Share dialog dismissed. */ }
  } else {
    try {
      await navigator.clipboard.writeText(window.location.href);
      notify("Page link copied");
    } catch {
      notify("Sharing is not available in this browser");
    }
  }
});
