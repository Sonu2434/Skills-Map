gsap.registerPlugin(ScrollTrigger);

// Animate heading
gsap.from(".page-heading", {
  y: -50,
  opacity: 0,
  duration: 1,
  ease: "power2.out"
});

// Animate steps
gsap.utils.toArray(".step").forEach((step, index) => {
  gsap.to(step, {
    scrollTrigger: {
      trigger: step,
      start: "top 80%",
    },
    opacity: 1,
    y: 0,
    duration: 0.6,
    delay: index * 0.1,
    ease: "power3.out"
  });
});

// Theme Toggle Logic
const toggle = document.getElementById("toggle-theme");
const body = document.body;

toggle.addEventListener("change", () => {
  const dark = toggle.checked;
  if (dark) {
    body.classList.remove("light-theme");
    body.classList.add("dark-theme");
    gsap.to(":root", {
      "--bg-color": "#020024",
      "--text-color": "white",
      "--card-color": "rgba(255,255,255,0.1)",
      "--highlight": "#00f7ff",
      duration: 0.5
    });
  } else {
    body.classList.remove("dark-theme");
    body.classList.add("light-theme");
    gsap.to(":root", {
      "--bg-color": "#ffffff",
      "--text-color": "#111111",
      "--card-color": "rgba(0,0,0,0.05)",
      "--highlight": "#0077ff",
      duration: 0.5
    });
  }
});

// Highlight active step in sidebar
const links = document.querySelectorAll(".side-nav a");
const steps = document.querySelectorAll(".step");

steps.forEach((step, i) => {
  ScrollTrigger.create({
    trigger: step,
    start: "top center",
    onEnter: () => setActiveLink(i),
    onEnterBack: () => setActiveLink(i)
  });
});

function setActiveLink(index) {
  links.forEach(link => link.classList.remove("active"));
  links[index].classList.add("active");
}

// PDF Download
function downloadPDF() {
  const element = document.querySelector(".roadmap-steps");

  // Clone the roadmap content and remove transitions or animations
  const clonedElement = element.cloneNode(true);
  clonedElement.style.transform = "none";
  clonedElement.style.opacity = "1";

  // Optional: remove hover effects for PDF clarity
  const steps = clonedElement.querySelectorAll('.step');
  steps.forEach(step => {
    step.style.transform = "none";
    step.style.opacity = "1";
    step.style.margin = "10px 0";
  });

  // Create a hidden container to render clean PDF version
  const pdfContainer = document.createElement("div");
  pdfContainer.style.position = "absolute";
  pdfContainer.style.left = "-9999px";
  pdfContainer.appendChild(clonedElement);
  document.body.appendChild(pdfContainer);

  html2pdf()
    .set({
      margin: 0.5,
      filename: "WebDev-Roadmap.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: {
        scale: 2,
        scrollY: 0
      },
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" }
    })
    .from(clonedElement)
    .save()
    .then(() => {
      document.body.removeChild(pdfContainer); // clean up after download
    });
}


// --------Icons Preview----

const previewBox = document.getElementById("iconPreview");

const stepImageMap = {
  step1: "html-5.png",
  step2: "css-3.png",
  step3: "js.png",
  step4: "github.png",
  step5: "react.png",
  step6: "tailwind.png",
  step7: "gsap.png",
 
  step9: "netlify.jpeg",

  step10: "node.png",
  step11: "mongodb.png",
  step12: "js.png",
  step13: "react.png",
  step14: "Jest.png",
  step15: "aws.jpeg",
  
  step17: "gssoc.jpeg",
  step19: "freecodecamp.png",
 
};

document.querySelectorAll(".step").forEach(step => {
  step.addEventListener("mouseenter", (e) => {
    const key = step.id;
    const icon = stepImageMap[key];
    if (icon) {
      previewBox.innerHTML = `<img src="${icon}" alt="${key}" />`; // ✅ corrected path
      previewBox.style.opacity = 1;
      previewBox.style.top = `${e.clientY}px`;
      previewBox.style.left = `${e.clientX + 40}px`;
    }
  });

  step.addEventListener("mousemove", (e) => {
    previewBox.style.top = `${e.clientY}px`;
    previewBox.style.left = `${e.clientX + 40}px`;
  });

  step.addEventListener("mouseleave", () => {
    previewBox.style.opacity = 0;
  });
});


// ---------android dev---------------------
// --------Icons Preview----
const previewBoxes = document.getElementById("app-icons");

// Mapping each step ID to the corresponding icon file in skill-map folder
const stepImageMaps = {
  step1: "java.png",       // Java Basics
  step2: "studio.png",     // Android Studio
  step3: "kotlin.jpeg",     // Kotlin
  step4: "xml.png",        // UI Design
  step6: "api.png",        // API / Networking
  step7: "firebase.png",   // Firebase
  step8: "gplay.png",      // Google Play Store
  step9: "gfg.png"         // Practice
};

