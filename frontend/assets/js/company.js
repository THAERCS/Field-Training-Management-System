(function () {
  var U = window.UniTrainRole;
  if (!U) return;

  var OPP_KEY = "unitrain_co_opps";
  var APP_KEY = "unitrain_co_applicants";
  var MSG_KEY = "unitrain_co_messages";

  var CO_REASONS = [
    "skills_mismatch",
    "capacity_full",
    "major_mismatch",
    "schedule_conflict",
    "incomplete_cv",
    "other"
  ];

  U.registerDict(
    {
      "co.badge": "Company Portal",
      "co.user.name": "Nour Al-Hasan",
      "co.user.meta": "Sample Cloud Solutions · Zarqa",
      "co.nav.dashboard": "Overview",
      "co.nav.opportunities": "My Opportunities",
      "co.nav.applicants": "Applicants",
      "co.nav.messages": "Messages & Files",

      "co.title.dashboard": "Company Dashboard — UniTrain",
      "co.title.opportunities": "My Opportunities — UniTrain",
      "co.title.applicants": "Applicants — UniTrain",
      "co.title.messages": "Messages & Files — UniTrain",

      "co.dash.heading": "Company Overview",
      "co.dash.sub": "Manage posted training opportunities, review applicants, and message trainees.",
      "co.kpi.opps": "Open Opportunities",
      "co.kpi.apps": "Total Applicants",
      "co.kpi.pending": "Pending Review",
      "co.kpi.unread": "Unread Messages",
      "co.dash.recent": "Recent Applicants",

      "co.opp.heading": "My Training Opportunities",
      "co.opp.sub": "Add, edit, close, or remove your posted internships.",
      "co.opp.add_btn": "Add Opportunity",
      "co.opp.edit_title": "Edit Opportunity",
      "co.opp.field_title": "Opportunity Title",
      "co.opp.field_title_ph": "e.g., Backend .NET Developer Intern",
      "co.opp.field_mode": "Work Mode",
      "co.opp.field_duration": "Duration (Weeks)",
      "co.opp.field_desc": "Short Description",
      "co.opp.field_desc_ph": "Describe the skills and tasks trainees will work on...",
      "co.opp.err_required": "Please enter both a title and a description.",
      "co.opp.toast_saved": "Opportunity saved in preview mode.",
      "co.opp.toast_deleted": "Opportunity removed from preview mode.",
      "co.opp.weeks": "Weeks",
      "co.opp.applicants_count": "Applicants",

      "co.app.heading": "Internship Applicants",
      "co.app.sub": "Review applying students and accept or reject them with a clear reason.",
      "co.app.filter_opp": "Opportunity",
      "co.app.toast": "Applicant status updated in preview mode.",
      "co.app.cv": "CV File",

      "co.msg.heading": "Messages & Attachments",
      "co.msg.sub": "Coordinate directly with interns and university supervisors.",

      "role.student": "Student / Intern",
      "role.university": "University Supervisor"
    },
    {
      "co.badge": "بوابة الشركة",
      "co.user.name": "نور الحسن",
      "co.user.meta": "حلول السحابة (نموذج) · الزرقاء",
      "co.nav.dashboard": "نظرة عامة",
      "co.nav.opportunities": "فرص التدريب",
      "co.nav.applicants": "المتقدمون",
      "co.nav.messages": "الرسائل والملفات",

      "co.title.dashboard": "لوحة الشركة — UniTrain",
      "co.title.opportunities": "فرص التدريب — UniTrain",
      "co.title.applicants": "المتقدمون — UniTrain",
      "co.title.messages": "الرسائل والملفات — UniTrain",

      "co.dash.heading": "نظرة عامة للشركة",
      "co.dash.sub": "إدارة فرص التدريب المنشورة ومراجعة المتقدمين والتواصل مع المتدربين.",
      "co.kpi.opps": "الفرص المفتوحة",
      "co.kpi.apps": "إجمالي المتقدمين",
      "co.kpi.pending": "طلبات قيد المراجعة",
      "co.kpi.unread": "رسائل غير مقروءة",
      "co.dash.recent": "أحدث المتقدمين",

      "co.opp.heading": "فرص التدريب المنشورة",
      "co.opp.sub": "أضف أو عدّل أو أغلق أو احذف فرص التدريب الخاصة بشركتك.",
      "co.opp.add_btn": "إضافة فرصة",
      "co.opp.edit_title": "تعديل فرصة التدريب",
      "co.opp.field_title": "مسمّى الفرصة",
      "co.opp.field_title_ph": "مثال: متدرب تطوير Backend .NET",
      "co.opp.field_mode": "نمط الدوام",
      "co.opp.field_duration": "المدة (بالأسابيع)",
      "co.opp.field_desc": "وصف مختصر",
      "co.opp.field_desc_ph": "اذكر المهارات والمهام التي سيتدرّب عليها الطالب...",
      "co.opp.err_required": "يرجى إدخال عنوان الفرصة والوصف.",
      "co.opp.toast_saved": "تم حفظ فرصة التدريب في وضع المعاينة.",
      "co.opp.toast_deleted": "تم حذف فرصة التدريب من وضع المعاينة.",
      "co.opp.weeks": "أسابيع",
      "co.opp.applicants_count": "المتقدمون",

      "co.app.heading": "المتقدمون للتدريب",
      "co.app.sub": "راجع طلبات الطلاب واقبلهم أو ارفضهم مع تحديد السبب.",
      "co.app.filter_opp": "الفرصة",
      "co.app.toast": "تم تحديث حالة المتقدم في وضع المعاينة.",
      "co.app.cv": "السيرة الذاتية",

      "co.msg.heading": "الرسائل والمرفقات",
      "co.msg.sub": "تواصل مباشرة مع المتدربين والمشرف الجامعي مع إرفاق الملفات والصور.",

      "role.student": "طالب / متدرب",
      "role.university": "مشرف جامعي"
    }
  );

  var DEFAULT_CO_OPPS = [
    {
      id: "co-opp-1",
      title: { en: "Full Stack Web Developer Intern", ar: "متدرب تطوير ويب Full Stack" },
      city: "zarqa",
      spec: "se",
      mode: "onsite",
      duration: "10",
      status: "open",
      desc: {
        en: "Build responsive Bootstrap interfaces and REST APIs using C#, ASP.NET Core, and SQL Server.",
        ar: "تطوير واجهات Bootstrap متجاوبة ونقاط REST API باستخدام C# وASP.NET Core وSQL Server."
      }
    },
    {
      id: "co-opp-2",
      title: { en: "AI & Data Automation Intern", ar: "متدرب ذكاء اصطناعي وأتمتة بيانات" },
      city: "amman",
      spec: "ai",
      mode: "hybrid",
      duration: "8",
      status: "open",
      desc: {
        en: "Assist with Python scripts, prompt evaluation, and data cleaning pipelines.",
        ar: "المساعدة في سكربتات Python وتقييم النماذج وتنظيف البيانات."
      }
    },
    {
      id: "co-opp-3",
      title: { en: "SOC & Security Support Intern", ar: "متدرب دعم أمن سيبراني" },
      city: "zarqa",
      spec: "cyber",
      mode: "onsite",
      duration: "8",
      status: "closed",
      desc: {
        en: "Monitor security logs and assist with endpoint hardening checklists.",
        ar: "مراقبة سجلات الأمان والمساعدة في قوائم تحصين الأنظمة."
      }
    }
  ];

  var DEFAULT_APPLICANTS = [
    {
      id: "app-1",
      oppId: "co-opp-1",
      studentName: { en: "Omar Khaled", ar: "عمر خالد" },
      spec: "cs",
      city: "zarqa",
      gpa: "3.25",
      date: "2026-12-20",
      cvFile: "Omar_Khaled_CV.pdf",
      status: "approved",
      rejectReasonKey: "",
      rejectCustomNote: ""
    },
    {
      id: "app-2",
      oppId: "co-opp-1",
      studentName: { en: "Rami Odeh", ar: "رامي عودة" },
      spec: "se",
      city: "amman",
      gpa: "3.05",
      date: "2026-12-21",
      cvFile: "Rami_Odeh_CV.pdf",
      status: "pending",
      rejectReasonKey: "",
      rejectCustomNote: ""
    },
    {
      id: "app-3",
      oppId: "co-opp-2",
      studentName: { en: "Sama Al-Zoubi", ar: "سما الزعبي" },
      spec: "ds",
      city: "amman",
      gpa: "3.58",
      date: "2026-12-22",
      cvFile: "Sama_CV_2026.pdf",
      status: "pending",
      rejectReasonKey: "",
      rejectCustomNote: ""
    },
    {
      id: "app-4",
      oppId: "co-opp-3",
      studentName: { en: "Fares Majed", ar: "فارس ماجد" },
      spec: "networks",
      city: "irbid",
      gpa: "2.72",
      date: "2026-12-15",
      cvFile: "Fares_CV.pdf",
      status: "rejected",
      rejectReasonKey: "capacity_full",
      rejectCustomNote: ""
    }
  ];

  var DEFAULT_CO_CONVS = [
    {
      id: "co-c1",
      initials: "OK",
      name: { en: "Omar Khaled", ar: "عمر خالد" },
      roleKey: "role.student",
      unread: 1,
      messages: [
        {
          dir: "in",
          time: "09:30 AM",
          text: {
            en: "Hello Eng. Nour, should I install SQL Server Express before Sunday?",
            ar: "مرحباً م. نور، هل أثبّت SQL Server Express قبل يوم الأحد؟"
          }
        }
      ]
    },
    {
      id: "co-c2",
      initials: "RM",
      name: { en: "Dr. Rami Mansour", ar: "د. رامي منصور" },
      roleKey: "role.university",
      unread: 0,
      messages: [
        {
          dir: "out",
          time: "Yesterday",
          text: {
            en: "We accepted Omar Khaled for the Full Stack track and sent him the setup task.",
            ar: "قبلنا الطالب عمر خالد بمسار Full Stack وأرسلنا له مهمة تجهيز البيئة."
          }
        }
      ]
    }
  ];

  function getOppTitle(opps, oppId, lang) {
    var o = opps.find(function (x) { return x.id === oppId; });
    return o ? U.pickText(o.title, lang) : "—";
  }

  function initDashboard() {
    var tbody = document.getElementById("coRecentApplicants");
    if (!tbody) return;

    function render() {
      var lang = U.getLang();
      var opps = U.loadSession(OPP_KEY, DEFAULT_CO_OPPS);
      var apps = U.loadSession(APP_KEY, DEFAULT_APPLICANTS);
      var convs = U.loadSession(MSG_KEY, DEFAULT_CO_CONVS);

      document.getElementById("kpiCoOpps").textContent = String(opps.filter(function (o) { return o.status === "open"; }).length);
      document.getElementById("kpiCoApps").textContent = String(apps.length);
      document.getElementById("kpiCoPending").textContent = String(apps.filter(function (a) { return a.status === "pending"; }).length);
      document.getElementById("kpiCoUnread").textContent = String(convs.reduce(function (acc, c) { return acc + c.unread; }, 0));

      tbody.innerHTML = apps.map(function (a) {
        return (
          "<tr>" +
            '<td class="fw-semibold">' + U.escapeHtml(U.pickText(a.studentName, lang)) + "</td>" +
            "<td>" + U.escapeHtml(getOppTitle(opps, a.oppId, lang)) + "</td>" +
            "<td>" + U.escapeHtml(U.t("city." + a.city)) + "</td>" +
            "<td>" + U.escapeHtml(a.date) + "</td>" +
            "<td>" + U.statusBadge(a.status) + "</td>" +
          "</tr>"
        );
      }).join("");
    }

    render();
    document.addEventListener("unitrain:rlang", render);
  }

  function initOpportunities() {
    var listEl = document.getElementById("coOppsList");
    if (!listEl) return;

    var cityFilter = document.getElementById("coOppCityFilter");
    var specFilter = document.getElementById("coOppSpecFilter");
    var statusFilter = document.getElementById("coOppStatusFilter");
    var addBtn = document.getElementById("coAddOppBtn");
    var toastEl = document.getElementById("coOppToast");
    var toastMsg = document.getElementById("coOppToastMsg");

    var modalEl = document.getElementById("oppModal");
    var modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    var form = document.getElementById("oppForm");
    var errEl = document.getElementById("oppErr");

    function showToast(key) {
      toastMsg.setAttribute("data-r-i18n", key);
      toastMsg.textContent = U.t(key);
      toastEl.classList.remove("d-none");
    }

    function render() {
      var lang = U.getLang();
      var opps = U.loadSession(OPP_KEY, DEFAULT_CO_OPPS);
      var apps = U.loadSession(APP_KEY, DEFAULT_APPLICANTS);
      var cVal = cityFilter.value;
      var spVal = specFilter.value;
      var stVal = statusFilter.value;

      var filtered = opps.filter(function (o) {
        if (cVal !== "all" && o.city !== cVal) return false;
        if (spVal !== "all" && o.spec !== spVal) return false;
        if (stVal !== "all" && o.status !== stVal) return false;
        return true;
      });

      if (filtered.length === 0) {
        listEl.innerHTML = '<div class="col-12"><div class="panel-card p-5 text-center text-secondary">' + U.escapeHtml(U.t("common.no_results")) + "</div></div>";
        return;
      }

      listEl.innerHTML = filtered.map(function (o) {
        var count = apps.filter(function (a) { return a.oppId === o.id; }).length;
        return (
          '<div class="col-md-6 col-xl-4">' +
            '<div class="panel-card p-4 h-100 d-flex flex-column">' +
              '<div class="d-flex justify-content-between align-items-center gap-2 mb-3">' +
                '<span class="tag-pill">' + U.escapeHtml(U.t("spec." + o.spec)) + "</span>" +
                U.statusBadge(o.status) +
              "</div>" +
              '<h2 class="h6 fw-bold mb-2">' + U.escapeHtml(U.pickText(o.title, lang)) + "</h2>" +
              '<div class="d-flex flex-wrap gap-3 small text-secondary mb-3">' +
                '<span><i class="bi bi-geo-alt me-1"></i>' + U.escapeHtml(U.t("city." + o.city)) + "</span>" +
                '<span><i class="bi bi-laptop me-1"></i>' + U.escapeHtml(U.t("mode." + o.mode)) + "</span>" +
                '<span><i class="bi bi-clock me-1"></i>' + U.escapeHtml(o.duration + " " + U.t("co.opp.weeks")) + "</span>" +
              "</div>" +
              '<p class="small text-secondary mb-3">' + U.escapeHtml(U.pickText(o.desc, lang)) + "</p>" +
              '<div class="small fw-semibold text-primary mb-3"><i class="bi bi-people me-1"></i>' + U.escapeHtml(U.t("co.opp.applicants_count")) + ": " + count + "</div>" +
              '<div class="d-flex flex-wrap gap-2 mt-auto">' +
                '<button type="button" class="btn btn-sm btn-outline-brand" data-edit-id="' + U.escapeHtml(o.id) + '"><i class="bi bi-pencil me-1"></i>' + U.escapeHtml(U.t("common.edit")) + "</button>" +
                '<button type="button" class="btn btn-sm btn-outline-secondary" data-toggle-id="' + U.escapeHtml(o.id) + '">' + U.escapeHtml(U.t(o.status === "open" ? "common.close_opp" : "common.reopen")) + "</button>" +
                '<button type="button" class="btn btn-sm btn-outline-danger" data-del-id="' + U.escapeHtml(o.id) + '" aria-label="' + U.escapeHtml(U.t("common.delete")) + '"><i class="bi bi-trash"></i></button>' +
              "</div>" +
            "</div>" +
          "</div>"
        );
      }).join("");

      listEl.querySelectorAll("[data-edit-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var id = btn.getAttribute("data-edit-id");
          var data = U.loadSession(OPP_KEY, DEFAULT_CO_OPPS);
          var o = data.find(function (x) { return x.id === id; });
          if (!o) return;
          errEl.classList.add("d-none");
          document.getElementById("oppModalTitle").textContent = U.t("co.opp.edit_title");
          document.getElementById("oppIdHidden").value = o.id;
          document.getElementById("oppTitle").value = U.pickText(o.title, U.getLang());
          document.getElementById("oppCity").value = o.city;
          document.getElementById("oppSpec").value = o.spec;
          document.getElementById("oppMode").value = o.mode;
          document.getElementById("oppDuration").value = o.duration;
          document.getElementById("oppDesc").value = U.pickText(o.desc, U.getLang());
          modal.show();
        });
      });

      listEl.querySelectorAll("[data-toggle-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var id = btn.getAttribute("data-toggle-id");
          var data = U.loadSession(OPP_KEY, DEFAULT_CO_OPPS);
          var o = data.find(function (x) { return x.id === id; });
          if (o) {
            o.status = o.status === "open" ? "closed" : "open";
            U.saveSession(OPP_KEY, data);
            showToast("co.opp.toast_saved");
            render();
          }
        });
      });

      listEl.querySelectorAll("[data-del-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (!window.confirm(U.t("common.confirm_delete_opp"))) return;
          var id = btn.getAttribute("data-del-id");
          var data = U.loadSession(OPP_KEY, DEFAULT_CO_OPPS).filter(function (x) { return x.id !== id; });
          U.saveSession(OPP_KEY, data);
          showToast("co.opp.toast_deleted");
          render();
        });
      });
    }

    addBtn.addEventListener("click", function () {
      errEl.classList.add("d-none");
      document.getElementById("oppModalTitle").textContent = U.t("co.opp.add_btn");
      document.getElementById("oppIdHidden").value = "";
      form.reset();
      modal.show();
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var title = document.getElementById("oppTitle").value.trim();
      var desc = document.getElementById("oppDesc").value.trim();
      if (!title || !desc) {
        errEl.classList.remove("d-none");
        return;
      }
      errEl.classList.add("d-none");

      var data = U.loadSession(OPP_KEY, DEFAULT_CO_OPPS);
      var existingId = document.getElementById("oppIdHidden").value;
      var payload = {
        id: existingId || ("co-opp-" + Date.now()),
        title: { raw: title },
        city: document.getElementById("oppCity").value,
        spec: document.getElementById("oppSpec").value,
        mode: document.getElementById("oppMode").value,
        duration: document.getElementById("oppDuration").value,
        desc: { raw: desc },
        status: "open"
      };

      if (existingId) {
        var idx = data.findIndex(function (x) { return x.id === existingId; });
        if (idx !== -1) {
          payload.status = data[idx].status;
          data[idx] = payload;
        }
      } else {
        data.unshift(payload);
      }

      U.saveSession(OPP_KEY, data);
      modal.hide();
      showToast("co.opp.toast_saved");
      render();
    });

    cityFilter.addEventListener("change", render);
    specFilter.addEventListener("change", render);
    statusFilter.addEventListener("change", render);
    render();
    document.addEventListener("unitrain:rlang", render);
  }

  function initApplicants() {
    var listEl = document.getElementById("coApplicantsList");
    if (!listEl) return;

    var statusFilter = document.getElementById("coAppStatusFilter");
    var oppFilter = document.getElementById("coAppOppFilter");
    var resetBtn = document.getElementById("coAppResetBtn");
    var toastEl = document.getElementById("coAppToast");

    function fillOppFilter() {
      var prev = oppFilter.value || "all";
      var lang = U.getLang();
      var opps = U.loadSession(OPP_KEY, DEFAULT_CO_OPPS);
      oppFilter.innerHTML =
        '<option value="all">' + U.escapeHtml(U.t("common.all")) + "</option>" +
        opps.map(function (o) {
          return '<option value="' + U.escapeHtml(o.id) + '">' + U.escapeHtml(U.pickText(o.title, lang)) + "</option>";
        }).join("");
      oppFilter.value = prev;
    }

    var rejectCtrl = U.createRejectController({
      modalId: "rejectModal",
      formId: "rejectForm",
      selectId: "rejectReasonSelect",
      otherWrapId: "rejectOtherWrap",
      otherInputId: "rejectOtherInput",
      targetLabelId: "rejectTargetLabel",
      errorSelectId: "rejectErrSelect",
      errorOtherId: "rejectErrOther",
      reasons: CO_REASONS,
      onConfirm: function (appId, reasonKey, customNote) {
        var apps = U.loadSession(APP_KEY, DEFAULT_APPLICANTS);
        var a = apps.find(function (x) { return x.id === appId; });
        if (a) {
          a.status = "rejected";
          a.rejectReasonKey = reasonKey;
          a.rejectCustomNote = customNote;
          U.saveSession(APP_KEY, apps);
          toastEl.classList.remove("d-none");
          render();
        }
      }
    });

    function render() {
      var lang = U.getLang();
      var opps = U.loadSession(OPP_KEY, DEFAULT_CO_OPPS);
      var apps = U.loadSession(APP_KEY, DEFAULT_APPLICANTS);
      var st = statusFilter.value;
      var oVal = oppFilter.value;

      var filtered = apps.filter(function (a) {
        if (st !== "all" && a.status !== st) return false;
        if (oVal !== "all" && a.oppId !== oVal) return false;
        return true;
      });

      if (filtered.length === 0) {
        listEl.innerHTML = '<div class="col-12"><div class="panel-card p-5 text-center text-secondary">' + U.escapeHtml(U.t("common.no_results")) + "</div></div>";
        return;
      }

      listEl.innerHTML = filtered.map(function (a) {
        var actions = a.status === "pending"
          ? '<div class="d-flex flex-wrap gap-2 mt-3">' +
              '<button type="button" class="btn btn-sm btn-success" data-accept-id="' + U.escapeHtml(a.id) + '"><i class="bi bi-check2-circle me-1"></i>' + U.escapeHtml(U.t("common.accept")) + "</button>" +
              '<button type="button" class="btn btn-sm btn-outline-danger" data-reject-id="' + U.escapeHtml(a.id) + '"><i class="bi bi-x-circle me-1"></i>' + U.escapeHtml(U.t("common.reject")) + "</button>" +
            "</div>"
          : "";

        return (
          '<div class="col-lg-6">' +
            '<div class="panel-card p-4 h-100 d-flex flex-column">' +
              '<div class="d-flex justify-content-between align-items-start gap-2 mb-2">' +
                '<div>' +
                  '<h2 class="h6 fw-bold mb-0">' + U.escapeHtml(U.pickText(a.studentName, lang)) + "</h2>" +
                  '<div class="small text-secondary">' + U.escapeHtml(U.t("common.gpa")) + ": " + U.escapeHtml(a.gpa) + " · " + U.escapeHtml(a.date) + "</div>" +
                "</div>" +
                U.statusBadge(a.status) +
              "</div>" +
              '<div class="d-flex flex-wrap gap-2 mb-3">' +
                '<span class="tag-pill">' + U.escapeHtml(U.t("spec." + a.spec)) + "</span>" +
                '<span class="badge sample-badge"><i class="bi bi-geo-alt me-1"></i>' + U.escapeHtml(U.t("city." + a.city)) + "</span>" +
              "</div>" +
              '<div class="small text-secondary mb-1"><strong>' + U.escapeHtml(U.t("co.app.filter_opp")) + ":</strong> " + U.escapeHtml(getOppTitle(opps, a.oppId, lang)) + "</div>" +
              '<div class="small text-primary fw-semibold"><i class="bi bi-file-earmark-pdf me-1"></i>' + U.escapeHtml(U.t("co.app.cv")) + ": " + U.escapeHtml(a.cvFile) + "</div>" +
              (a.status === "rejected" ? U.renderReasonLine(a.rejectReasonKey, a.rejectCustomNote) : "") +
              actions +
            "</div>" +
          "</div>"
        );
      }).join("");

      listEl.querySelectorAll("[data-accept-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var id = btn.getAttribute("data-accept-id");
          var data = U.loadSession(APP_KEY, DEFAULT_APPLICANTS);
          var a = data.find(function (x) { return x.id === id; });
          if (a) {
            a.status = "approved";
            a.rejectReasonKey = "";
            a.rejectCustomNote = "";
            U.saveSession(APP_KEY, data);
            toastEl.classList.remove("d-none");
            render();
          }
        });
      });

      listEl.querySelectorAll("[data-reject-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var id = btn.getAttribute("data-reject-id");
          var data = U.loadSession(APP_KEY, DEFAULT_APPLICANTS);
          var a = data.find(function (x) { return x.id === id; });
          if (a && rejectCtrl) {
            rejectCtrl.open(id, U.pickText(a.studentName, U.getLang()) + " — " + getOppTitle(U.loadSession(OPP_KEY, DEFAULT_CO_OPPS), a.oppId, U.getLang()));
          }
        });
      });
    }

    fillOppFilter();
    statusFilter.addEventListener("change", render);
    oppFilter.addEventListener("change", render);
    resetBtn.addEventListener("click", function () {
      statusFilter.value = "all";
      oppFilter.value = "all";
      render();
    });

    render();
    document.addEventListener("unitrain:rlang", function () {
      fillOppFilter();
      render();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    U.initShell();
    initDashboard();
    initOpportunities();
    initApplicants();
    U.initChat({
      storageKey: MSG_KEY,
      defaultConversations: DEFAULT_CO_CONVS,
      listId: "conversationList",
      headerAvatarId: "chatHeaderAvatar",
      headerNameId: "chatHeaderName",
      headerRoleId: "chatHeaderRole",
      messagesId: "chatMessages",
      formId: "chatForm",
      inputId: "chatInput",
      fileInputId: "chatFileInput",
      previewWrapId: "chatAttachmentPreview",
      previewNameId: "chatAttachmentName",
      clearBtnId: "chatClearAttachment"
    });
  });
})();