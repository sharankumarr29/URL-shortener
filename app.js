const form = document.getElementById("shorten-form");
const urlInput = document.getElementById("url-input");
const errorEl = document.getElementById("error");
const resultEl = document.getElementById("result");
const tableBody = document.getElementById("links-table-body");

// Basic frontend URL validation
function isValidUrl(str) {
  try {
    new URL(str);
    return true;
  } catch (e) {
    return false;
  }
}

// Render dashboard table
async function loadLinks() {
  tableBody.innerHTML = "<tr><td colspan='3'>Loading...</td></tr>";
  try {
    const res = await fetch("/api/links");
    const data = await res.json();

    if (!Array.isArray(data) || data.length === 0) {
      tableBody.innerHTML = "<tr><td colspan='3'>No links yet.</td></tr>";
      return;
    }

    tableBody.innerHTML = "";
    data.forEach((item) => {
      const tr = document.createElement("tr");

      const originalTd = document.createElement("td");
      originalTd.textContent =
        item.originalUrl.length > 60
          ? item.originalUrl.slice(0, 57) + "..."
          : item.originalUrl;
      originalTd.title = item.originalUrl;

      const shortTd = document.createElement("td");
      const a = document.createElement("a");
      a.href = item.shortUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = item.shortUrl;
      shortTd.appendChild(a);

      const clicksTd = document.createElement("td");
      clicksTd.textContent = item.clicks;

      tr.appendChild(originalTd);
      tr.appendChild(shortTd);
      tr.appendChild(clicksTd);

      tableBody.appendChild(tr);
    });
  } catch (err) {
    tableBody.innerHTML =
      "<tr><td colspan='3'>Failed to load links.</td></tr>";
  }
}

// Handle form submit
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  errorEl.textContent = "";
  resultEl.textContent = "";

  const value = urlInput.value.trim();

  if (!value) {
    errorEl.textContent = "URL cannot be empty.";
    return;
  }

  if (!isValidUrl(value)) {
    errorEl.textContent = "Please enter a valid URL (including http/https).";
    return;
  }

  try {
    const res = await fetch("/api/shorten", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ originalUrl: value })
    });

    const data = await res.json();

    if (!res.ok) {
      errorEl.textContent = data.error || "Failed to shorten URL.";
      return;
    }

    resultEl.innerHTML = `
      <p>Short URL: 
        <a href="${data.shortUrl}" target="_blank" rel="noopener noreferrer">
          ${data.shortUrl}
        </a>
      </p>
    `;

    urlInput.value = "";
    loadLinks();
  } catch (err) {
    errorEl.textContent = "Something went wrong. Please try again.";
  }
});

// Initial load
loadLinks();
