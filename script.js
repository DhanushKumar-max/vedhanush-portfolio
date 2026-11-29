const MY_EMAIL = "vedhanush4321@gmail.com";
const MY_WHATSAPP = "919515569733";
const GOOGLE_SCRIPT_URL = "PASTE_YOUR_GOOGLE_WEB_APP_URL_HERE";

// 1. Copy Email Button
const copyEmailBtn = document.getElementById("copyEmailBtn");
const copyFeedback = document.getElementById("copyFeedback");

if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(MY_EMAIL);
      copyFeedback.textContent = `✓ Copied ${MY_EMAIL}`;
      setTimeout(() => {
        copyFeedback.textContent = "";
      }, 3000);
    } catch {
      copyFeedback.textContent = MY_EMAIL;
    }
  });
}

// 2. Pricing Package Buttons -> Auto-Select Plan in Form
document.querySelectorAll(".select-plan-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const selectedPlan = btn.dataset.plan;
    const projectSelect = document.getElementById("projectType");
    if (projectSelect && selectedPlan) {
      for (const option of projectSelect.options) {
        if (option.value === selectedPlan) {
          option.selected = true;
          break;
        }
      }
    }
  });
});

// 3. Start a Project Form -> Dual Email Delivery + Thank You + 404 Error Fallback
const contactForm = document.getElementById("contactForm");
const formContainer = document.getElementById("formContainer");
const thankYouBox = document.getElementById("thankYouBox");
const thankYouText = document.getElementById("thankYouText");
const thankYouWaBtn = document.getElementById("thankYouWaBtn");
const error404Box = document.getElementById("error404Box");
const errorWaBtn = document.getElementById("errorWaBtn");
const errorMailBtn = document.getElementById("errorMailBtn");
const sendAnotherBtn = document.getElementById("sendAnotherBtn");
const retryFormBtn = document.getElementById("retryFormBtn");
const submitBtn = document.getElementById("submitBtn");

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const projectType = document.getElementById("projectType").value;
    const message = document.getElementById("message").value.trim();
    const defaultBtnText = submitBtn.textContent;

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending Inquiry...";

    const hasGoogleScript =
      GOOGLE_SCRIPT_URL &&
      GOOGLE_SCRIPT_URL.startsWith("https://script.google.com/");

    try {
      if (hasGoogleScript) {
        // Sends BOTH your inquiry email AND the client's Thank You auto-reply via Gmail
        await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "text/plain;charset=utf-8"
          },
          body: JSON.stringify({
            name: name,
            email: email,
            project_type: projectType,
            message: message
          })
        });
      } else {
        // Fallback: Uses FormSubmit relay until Google Apps Script URL is pasted
        const response = await fetch(`https://formsubmit.co/ajax/${MY_EMAIL}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name: name,
            email: email,
            project_type: projectType,
            message: message,
            _replyto: email,
            _subject: `Portfolio Inquiry (${projectType}) from ${name}`,
            _captcha: "false",
            _template: "basic"
          })
        });

        const result = await response.json();
        if (!response.ok || result.success === "false" || result.success === false) {
          throw new Error("Form relay failed");
        }
      }

      contactForm.reset();
      showThankYouScreen(name, email, projectType);
    } catch {
      show404ErrorScreen(name, email, projectType, message);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = defaultBtnText;
    }
  });
}

function showThankYouScreen(name, email, projectType) {
  if (thankYouWaBtn) {
    const waMsg = encodeURIComponent(
      `Hi Dhanush, I'm ${name}. I just submitted a ${projectType} inquiry on your portfolio (${email}).`
    );
    thankYouWaBtn.href = `https://wa.me/${MY_WHATSAPP}?text=${waMsg}`;
  }

  if (thankYouText) {
    thankYouText.innerHTML = `Thank you, <strong>${escapeHtml(name)}</strong>! Your <strong>${escapeHtml(projectType)}</strong> inquiry has been received, and a confirmation email has been sent to <strong>${escapeHtml(email)}</strong>. I will reply within <strong>24 hours</strong>.`;
  }

  formContainer.hidden = true;
  error404Box.hidden = true;
  thankYouBox.hidden = false;
}

function show404ErrorScreen(name, email, projectType, message) {
  const waMsg = encodeURIComponent(
    `Hi Dhanush, I'm ${name} (${email}). I tried submitting a ${projectType} inquiry on your site:\n\n${message}`
  );
  const mailSubject = encodeURIComponent(`Project Inquiry (${projectType}) from ${name}`);
  const mailBody = encodeURIComponent(
    `Client Name: ${name}\nClient Email: ${email}\nPackage: ${projectType}\n\nProject Details:\n${message}`
  );

  if (errorWaBtn) {
    errorWaBtn.href = `https://wa.me/${MY_WHATSAPP}?text=${waMsg}`;
  }
  if (errorMailBtn) {
    errorMailBtn.href = `mailto:${MY_EMAIL}?subject=${mailSubject}&body=${mailBody}`;
  }

  formContainer.hidden = true;
  thankYouBox.hidden = true;
  error404Box.hidden = false;
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (char) => {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return map[char];
  });
}

if (sendAnotherBtn) {
  sendAnotherBtn.addEventListener("click", () => {
    contactForm.reset();
    thankYouBox.hidden = true;
    error404Box.hidden = true;
    formContainer.hidden = false;
  });
}

if (retryFormBtn) {
  retryFormBtn.addEventListener("click", () => {
    error404Box.hidden = true;
    thankYouBox.hidden = true;
    formContainer.hidden = false;
  });
}