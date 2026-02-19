const dropZone = document.getElementById("dropZone");
const fileInput = document.getElementById("fileInput");
const output = document.getElementById("output");
const fileMeta = document.getElementById("fileMeta");
const clearBtn = document.getElementById("clearBtn");
const themeToggle = document.getElementById("themeToggle");

const state = {
  theme: "dark",
  filename: null,
};

function setTheme(next) {
  state.theme = next;
  document.body.classList.toggle("theme-dark", next === "dark");
  document.body.classList.toggle("theme-light", next === "light");
  themeToggle.textContent = next === "dark" ? "Light mode" : "Dark mode";
  localStorage.setItem("docx-theme", next);
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes)) return "";
  const units = ["B", "KB", "MB", "GB"];
  let size = bytes;
  let index = 0;
  while (size >= 1024 && index < units.length - 1) {
    size /= 1024;
    index += 1;
  }
  return `${size.toFixed(index === 0 ? 0 : 1)} ${units[index]}`;
}

async function handleFile(file) {
  if (!file || !file.name.endsWith(".docx")) {
    output.innerHTML = "<p>Unsupported file. Please pick a .docx file.</p>";
    return;
  }

  fileMeta.textContent = `${file.name} · ${formatBytes(file.size)}`;
  clearBtn.disabled = false;
  output.innerHTML = "<p>Loading...</p>";

  try {
    const arrayBuffer = await file.arrayBuffer();
    const result = await window.mammoth.convertToHtml({ arrayBuffer });
    output.innerHTML = result.value || "<p>No content found.</p>";

    if (result.messages && result.messages.length) {
      console.warn("DOCX conversion warnings", result.messages);
    }
  } catch (err) {
    output.innerHTML = "<p>Could not read this file.</p>";
    console.error(err);
  }
}

function clearPreview() {
  output.innerHTML = "";
  fileMeta.textContent = "No file loaded";
  clearBtn.disabled = true;
  fileInput.value = "";
}

function setupDragAndDrop() {
  ["dragenter", "dragover"].forEach((eventName) => {
    dropZone.addEventListener(eventName, (event) => {
      event.preventDefault();
      event.stopPropagation();
      dropZone.classList.add("dragover");
    });
  });

  ["dragleave", "drop"].forEach((eventName) => {
    dropZone.addEventListener(eventName, (event) => {
      event.preventDefault();
      event.stopPropagation();
      dropZone.classList.remove("dragover");
    });
  });

  dropZone.addEventListener("drop", (event) => {
    const [file] = event.dataTransfer.files;
    handleFile(file);
  });
}

fileInput.addEventListener("change", (event) => {
  const [file] = event.target.files;
  handleFile(file);
});

clearBtn.addEventListener("click", clearPreview);

themeToggle.addEventListener("click", () => {
  setTheme(state.theme === "dark" ? "light" : "dark");
});

const storedTheme = localStorage.getItem("docx-theme");
setTheme(storedTheme === "light" ? "light" : "dark");
setupDragAndDrop();
