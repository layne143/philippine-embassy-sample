(function () {
  const form = document.getElementById("registration-form");
  const statusEl = document.getElementById("status");
  const submitBtn = document.getElementById("submit-btn");

  const FIELDS = [
    "name",
    "phone",
    "email",
    "city",
    "industry",
    "company",
    "position",
    "affiliationGroup",
  ];

  function setStatus(message, kind) {
    statusEl.textContent = message;
    statusEl.className = "status" + (kind ? " " + kind : "");
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const payload = {};
    let hasValue = false;
    for (const field of FIELDS) {
      const value = form.elements[field].value.trim();
      payload[field] = value;
      if (value) hasValue = true;
    }

    if (!hasValue) {
      setStatus("Please fill in at least one field before submitting.", "err");
      return;
    }

    submitBtn.disabled = true;
    setStatus("Submitting\u2026");

    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        form.reset();
        setStatus("Thank you! Your information has been submitted.", "ok");
      } else {
        const data = await response.json().catch(() => ({}));
        setStatus(data.error || "Submission failed. Please try again later.", "err");
      }
    } catch (err) {
      // No backend available (e.g. opened as a plain static page).
      setStatus(
        "The submission service is not available right now, so nothing was saved.",
        "err"
      );
    } finally {
      submitBtn.disabled = false;
    }
  });
})();
