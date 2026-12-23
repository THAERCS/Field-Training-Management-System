(function () {
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var CR_RE = /^cr[-_\s]?[a-z0-9]/i;
  var SUP_RE = /^(emp|sup)[-_\s]?[a-z0-9]/i;
  var ROLE_SESSION_KEY = "unitrain_preview_role";

  var LOCAL_I18N = {
    en: {
      "auth.demo_title": "Preview Quick Fill (Demo Accounts)",
      "auth.demo_hint": "Click a role to populate sample credentials, then sign in.",
      "auth.demo_student": "Student",
      "auth.demo_supervisor": "University Supervisor",
      "auth.demo_company": "Company",
      "auth.demo_admin": "System Admin",
      "auth.detected_prefix": "Detected role",
      "auth.redirect_student": "Signed in (Preview) — redirecting to Student Dashboard...",
      "auth.redirect_supervisor": "Signed in (Preview) — redirecting to Supervisor Dashboard...",
      "auth.redirect_company": "Signed in (Preview) — redirecting to Company Dashboard...",
      "auth.redirect_admin": "Signed in (Preview) — redirecting to Admin Panel..."
    },
    ar: {
      "auth.demo_title": "تعبئة سريعة للتجربة (وضع المعاينة)",
      "auth.demo_hint": "اختر دوراً لتعبئة بيانات تجريبية ثم اضغط تسجيل الدخول.",
      "auth.demo_student": "طالب",
      "auth.demo_supervisor": "مشرف جامعي",
      "auth.demo_company": "شركة",
      "auth.demo_admin": "مدير النظام",
      "auth.detected_prefix": "الدور المتعرّف عليه",
      "auth.redirect_student": "تم الدخول (معاينة) — جارٍ التوجيه إلى لوحة الطالب...",
      "auth.redirect_supervisor": "تم الدخول (معاينة) — جارٍ التوجيه إلى لوحة المشرف...",
      "auth.redirect_company": "تم الدخول (معاينة) — جارٍ التوجيه إلى لوحة الشركة...",
      "auth.redirect_admin": "تم الدخول (معاينة) — جارٍ التوجيه إلى لوحة الإدارة..."
    }
  };

  var DEMO_USERS = {
    student: { id: "2022104501", pw: "Demo@2026" },
    supervisor: { id: "EMP-4082", pw: "Demo@2026" },
    company: { id: "CR-2024-11022", pw: "Demo@2026" },
    admin: { id: "admin@unitrain.local", pw: "Admin@2026" }
  };

  function getLang() {
    return localStorage.getItem("unitrain_lang") === "ar" ? "ar" : "en";
  }

  function tr(key) {
    var lang = getLang();
    if (LOCAL_I18N[lang] && LOCAL_I18N[lang][key]) {
      return LOCAL_I18N[lang][key];
    }
    return window.UniTrainI18n ? window.UniTrainI18n.t(key) : key;
  }

  function resolveUserRoute(rawId) {
    var id = (rawId || "").trim();
    if (CR_RE.test(id)) {
      return { role: "company", target: "company/dashboard.html", statusKey: "auth.redirect_company", labelKey: "auth.demo_company" };
    }
    if (SUP_RE.test(id)) {
      return { role: "supervisor", target: "supervisor/dashboard.html", statusKey: "auth.redirect_supervisor", labelKey: "auth.demo_supervisor" };
    }
    return { role: "student", target: "student/dashboard.html", statusKey: "auth.redirect_student", labelKey: "auth.demo_student" };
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

  function applyLocalI18n() {
    document.querySelectorAll("[data-auth-i18n]").forEach(function (el) {
      el.textContent = tr(el.getAttribute("data-auth-i18n"));
    });
  }

  function updateDetectedRoleBadge() {
    var badge = document.getElementById("demoDetectedRole");
    var idInput = document.getElementById("identifier");
    if (!badge || !idInput) return;

    var val = idInput.value.trim();
    if (!val) {
      badge.classList.add("d-none");
      badge.textContent = "";
      return;
    }

    var info = resolveUserRoute(val);
    badge.classList.remove("d-none");
    badge.textContent = tr("auth.detected_prefix") + ": " + tr(info.labelKey);
  }

  function savePreviewRole(role, identifier) {
    try {
      sessionStorage.setItem(ROLE_SESSION_KEY, role);
      if (identifier) {
        sessionStorage.setItem("unitrain_preview_id", identifier);
      }
    } catch (e) {
      // Ignore storage errors in preview mode
    }
  }

  function resetSubmitButtons() {
    document.querySelectorAll("form.needs-auth-validation button[type='submit']").forEach(function (btn) {
      btn.disabled = false;
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLocalI18n();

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

    // Live role detection badge on login.html
    var loginIdInput = document.getElementById("identifier");
    if (loginIdInput) {
      loginIdInput.addEventListener("input", updateDetectedRoleBadge);
      updateDetectedRoleBadge();
    }

    // Quick-fill buttons for Preview Mode
    document.querySelectorAll("[data-demo-fill]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var roleKey = btn.getAttribute("data-demo-fill");
        var creds = DEMO_USERS[roleKey];
        if (!creds) return;

        var idEl = document.getElementById(roleKey === "admin" ? "adminUsername" : "identifier");
        var pwEl = document.getElementById("password");
        var form = idEl ? idEl.closest("form") : null;
        if (idEl) {
          idEl.value = creds.id;
          if (form) validateInput(idEl, form);
        }
        if (pwEl) {
          pwEl.value = creds.pw;
          if (form) validateInput(pwEl, form);
        }
        if (form) {
          var statusEl = form.querySelector("[data-form-status]");
          if (statusEl) {
            statusEl.className = "";
            statusEl.removeAttribute("data-status-key");
            statusEl.textContent = "";
          }
        }
        updateDetectedRoleBadge();
      });
    });

    // Form validation & role-based routing (preview mode)
    document.querySelectorAll("form.needs-auth-validation").forEach(function (form) {
      var statusEl = form.querySelector("[data-form-status]");
      var successKey = form.getAttribute("data-success-key") || "auth.preview_success";
      var authMode = form.getAttribute("data-auth-mode") || "";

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

        var submitBtn = form.querySelector("button[type='submit']");

        if (authMode === "user-login") {
          var idField = form.querySelector("#identifier");
          var rawId = idField ? idField.value.trim() : "";
          var route = resolveUserRoute(rawId);
          savePreviewRole(route.role, rawId);
          showStatus(statusEl, "success", route.statusKey);
          if (submitBtn) submitBtn.disabled = true;
          window.setTimeout(function () {
            window.location.href = route.target;
          }, 550);
          return;
        }

        if (authMode === "admin-login") {
          var adminField = form.querySelector("#adminUsername");
          var rawAdmin = adminField ? adminField.value.trim() : "admin";
          savePreviewRole("admin", rawAdmin);
          showStatus(statusEl, "success", "auth.redirect_admin");
          if (submitBtn) submitBtn.disabled = true;
          window.setTimeout(function () {
            window.location.href = "admin/dashboard.html";
          }, 550);
          return;
        }

        showStatus(statusEl, "info", successKey);
      });
    });

    // Refresh active text/error/status messages when language switches
    document.addEventListener("unitrain:langchange", function () {
      applyLocalI18n();
      updateDetectedRoleBadge();
      document.querySelectorAll("[data-err-key]").forEach(function (input) {
        var fb = getFeedbackEl(input);
        if (fb) fb.textContent = tr(input.getAttribute("data-err-key"));
      });
      document.querySelectorAll("[data-status-key]").forEach(function (el) {
        el.textContent = tr(el.getAttribute("data-status-key"));
      });
    });
  });

  // Restore button state on browser Back/Forward cache navigation
  window.addEventListener("pageshow", resetSubmitButtons);
})();