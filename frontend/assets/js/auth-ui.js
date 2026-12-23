(function () {
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function tr(key) {
    return window.UniTrainI18n ? window.UniTrainI18n.t(key) : key;
  }

  function getFeedbackEl(input) {
    var container = input.closest(".mb-3, .col-md-6, .col-12") || input.parentElement;
    return container ? container.querySelector(".invalid-feedback") : null;
  }

  function setFieldError(input, key) {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
    input.setAttribute("data-err-key", key);
    var fb = getFeedbackEl(input);
    if (fb) {
      fb.textContent = tr(key);
      fb.classList.add("d-block");
    }
  }

  function clearFieldError(input, markValid) {
    input.classList.remove("is-invalid");
    input.removeAttribute("data-err-key");
    var fb = getFeedbackEl(input);
    if (fb) {
      fb.textContent = "";
      fb.classList.remove("d-block");
    }
    if (markValid && input.value.trim().length > 0) {
      input.classList.add("is-valid");
    } else {
      input.classList.remove("is-valid");
    }
  }

  function validateInput(input, form) {
    var val = input.value.trim();
    var rule = input.getAttribute("data-rule") || "";

    if (input.hasAttribute("required") && !val) {
      setFieldError(input, "val.required");
      return false;
    }

    if (rule === "email" && val && !EMAIL_RE.test(val)) {
      setFieldError(input, "val.email");
      return false;
    }

    if (rule === "phone" && val) {
      var digits = val.replace(/\D/g, "");
      if (digits.length < 8) {
        setFieldError(input, "val.phone");
        return false;
      }
    }

    if (rule === "id" && val && val.length < 4) {
      setFieldError(input, "val.id_len");
      return false;
    }

    if (rule === "password" && val && val.length < 8) {
      setFieldError(input, "val.pw_min");
      return false;
    }

    var matchId = input.getAttribute("data-match");
    if (matchId) {
      var target = form.querySelector("#" + matchId);
      if (target && input.value !== target.value) {
        setFieldError(input, "val.pw_match");
        return false;
      }
    }

    clearFieldError(input, true);
    return true;
  }

  function showStatus(statusEl, type, key) {
    if (!statusEl) return;
    statusEl.className = "alert alert-" + type + " mt-3 mb-0 small";
    statusEl.setAttribute("data-status-key", key);
    statusEl.textContent = tr(key);
  }

  document.addEventListener("DOMContentLoaded", function () {
    // Password visibility toggle
    document.querySelectorAll("[data-toggle-password]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var input = document.getElementById(btn.getAttribute("data-toggle-password"));
        if (!input) return;
        var icon = btn.querySelector("i");
        var isHidden = input.type === "password";
        input.type = isHidden ? "text" : "password";
        if (icon) {
          icon.classList.toggle("bi-eye", !isHidden);
          icon.classList.toggle("bi-eye-slash", isHidden);
        }
      });
    });

    // Form validation & preview submission handler
    document.querySelectorAll("form.needs-auth-validation").forEach(function (form) {
      var statusEl = form.querySelector("[data-form-status]");
      var successKey = form.getAttribute("data-success-key") || "auth.preview_success";

      form.querySelectorAll("input, select").forEach(function (field) {
        field.addEventListener("input", function () {
          if (field.classList.contains("is-invalid") || field.classList.contains("is-valid")) {
            validateInput(field, form);
          }
          if (field.id === "password") {
            var confirmField = form.querySelector("[data-match='password']");
            if (confirmField && confirmField.value.length > 0) {
              validateInput(confirmField, form);
            }
          }
        });
        field.addEventListener("change", function () {
          validateInput(field, form);
        });
      });

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var allValid = true;
        form.querySelectorAll("input, select").forEach(function (field) {
          if (!validateInput(field, form)) {
            allValid = false;
          }
        });

        if (!allValid) {
          showStatus(statusEl, "danger", "val.summary_err");
          return;
        }

        showStatus(statusEl, "info", successKey);
      });
    });

    // Refresh active error/status messages when language switches
    document.addEventListener("unitrain:langchange", function () {
      document.querySelectorAll("[data-err-key]").forEach(function (input) {
        var fb = getFeedbackEl(input);
        if (fb) fb.textContent = tr(input.getAttribute("data-err-key"));
      });
      document.querySelectorAll("[data-status-key]").forEach(function (el) {
        el.textContent = tr(el.getAttribute("data-status-key"));
      });
    });
  });
})();