document.querySelectorAll(".step").forEach(step => {
  step.addEventListener("mouseenter", (e) => {
    const key = step.id;
    const icon = stepImageMaps[key];
    if (icon) {
      previewBoxes.innerHTML = `<img src="${icon}" alt="${key}" />`;
      previewBoxes.style.opacity = 1;
      previewBoxes.style.top = `${e.clientY}px`;
      previewBoxes.style.left = `${e.clientX + 40}px`;
    }
  });

  step.addEventListener("mouseleave", () => {
    previewBoxes.style.opacity = 0;
  });
});



// ---- DevOps Icon Preview ----
const devopsPreviewBox = document.getElementById("devops-icon-preview");

// Map step IDs to image filenames for DevOps
const devopsIconMap = {
  intro: "linux.jpeg",
  lang: "python.jpeg",
 tools: "git.png",
  "ci-cd": "jenkin.jpeg",
  "Containers": "docker.png",
  "Clouds": "aws.jpeg"
};

document.querySelectorAll(".step").forEach(step => {
  const stepId = step.id;
  if (devopsIconMap[stepId]) {
    step.addEventListener("mouseenter", (e) => {
      const icon = devopsIconMap[stepId];
      devopsPreviewBox.innerHTML = `<img src="${icon}" alt="${stepId}" />`;
      devopsPreviewBox.style.opacity = 1;
      devopsPreviewBox.style.top = `${e.clientY}px`;
      devopsPreviewBox.style.left = `${e.clientX + 40}px`;
    });

    step.addEventListener("mousemove", (e) => {
      devopsPreviewBox.style.top = `${e.clientY}px`;
      devopsPreviewBox.style.left = `${e.clientX + 40}px`;
    });

    step.addEventListener("mouseleave", () => {
      devopsPreviewBox.style.opacity = 0;
    });
  }
});

// ---- Artificial Intelligence Icon Preview ----
const aiPreviewBox = document.getElementById("ai-icon-preview");

// Map AI step IDs to icon filenames
const aiIconMap = {
  basics: "pandas.png",
  ml: "ml.png",
  dl: "dl.jpeg",
  deploy: "flask.jpeg"
};

document.querySelectorAll(".step").forEach(step => {
  const stepId = step.id;
  if (aiIconMap[stepId]) {
    step.addEventListener("mouseenter", (e) => {
      const icon = aiIconMap[stepId];
      aiPreviewBox.innerHTML = `<img src="${icon}" alt="${stepId}" />`;
      aiPreviewBox.style.opacity = 1;
      aiPreviewBox.style.top = `${e.clientY}px`;
      aiPreviewBox.style.left = `${e.clientX + 40}px`;
    });

    step.addEventListener("mousemove", (e) => {
      aiPreviewBox.style.top = `${e.clientY}px`;
      aiPreviewBox.style.left = `${e.clientX + 40}px`;
    });

    step.addEventListener("mouseleave", () => {
      aiPreviewBox.style.opacity = 0;
    });
  }
});


// ---- Cybersecurity Icon Preview ----
const cyberPreviewBox = document.getElementById("cyber-icon-preview");

// Map Cybersecurity step IDs to icon filenames
const cyberIconMap = {
  
  domains: "hacker.png",
  tools: "kali.jpeg",
  certs: "certificate.png",
  
};

document.querySelectorAll(".step").forEach(step => {
  const stepId = step.id;
  if (cyberIconMap[stepId]) {
    step.addEventListener("mouseenter", (e) => {
      const icon = cyberIconMap[stepId];
      cyberPreviewBox.innerHTML = `<img src="${icon}" alt="${stepId}" />`;
      cyberPreviewBox.style.opacity = 1;
      cyberPreviewBox.style.top = `${e.clientY}px`;
      cyberPreviewBox.style.left = `${e.clientX + 40}px`;
    });

    step.addEventListener("mousemove", (e) => {
      cyberPreviewBox.style.top = `${e.clientY}px`;
      cyberPreviewBox.style.left = `${e.clientX + 40}px`;
    });

    step.addEventListener("mouseleave", () => {
      cyberPreviewBox.style.opacity = 0;
    });
  }
});


// ---- Graphic Design Icon Preview ----
const designPreviewBox = document.getElementById("design-icon-preview");

// Map Graphic Design step IDs to icon filenames
const designIconMap = {
  tools: "figma.png",         // Design tools section
  principles: "color.jpeg",   // Design principles section
  career: "ui.png",           // Career options
     
};

document.querySelectorAll(".step").forEach(step => {
  const stepId = step.id;
  if (designIconMap[stepId]) {
    step.addEventListener("mouseenter", (e) => {
      const icon = designIconMap[stepId];
      designPreviewBox.innerHTML = `<img src="${icon}" alt="${stepId}" />`;
      designPreviewBox.style.opacity = 1;
      designPreviewBox.style.top = `${e.clientY}px`;
      designPreviewBox.style.left = `${e.clientX + 40}px`;
      designPreviewBox.classList.add("show"); // Add scale effect
    });

    step.addEventListener("mousemove", (e) => {
      designPreviewBox.style.top = `${e.clientY}px`;
      designPreviewBox.style.left = `${e.clientX + 40}px`;
    });

    step.addEventListener("mouseleave", () => {
      designPreviewBox.style.opacity = 0;
      designPreviewBox.classList.remove("show");
    });
  }
});



