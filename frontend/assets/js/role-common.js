(function () {
  var LANG_KEY = "unitrain_lang";
  var BS_LTR = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css";
  var BS_RTL = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.rtl.min.css";

  var DICT = {
    en: {
      "brand.name": "UniTrain",
      "brand.sub": "Field Training Platform",
      "lang.switch": "العربية",
      "common.menu": "Toggle sidebar",
      "common.signout": "Sign Out",
      "common.home": "Main Site",
      "common.preview_note": "Preview Mode — sample records are stored locally in this session. Live operations will connect once the ASP.NET Core Web API is built.",
      "common.all": "All",
      "common.reset": "Reset",
      "common.close": "Close",
      "common.cancel": "Cancel",
      "common.save": "Save",
      "common.view_all": "View All",
      "common.no_results": "No matching records found.",
      "common.search": "Search",
      "common.status": "Status",
      "common.city": "City",
      "common.spec": "Specialization",
      "common.date": "Date",
      "common.approve": "Approve",
      "common.accept": "Accept",
      "common.reject": "Reject",
      "common.edit": "Edit",
      "common.delete": "Delete",
      "common.reopen": "Reopen",
      "common.close_opp": "Close Opportunity",
      "common.student": "Student",
      "common.company": "Company",
      "common.gpa": "GPA",
      "common.attached": "Attachment",
      "common.reason_prefix": "Rejection reason",
      "common.confirm_reject": "Confirm Rejection",
      "common.reject_modal_title": "Reject Request",
      "common.reject_reason_label": "Select a rejection reason",
      "common.reject_reason_ph": "-- Choose a reason --",
      "common.reject_other_label": "Please specify the reason",
      "common.reject_other_ph": "Write a clear explanation...",
      "common.reject_err_select": "Please choose a rejection reason from the list.",
      "common.reject_err_other": "Please write an explanation for choosing 'Other'.",
      "common.confirm_delete_opp": "Delete this training opportunity from preview mode?",

      "status.approved": "Approved",
      "status.pending": "Pending",
      "status.rejected": "Rejected",
      "status.submitted": "Submitted",
      "status.reviewed": "Reviewed",
      "status.open": "Open",
      "status.closed": "Closed",

      "city.amman": "Amman",
      "city.zarqa": "Zarqa",
      "city.irbid": "Irbid",
      "city.aqaba": "Aqaba",

      "spec.ai": "Artificial Intelligence",
      "spec.cyber": "Cybersecurity",
      "spec.se": "Software Engineering",
      "spec.cs": "Computer Science",
      "spec.ds": "Data Science",
      "spec.networks": "Networks",

      "mode.onsite": "On-site",
      "mode.hybrid": "Hybrid",
      "mode.remote": "Remote",

      "msg.conversations": "Conversations",
      "msg.placeholder": "Write a message...",
      "msg.attach": "Attach file or image",
      "msg.send": "Send",
      "msg.remove": "Remove attachment",
      "msg.sent_note": "Preview saved",
      "msg.attachment_only": "Attachment",

      "reason.gpa_not_met": "GPA / academic requirement not met",
      "reason.unrelated_major": "Opportunity does not match student specialization",
      "reason.incomplete_docs": "Missing or unsigned training agreement",
      "reason.unapproved_company": "Company details are not yet verified",
      "reason.missing_hours": "Required credit hours are not completed",
      "reason.skills_mismatch": "Required technical skills not met",
      "reason.capacity_full": "All training seats are currently filled",
      "reason.major_mismatch": "Specialization does not fit this role",
      "reason.schedule_conflict": "Availability conflicts with training schedule",
      "reason.incomplete_cv": "Missing CV or incomplete application details",
      "reason.other": "Other reason (please specify)"
    },
    ar: {
      "brand.name": "UniTrain",
      "brand.sub": "منصة التدريب الميداني",
      "lang.switch": "English",
      "common.menu": "فتح أو إغلاق القائمة",
      "common.signout": "تسجيل الخروج",
      "common.home": "الموقع الرئيسي",
      "common.preview_note": "وضع معاينة — البيانات المعروضة تجريبية ومحفوظة محلياً خلال هذه الجلسة. سيتم ربط العمليات الحقيقية بعد بناء الـ ASP.NET Core Web API.",
      "common.all": "الكل",
      "common.reset": "إعادة ضبط",
      "common.close": "إغلاق",
      "common.cancel": "إلغاء",
      "common.save": "حفظ",
      "common.view_all": "عرض الكل",
      "common.no_results": "لا توجد نتائج مطابقة.",
      "common.search": "بحث",
      "common.status": "الحالة",
      "common.city": "المدينة",
      "common.spec": "التخصص",
      "common.date": "التاريخ",
      "common.approve": "اعتماد",
      "common.accept": "قبول",
      "common.reject": "رفض",
      "common.edit": "تعديل",
      "common.delete": "حذف",
      "common.reopen": "إعادة فتح",
      "common.close_opp": "إغلاق الفرصة",
      "common.student": "الطالب",
      "common.company": "الشركة",
      "common.gpa": "المعدل",
      "common.attached": "مرفق",
      "common.reason_prefix": "سبب الرفض",
      "common.confirm_reject": "تأكيد الرفض",
      "common.reject_modal_title": "رفض الطلب",
      "common.reject_reason_label": "اختر سبب الرفض",
      "common.reject_reason_ph": "-- اختر السبب من القائمة --",
      "common.reject_other_label": "يرجى توضيح السبب",
      "common.reject_other_ph": "اكتب توضيحاً واضحاً...",
      "common.reject_err_select": "يرجى اختيار سبب الرفض من القائمة.",
      "common.reject_err_other": "يرجى كتابة التوضيح عند اختيار (سبب آخر).",
      "common.confirm_delete_opp": "هل تريد حذف فرصة التدريب هذه من وضع المعاينة؟",

      "status.approved": "مقبول",
      "status.pending": "قيد الانتظار",
      "status.rejected": "مرفوض",
      "status.submitted": "تم التسليم",
      "status.reviewed": "تمت المراجعة",
      "status.open": "مفتوحة",
      "status.closed": "مغلقة",

      "city.amman": "عمّان",
      "city.zarqa": "الزرقاء",
      "city.irbid": "إربد",
      "city.aqaba": "العقبة",

      "spec.ai": "الذكاء الاصطناعي",
      "spec.cyber": "الأمن السيبراني",
      "spec.se": "هندسة البرمجيات",
      "spec.cs": "علم الحاسوب",
      "spec.ds": "علم البيانات",
      "spec.networks": "الشبكات",

      "mode.onsite": "حضوري",
      "mode.hybrid": "مدمج",
      "mode.remote": "عن بُعد",

      "msg.conversations": "المحادثات",
      "msg.placeholder": "اكتب رسالتك هنا...",
      "msg.attach": "إرفاق ملف أو صورة",
      "msg.send": "إرسال",
      "msg.remove": "إزالة المرفق",
      "msg.sent_note": "محفوظ بالمعاينة",
      "msg.attachment_only": "مرفق",

      "reason.gpa_not_met": "المعدل أو المتطلبات الأكاديمية غير مستوفاة",
      "reason.unrelated_major": "الفرصة لا تتوافق مع تخصص الطالب",
      "reason.incomplete_docs": "ملفات أو اتفاقية التدريب ناقصة أو غير موقّعة",
      "reason.unapproved_company": "بيانات الشركة غير موثّقة أو غير معتمدة بعد",
      "reason.missing_hours": "الساعات المعتمدة المطلوبة غير مكتملة",
      "reason.skills_mismatch": "المهارات التقنية المطلوبة غير متوفرة حالياً",
      "reason.capacity_full": "اكتملت مقاعد التدريب المتاحة",
      "reason.major_mismatch": "التخصص غير متوافق مع طبيعة الدور",
      "reason.schedule_conflict": "أوقات التفرّغ لا تتوافق مع جدول التدريب",
      "reason.incomplete_cv": "السيرة الذاتية مفقودة أو بيانات الطلب غير مكتملة",
      "reason.other": "سبب آخر (يرجى التوضيح)"
    }
  };

  function registerDict(enExtra, arExtra) {
    Object.assign(DICT.en, enExtra || {});
    Object.assign(DICT.ar, arExtra || {});
  }

  function getLang() {
    return localStorage.getItem(LANG_KEY) === "ar" ? "ar" : "en";
  }

  function t(key) {
    var lang = getLang();
    return (DICT[lang] && DICT[lang][key]) || DICT.en[key] || key;
  }

  function pickText(obj, lang) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    if (obj.raw != null && obj.raw !== "") return obj.raw;
    return obj[lang || getLang()] || obj.en || obj.ar || "";
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function todayIso() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }

  function loadSession(key, fallback) {
    try {
      var raw = sessionStorage.getItem(key);
      return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(fallback));
    } catch (e) {
      return JSON.parse(JSON.stringify(fallback));
    }
  }

  function saveSession(key, value) {
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // Ignore quota errors in preview mode
    }
  }

  function applyLang(lang) {
    var target = lang === "ar" ? "ar" : "en";
    localStorage.setItem(LANG_KEY, target);

    document.documentElement.lang = target;
    document.documentElement.dir = target === "ar" ? "rtl" : "ltr";

    var bsLink = document.getElementById("bootstrap-css");
    var desired = target === "ar" ? BS_RTL : BS_LTR;
    if (bsLink && bsLink.getAttribute("href") !== desired) {
      bsLink.setAttribute("href", desired);
    }

    var titleKey = document.body.getAttribute("data-r-title");
    if (titleKey) document.title = t(titleKey);

    document.querySelectorAll("[data-r-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-r-i18n"));
    });

    document.querySelectorAll("[data-r-ph]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-r-ph")));
    });

    document.querySelectorAll("[data-r-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-r-aria")));
    });

    document.querySelectorAll("[data-r-title-attr]").forEach(function (el) {
      el.setAttribute("title", t(el.getAttribute("data-r-title-attr")));
    });

    document.dispatchEvent(new CustomEvent("unitrain:rlang", { detail: { lang: target } }));
  }

  function statusBadge(status) {
    var extraCls = "badge-status-" + status;
    if (status === "open") extraCls = "badge-status-approved";
    if (status === "closed") extraCls = "bg-secondary-subtle text-secondary border border-secondary-subtle";
    return '<span class="badge rounded-pill ' + extraCls + '">' + escapeHtml(t("status." + status)) + "</span>";
  }

  function renderReasonLine(reasonKey, customNote) {
    if (!reasonKey) return "";
    var text = reasonKey === "other"
      ? (customNote || t("reason.other"))
      : t("reason." + reasonKey);
    return (
      '<div class="small mt-2 px-2 py-1 rounded bg-danger-subtle text-danger border border-danger-subtle">' +
        '<strong>' + escapeHtml(t("common.reason_prefix")) + ':</strong> ' + escapeHtml(text) +
      "</div>"
    );
  }

  function clearPreviewSession() {
    try {
      Object.keys(sessionStorage).forEach(function (k) {
        if (k.indexOf("unitrain_") === 0) sessionStorage.removeItem(k);
      });
    } catch (e) {
      // Ignore storage errors
    }
  }

  function bindSignOut() {
    document.querySelectorAll('[data-r-i18n="common.signout"]').forEach(function (el) {
      var link = el.closest("a");
      if (link && !link.dataset.signoutBound) {
        link.dataset.signoutBound = "1";
        link.addEventListener("click", clearPreviewSession);
      }
    });
  }

  function initShell() {
    applyLang(getLang());
    bindSignOut();

    document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLang(getLang() === "en" ? "ar" : "en");
      });
    });

    var sidebar = document.getElementById("dashboardSidebar");
    var backdrop = document.getElementById("sidebarBackdrop");
    if (sidebar && backdrop) {
      document.querySelectorAll("[data-sidebar-toggle]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var open = !sidebar.classList.contains("open");
          sidebar.classList.toggle("open", open);
          backdrop.classList.toggle("show", open);
        });
      });
      backdrop.addEventListener("click", function () {
        sidebar.classList.remove("open");
        backdrop.classList.remove("show");
      });
    }
  }

  function createRejectController(opts) {
    var modalEl = document.getElementById(opts.modalId);
    if (!modalEl) return null;

    var modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    var form = document.getElementById(opts.formId);
    var selectEl = document.getElementById(opts.selectId);
    var otherWrap = document.getElementById(opts.otherWrapId);
    var otherInput = document.getElementById(opts.otherInputId);
    var targetLabel = document.getElementById(opts.targetLabelId);
    var errSelect = document.getElementById(opts.errorSelectId);
    var errOther = document.getElementById(opts.errorOtherId);
    var activeTargetId = null;

    function fillOptions() {
      var prev = selectEl.value;
      selectEl.innerHTML =
        '<option value="">' + escapeHtml(t("common.reject_reason_ph")) + "</option>" +
        opts.reasons.map(function (rk) {
          return '<option value="' + escapeHtml(rk) + '">' + escapeHtml(t("reason." + rk)) + "</option>";
        }).join("");
      selectEl.value = prev;
    }

    function clearErrors() {
      selectEl.classList.remove("is-invalid");
      otherInput.classList.remove("is-invalid");
      errSelect.classList.add("d-none");
      errOther.classList.add("d-none");
    }

    function syncOtherVisibility() {
      var isOther = selectEl.value === "other";
      otherWrap.classList.toggle("d-none", !isOther);
      if (!isOther) {
        otherInput.value = "";
        otherInput.classList.remove("is-invalid");
        errOther.classList.add("d-none");
      }
    }

    selectEl.addEventListener("change", function () {
      clearErrors();
      syncOtherVisibility();
    });

    otherInput.addEventListener("input", function () {
      otherInput.classList.remove("is-invalid");
      errOther.classList.add("d-none");
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearErrors();

      var reasonKey = selectEl.value;
      if (!reasonKey) {
        selectEl.classList.add("is-invalid");
        errSelect.classList.remove("d-none");
        return;
      }

      var customNote = "";
      if (reasonKey === "other") {
        customNote = otherInput.value.trim();
        if (!customNote) {
          otherInput.classList.add("is-invalid");
          errOther.classList.remove("d-none");
          return;
        }
      }

      if (activeTargetId != null) {
        opts.onConfirm(activeTargetId, reasonKey, customNote);
      }
      modal.hide();
    });

    fillOptions();
    document.addEventListener("unitrain:rlang", fillOptions);

    return {
      open: function (targetId, labelText) {
        activeTargetId = targetId;
        targetLabel.textContent = labelText || "";
        fillOptions();
        selectEl.value = "";
        otherInput.value = "";
        clearErrors();
        syncOtherVisibility();
        modal.show();
      }
    };
  }

  function initChat(opts) {
    var listEl = document.getElementById(opts.listId);
    if (!listEl) return;

    var headerAvatar = document.getElementById(opts.headerAvatarId);
    var headerName = document.getElementById(opts.headerNameId);
    var headerRole = document.getElementById(opts.headerRoleId);
    var msgsEl = document.getElementById(opts.messagesId);
    var form = document.getElementById(opts.formId);
    var input = document.getElementById(opts.inputId);
    var fileInput = document.getElementById(opts.fileInputId);
    var previewWrap = document.getElementById(opts.previewWrapId);
    var previewName = document.getElementById(opts.previewNameId);
    var clearBtn = document.getElementById(opts.clearBtnId);

    var conversations = loadSession(opts.storageKey, opts.defaultConversations);
    var activeId = conversations[0] ? conversations[0].id : null;
    var pendingFile = null;

    function clearPending() {
      pendingFile = null;
      fileInput.value = "";
      previewWrap.classList.add("d-none");
      previewName.textContent = "";
    }

    function renderConversations() {
      var lang = getLang();
      listEl.innerHTML = conversations.map(function (c) {
        var last = c.messages[c.messages.length - 1];
        var snippet = "";
        if (last) {
          snippet = pickText(last.text, lang);
          if (!snippet && last.attachment) {
            snippet = t("msg.attachment_only") + ": " + last.attachment.name;
          }
        }
        return (
          '<button type="button" class="conversation-item d-flex align-items-center gap-3 ' + (c.id === activeId ? "active" : "") + '" data-conv-id="' + escapeHtml(c.id) + '">' +
            '<span class="avatar-circle">' + escapeHtml(c.initials) + "</span>" +
            '<span class="flex-grow-1 min-w-0">' +
              '<span class="d-flex justify-content-between align-items-center gap-2">' +
                '<span class="fw-bold small text-truncate">' + escapeHtml(pickText(c.name, lang)) + "</span>" +
                (c.unread > 0 ? '<span class="badge rounded-pill bg-primary">' + c.unread + "</span>" : "") +
              "</span>" +
              '<span class="d-block small text-secondary text-truncate">' + escapeHtml(t(c.roleKey)) + "</span>" +
              '<span class="d-block small text-muted text-truncate">' + escapeHtml(snippet) + "</span>" +
            "</span>" +
          "</button>"
        );
      }).join("");

      listEl.querySelectorAll("[data-conv-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          activeId = btn.getAttribute("data-conv-id");
          var conv = conversations.find(function (x) { return x.id === activeId; });
          if (conv && conv.unread > 0) {
            conv.unread = 0;
            saveSession(opts.storageKey, conversations);
          }
          render();
        });
      });
    }

    function renderThread() {
      var lang = getLang();
      var conv = conversations.find(function (x) { return x.id === activeId; });
      if (!conv) return;

      headerAvatar.textContent = conv.initials;
      headerName.textContent = pickText(conv.name, lang);
      headerRole.textContent = t(conv.roleKey);

      msgsEl.innerHTML = "";
      conv.messages.forEach(function (m) {
        var bubble = document.createElement("div");
        bubble.className = "msg-bubble " + (m.dir === "out" ? "msg-outgoing" : "msg-incoming");

        var textVal = pickText(m.text, lang);
        if (textVal) {
          var p = document.createElement("div");
          p.textContent = textVal;
          bubble.appendChild(p);
        }

        if (m.attachment) {
          if (m.attachment.type === "image" && m.attachment.dataUrl) {
            var img = document.createElement("img");
            img.src = m.attachment.dataUrl;
            img.alt = m.attachment.name;
            img.className = "chat-img-preview";
            bubble.appendChild(img);
          }
          var chip = document.createElement("div");
          chip.className = "attachment-chip";
          var icon = document.createElement("i");
          icon.className = m.attachment.type === "image" ? "bi bi-image" : "bi bi-file-earmark-text";
          var fname = document.createElement("span");
          fname.textContent = m.attachment.name;
          chip.appendChild(icon);
          chip.appendChild(fname);
          bubble.appendChild(chip);
        }

        var meta = document.createElement("div");
        meta.className = "msg-meta";
        meta.textContent = m.time;
        bubble.appendChild(meta);
        msgsEl.appendChild(bubble);
      });

      msgsEl.scrollTop = msgsEl.scrollHeight;
    }

    function render() {
      renderConversations();
      renderThread();
    }

    function pushMessage(textVal, att) {
      var conv = conversations.find(function (x) { return x.id === activeId; });
      if (!conv) return;

      var now = new Date();
      var hh = String(now.getHours()).padStart(2, "0");
      var mm = String(now.getMinutes()).padStart(2, "0");

      conv.messages.push({
        dir: "out",
        time: hh + ":" + mm + " · " + t("msg.sent_note"),
        text: { raw: textVal },
        attachment: att
      });

      saveSession(opts.storageKey, conversations);
      input.value = "";
      clearPending();
      render();
    }

    fileInput.addEventListener("change", function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) {
        clearPending();
        return;
      }
      pendingFile = file;
      previewName.textContent = file.name;
      previewWrap.classList.remove("d-none");
    });

    clearBtn.addEventListener("click", clearPending);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var txt = input.value.trim();
      if (!txt && !pendingFile) return;

      if (pendingFile) {
        var isImg = pendingFile.type.indexOf("image/") === 0;
        var attName = pendingFile.name;
        if (isImg && pendingFile.size <= 350 * 1024) {
          var reader = new FileReader();
          reader.onload = function () {
            pushMessage(txt, { name: attName, type: "image", dataUrl: reader.result });
          };
          reader.readAsDataURL(pendingFile);
          return;
        }
        pushMessage(txt, { name: attName, type: isImg ? "image" : "file", dataUrl: "" });
        return;
      }

      pushMessage(txt, null);
    });

    render();
    document.addEventListener("unitrain:rlang", render);
  }

  window.UniTrainRole = {
    LANG_KEY: LANG_KEY,
    registerDict: registerDict,
    getLang: getLang,
    t: t,
    pickText: pickText,
    escapeHtml: escapeHtml,
    todayIso: todayIso,
    loadSession: loadSession,
    saveSession: saveSession,
    applyLang: applyLang,
    statusBadge: statusBadge,
    renderReasonLine: renderReasonLine,
    initShell: initShell,
    createRejectController: createRejectController,
    initChat: initChat
  };
})();