(function () {
  var U = window.UniTrainRole;
  if (!U) return;

  var REQ_KEY = "unitrain_sup_requests";
  var REP_KEY = "unitrain_sup_reports";
  var MSG_KEY = "unitrain_sup_messages";

  var SUP_REASONS = [
    "gpa_not_met",
    "unrelated_major",
    "incomplete_docs",
    "unapproved_company",
    "missing_hours",
    "other"
  ];

  U.registerDict(
    {
      "sup.badge": "University Supervisor",
      "sup.user.name": "Dr. Rami Mansour",
      "sup.user.meta": "Faculty of IT · Software Engineering Dept.",
      "sup.nav.dashboard": "Overview",
      "sup.nav.requests": "Placement Requests",
      "sup.nav.reports": "Student Reports",
      "sup.nav.messages": "Messages & Files",

      "sup.title.dashboard": "Supervisor Dashboard — UniTrain",
      "sup.title.requests": "Placement Requests — UniTrain",
      "sup.title.reports": "Student Reports — UniTrain",
      "sup.title.messages": "Messages & Files — UniTrain",

      "sup.dash.heading": "Supervisor Overview",
      "sup.dash.sub": "Approve student placements, review submitted reports, and coordinate with companies.",
      "sup.kpi.pending": "Pending Requests",
      "sup.kpi.approved": "Approved Placements",
      "sup.kpi.reports": "Reports to Review",
      "sup.kpi.unread": "Unread Messages",
      "sup.dash.recent": "Recent Placement Requests",

      "sup.req.heading": "Student Placement Requests",
      "sup.req.sub": "Verify company details and approve or reject placement requests with a documented reason.",
      "sup.req.toast": "Request status updated in preview mode.",
      "sup.req.position": "Position",

      "sup.rep.heading": "Student Reports & Submissions",
      "sup.rep.sub": "Review submitted weekly reports and add academic feedback.",
      "sup.rep.review_btn": "Review & Feedback",
      "sup.rep.edit_fb": "Update Feedback",
      "sup.rep.modal_title": "Review Student Report",
      "sup.rep.fb_label": "Supervisor Feedback (Optional)",
      "sup.rep.fb_ph": "Add brief comments or next steps...",
      "sup.rep.mark_reviewed": "Mark as Reviewed",
      "sup.rep.feedback_prefix": "Feedback",
      "sup.rep.toast": "Report marked as reviewed in preview mode.",

      "sup.msg.heading": "Messages & Attachments",
      "sup.msg.sub": "Communicate with your assigned students and company supervisors.",

      "role.student": "Student",
      "role.company": "Company Supervisor"
    },
    {
      "sup.badge": "المشرف الجامعي",
      "sup.user.name": "د. رامي منصور",
      "sup.user.meta": "كلية تكنولوجيا المعلومات · قسم هندسة البرمجيات",
      "sup.nav.dashboard": "نظرة عامة",
      "sup.nav.requests": "طلبات اعتماد التدريب",
      "sup.nav.reports": "تقارير الطلاب",
      "sup.nav.messages": "الرسائل والملفات",

      "sup.title.dashboard": "لوحة المشرف الجامعي — UniTrain",
      "sup.title.requests": "طلبات اعتماد التدريب — UniTrain",
      "sup.title.reports": "تقارير الطلاب — UniTrain",
      "sup.title.messages": "الرسائل والملفات — UniTrain",

      "sup.dash.heading": "نظرة عامة للمشرف الجامعي",
      "sup.dash.sub": "اعتماد طلبات تدريب الطلاب ومراجعة التقارير والتنسيق مع الشركات.",
      "sup.kpi.pending": "طلبات بانتظار القرار",
      "sup.kpi.approved": "تدريبات معتمدة",
      "sup.kpi.reports": "تقارير بانتظار المراجعة",
      "sup.kpi.unread": "رسائل غير مقروءة",
      "sup.dash.recent": "أحدث طلبات الاعتماد",

      "sup.req.heading": "طلبات اعتماد التدريب",
      "sup.req.sub": "راجع بيانات الطلب والشركة ثم اعتمد أو ارفض الطلب مع تحديد السبب.",
      "sup.req.toast": "تم تحديث حالة الطلب في وضع المعاينة.",
      "sup.req.position": "المسمّى التدريبي",

      "sup.rep.heading": "تقارير ومسلّمات الطلاب",
      "sup.rep.sub": "راجع التقارير المرفوعة وأضف ملاحظاتك الأكاديمية.",
      "sup.rep.review_btn": "مراجعة وإضافة ملاحظة",
      "sup.rep.edit_fb": "تعديل الملاحظة",
      "sup.rep.modal_title": "مراجعة تقرير الطالب",
      "sup.rep.fb_label": "ملاحظة المشرف (اختيارية)",
      "sup.rep.fb_ph": "أضف ملاحظة مختصرة أو توجيه للخطوة القادمة...",
      "sup.rep.mark_reviewed": "اعتماد كمُراجَع",
      "sup.rep.feedback_prefix": "ملاحظة المشرف",
      "sup.rep.toast": "تم تحديث حالة التقرير إلى (تمت المراجعة).",

      "sup.msg.heading": "الرسائل والمرفقات",
      "sup.msg.sub": "تواصل مع الطلاب المشرف عليهم ومشرفي الشركات مع إرفاق الملفات والصور.",

      "role.student": "طالب",
      "role.company": "مشرف شركة"
    }
  );

  var DEFAULT_REQUESTS = [
    {
      id: "req-1",
      studentName: { en: "Omar Khaled", ar: "عمر خالد" },
      studentId: "2022104501",
      gpa: "3.25",
      spec: "cs",
      city: "zarqa",
      company: { en: "Sample Cloud Solutions", ar: "حلول السحابة (نموذج)" },
      position: { en: "Full Stack Web Developer Intern", ar: "متدرب تطوير ويب Full Stack" },
      date: "2026-12-20",
      status: "pending",
      rejectReasonKey: "",
      rejectCustomNote: ""
    },
    {
      id: "req-2",
      studentName: { en: "Lina Haddad", ar: "لينا حداد" },
      studentId: "2022103814",
      gpa: "3.68",
      spec: "ai",
      city: "amman",
      company: { en: "Sample Tech Labs", ar: "مختبرات تقنية (نموذج)" },
      position: { en: "AI & Machine Learning Intern", ar: "متدرب ذكاء اصطناعي وتعلّم آلي" },
      date: "2026-12-19",
      status: "approved",
      rejectReasonKey: "",
      rejectCustomNote: ""
    },
    {
      id: "req-3",
      studentName: { en: "Yazan Nassar", ar: "يزن نصار" },
      studentId: "2022105290",
      gpa: "2.35",
      spec: "networks",
      city: "zarqa",
      company: { en: "CoreLink Jordan (Sample)", ar: "كورلينك الأردن (نموذج)" },
      position: { en: "Network & Infrastructure Intern", ar: "متدرب شبكات وبنية تحتية" },
      date: "2026-12-18",
      status: "pending",
      rejectReasonKey: "",
      rejectCustomNote: ""
    },
    {
      id: "req-4",
      studentName: { en: "Dana Al-Masri", ar: "دانا المصري" },
      studentId: "2022102944",
      gpa: "2.90",
      spec: "se",
      city: "irbid",
      company: { en: "North Valley Tech (Sample)", ar: "تقنيات الشمال (نموذج)" },
      position: { en: "QA & Testing Intern", ar: "متدرب ضمان جودة واختبار" },
      date: "2026-12-16",
      status: "rejected",
      rejectReasonKey: "incomplete_docs",
      rejectCustomNote: ""
    }
  ];

  var DEFAULT_REPORTS = [
    {
      id: "rep-1",
      studentName: { en: "Lina Haddad", ar: "لينا حداد" },
      company: { en: "Sample Tech Labs", ar: "مختبرات تقنية (نموذج)" },
      title: { en: "Week 1 Progress Report", ar: "تقرير إنجاز الأسبوع الأول" },
      date: "2026-12-22",
      fileName: "Lina_Week1_Report.pdf",
      status: "submitted",
      feedback: ""
    },
    {
      id: "rep-2",
      studentName: { en: "Omar Khaled", ar: "عمر خالد" },
      company: { en: "Sample Cloud Solutions", ar: "حلول السحابة (نموذج)" },
      title: { en: "Signed Training Agreement", ar: "اتفاقية التدريب الموقّعة" },
      date: "2026-12-21",
      fileName: "Omar_Agreement_Signed.jpg",
      status: "submitted",
      feedback: ""
    },
    {
      id: "rep-3",
      studentName: { en: "Lina Haddad", ar: "لينا حداد" },
      company: { en: "Sample Tech Labs", ar: "مختبرات تقنية (نموذج)" },
      title: { en: "Orientation Checklist", ar: "قائمة الجلسة التعريفية" },
      date: "2026-12-17",
      fileName: "Orientation_Summary.docx",
      status: "reviewed",
      feedback: "Clear summary and goals. Keep documenting dataset steps."
    }
  ];

  var DEFAULT_SUP_CONVS = [
    {
      id: "sup-c1",
      initials: "OK",
      name: { en: "Omar Khaled", ar: "عمر خالد" },
      roleKey: "role.student",
      unread: 1,
      messages: [
        {
          dir: "in",
          time: "10:42 AM",
          text: {
            en: "Doctor, I uploaded the signed agreement photo for your review.",
            ar: "دكتور، رفعت صورة اتفاقية التدريب الموقّعة لمراجعتك."
          },
          attachment: { name: "Omar_Agreement_Signed.jpg", type: "image", dataUrl: "" }
        }
      ]
    },
    {
      id: "sup-c2",
      initials: "NH",
      name: { en: "Nour Al-Hasan", ar: "نور الحسن" },
      roleKey: "role.company",
      unread: 0,
      messages: [
        {
          dir: "in",
          time: "Yesterday",
          text: {
            en: "We accepted Omar Khaled for the Full Stack track and assigned his setup task.",
            ar: "قبلنا الطالب عمر خالد بمسار Full Stack وأرسلنا له مهمة تجهيز البيئة."
          }
        }
      ]
    }
  ];

  function initDashboard() {
    var tbody = document.getElementById("supRecentRequests");
    if (!tbody) return;

    function render() {
      var lang = U.getLang();
      var reqs = U.loadSession(REQ_KEY, DEFAULT_REQUESTS);
      var reps = U.loadSession(REP_KEY, DEFAULT_REPORTS);
      var convs = U.loadSession(MSG_KEY, DEFAULT_SUP_CONVS);

      document.getElementById("kpiSupPending").textContent = String(reqs.filter(function (r) { return r.status === "pending"; }).length);
      document.getElementById("kpiSupApproved").textContent = String(reqs.filter(function (r) { return r.status === "approved"; }).length);
      document.getElementById("kpiSupReports").textContent = String(reps.filter(function (p) { return p.status === "submitted"; }).length);
      document.getElementById("kpiSupUnread").textContent = String(convs.reduce(function (a, c) { return a + c.unread; }, 0));

      tbody.innerHTML = reqs.map(function (r) {
        return (
          "<tr>" +
            '<td><div class="fw-semibold">' + U.escapeHtml(U.pickText(r.studentName, lang)) + '</div><div class="small text-secondary">' + U.escapeHtml(r.studentId) + "</div></td>" +
            "<td>" + U.escapeHtml(U.pickText(r.company, lang)) + "</td>" +
            "<td>" + U.escapeHtml(U.t("spec." + r.spec)) + "</td>" +
            "<td>" + U.escapeHtml(U.t("city." + r.city)) + "</td>" +
            "<td>" + U.statusBadge(r.status) + "</td>" +
          "</tr>"
        );
      }).join("");
    }

    render();
    document.addEventListener("unitrain:rlang", render);
  }

  function initRequests() {
    var listEl = document.getElementById("supRequestsList");
    if (!listEl) return;

    var statusFilter = document.getElementById("supReqStatusFilter");
    var specFilter = document.getElementById("supReqSpecFilter");
    var resetBtn = document.getElementById("supReqResetBtn");
    var toastEl = document.getElementById("supReqToast");

    function showToast() {
      toastEl.classList.remove("d-none");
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
      reasons: SUP_REASONS,
      onConfirm: function (reqId, reasonKey, customNote) {
        var reqs = U.loadSession(REQ_KEY, DEFAULT_REQUESTS);
        var item = reqs.find(function (x) { return x.id === reqId; });
        if (item) {
          item.status = "rejected";
          item.rejectReasonKey = reasonKey;
          item.rejectCustomNote = customNote;
          U.saveSession(REQ_KEY, reqs);
          showToast();
          render();
        }
      }
    });

    function render() {
      var lang = U.getLang();
      var reqs = U.loadSession(REQ_KEY, DEFAULT_REQUESTS);
      var st = statusFilter.value;
      var sp = specFilter.value;

      var filtered = reqs.filter(function (r) {
        if (st !== "all" && r.status !== st) return false;
        if (sp !== "all" && r.spec !== sp) return false;
        return true;
      });

      if (filtered.length === 0) {
        listEl.innerHTML = '<div class="col-12"><div class="panel-card p-5 text-center text-secondary">' + U.escapeHtml(U.t("common.no_results")) + "</div></div>";
        return;
      }

      listEl.innerHTML = filtered.map(function (r) {
        var actions = r.status === "pending"
          ? '<div class="d-flex flex-wrap gap-2 mt-3">' +
              '<button type="button" class="btn btn-sm btn-success" data-approve-id="' + U.escapeHtml(r.id) + '"><i class="bi bi-check2-circle me-1"></i>' + U.escapeHtml(U.t("common.approve")) + "</button>" +
              '<button type="button" class="btn btn-sm btn-outline-danger" data-reject-id="' + U.escapeHtml(r.id) + '"><i class="bi bi-x-circle me-1"></i>' + U.escapeHtml(U.t("common.reject")) + "</button>" +
            "</div>"
          : "";

        return (
          '<div class="col-lg-6">' +
            '<div class="panel-card p-4 h-100 d-flex flex-column">' +
              '<div class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">' +
                '<div>' +
                  '<h2 class="h6 fw-bold mb-0">' + U.escapeHtml(U.pickText(r.studentName, lang)) + "</h2>" +
                  '<div class="small text-secondary">' + U.escapeHtml(r.studentId) + " · " + U.escapeHtml(U.t("common.gpa")) + ": " + U.escapeHtml(r.gpa) + "</div>" +
                "</div>" +
                U.statusBadge(r.status) +
              "</div>" +
              '<div class="d-flex flex-wrap gap-2 mb-3">' +
                '<span class="tag-pill">' + U.escapeHtml(U.t("spec." + r.spec)) + "</span>" +
                '<span class="badge sample-badge"><i class="bi bi-geo-alt me-1"></i>' + U.escapeHtml(U.t("city." + r.city)) + "</span>" +
              "</div>" +
              '<div class="small text-secondary mb-1"><strong>' + U.escapeHtml(U.t("common.company")) + ":</strong> " + U.escapeHtml(U.pickText(r.company, lang)) + "</div>" +
              '<div class="small text-secondary mb-1"><strong>' + U.escapeHtml(U.t("sup.req.position")) + ":</strong> " + U.escapeHtml(U.pickText(r.position, lang)) + "</div>" +
              '<div class="small text-secondary"><strong>' + U.escapeHtml(U.t("common.date")) + ":</strong> " + U.escapeHtml(r.date) + "</div>" +
              (r.status === "rejected" ? U.renderReasonLine(r.rejectReasonKey, r.rejectCustomNote) : "") +
              actions +
            "</div>" +
          "</div>"
        );
      }).join("");

      listEl.querySelectorAll("[data-approve-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var id = btn.getAttribute("data-approve-id");
          var data = U.loadSession(REQ_KEY, DEFAULT_REQUESTS);
          var item = data.find(function (x) { return x.id === id; });
          if (item) {
            item.status = "approved";
            item.rejectReasonKey = "";
            item.rejectCustomNote = "";
            U.saveSession(REQ_KEY, data);
            showToast();
            render();
          }
        });
      });

      listEl.querySelectorAll("[data-reject-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var id = btn.getAttribute("data-reject-id");
          var data = U.loadSession(REQ_KEY, DEFAULT_REQUESTS);
          var item = data.find(function (x) { return x.id === id; });
          if (item && rejectCtrl) {
            rejectCtrl.open(id, U.pickText(item.studentName, U.getLang()) + " — " + U.pickText(item.company, U.getLang()));
          }
        });
      });
    }

    statusFilter.addEventListener("change", render);
    specFilter.addEventListener("change", render);
    resetBtn.addEventListener("click", function () {
      statusFilter.value = "all";
      specFilter.value = "all";
      render();
    });

    render();
    document.addEventListener("unitrain:rlang", render);
  }

  function initReports() {
    var listEl = document.getElementById("supReportsList");
    if (!listEl) return;

    var filterEl = document.getElementById("supReportStatusFilter");
    var toastEl = document.getElementById("supReportToast");
    var modalEl = document.getElementById("reviewModal");
    var modal = modalEl ? bootstrap.Modal.getOrCreateInstance(modalEl) : null;
    var activeId = null;

    function render() {
      var lang = U.getLang();
      var reps = U.loadSession(REP_KEY, DEFAULT_REPORTS);
      var st = filterEl.value;
      var filtered = reps.filter(function (p) { return st === "all" || p.status === st; });

      if (filtered.length === 0) {
        listEl.innerHTML = '<div class="col-12"><div class="panel-card p-5 text-center text-secondary">' + U.escapeHtml(U.t("common.no_results")) + "</div></div>";
        return;
      }

      listEl.innerHTML = filtered.map(function (p) {
        var fbHtml = p.feedback
          ? '<div class="small mt-2 px-2 py-1 rounded bg-success-subtle text-success border border-success-subtle"><strong>' + U.escapeHtml(U.t("sup.rep.feedback_prefix")) + ":</strong> " + U.escapeHtml(p.feedback) + "</div>"
          : "";

        return (
          '<div class="col-lg-6">' +
            '<div class="panel-card p-4 h-100 d-flex flex-column">' +
              '<div class="d-flex justify-content-between align-items-start gap-2 mb-2">' +
                '<h2 class="h6 fw-bold mb-0">' + U.escapeHtml(U.pickText(p.title, lang)) + "</h2>" +
                U.statusBadge(p.status) +
              "</div>" +
              '<div class="small text-secondary mb-1"><strong>' + U.escapeHtml(U.t("common.student")) + ":</strong> " + U.escapeHtml(U.pickText(p.studentName, lang)) + "</div>" +
              '<div class="small text-secondary mb-1"><strong>' + U.escapeHtml(U.t("common.company")) + ":</strong> " + U.escapeHtml(U.pickText(p.company, lang)) + "</div>" +
              '<div class="small text-secondary mb-2"><i class="bi bi-calendar-event me-1"></i>' + U.escapeHtml(p.date) + "</div>" +
              '<div class="small text-primary fw-semibold"><i class="bi bi-paperclip me-1"></i>' + U.escapeHtml(U.t("common.attached")) + ": " + U.escapeHtml(p.fileName) + "</div>" +
              fbHtml +
              '<button type="button" class="btn btn-sm ' + (p.status === "submitted" ? "btn-brand" : "btn-outline-brand") + ' mt-3 align-self-start" data-review-id="' + U.escapeHtml(p.id) + '">' +
                '<i class="bi bi-check2-square me-1"></i>' + U.escapeHtml(U.t(p.status === "submitted" ? "sup.rep.review_btn" : "sup.rep.edit_fb")) +
              "</button>" +
            "</div>" +
          "</div>"
        );
      }).join("");

      listEl.querySelectorAll("[data-review-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          activeId = btn.getAttribute("data-review-id");
          var repsNow = U.loadSession(REP_KEY, DEFAULT_REPORTS);
          var p = repsNow.find(function (x) { return x.id === activeId; });
          if (!p || !modal) return;
          var langNow = U.getLang();
          document.getElementById("reviewReportTitle").textContent = U.pickText(p.title, langNow);
          document.getElementById("reviewReportStudent").textContent = U.pickText(p.studentName, langNow) + " — " + U.pickText(p.company, langNow);
          document.getElementById("reviewReportFile").textContent = p.fileName;
          document.getElementById("reviewFeedbackInput").value = p.feedback || "";
          modal.show();
        });
      });
    }

    document.getElementById("reviewConfirmBtn").addEventListener("click", function () {
      if (!activeId) return;
      var reps = U.loadSession(REP_KEY, DEFAULT_REPORTS);
      var p = reps.find(function (x) { return x.id === activeId; });
      if (p) {
        p.status = "reviewed";
        p.feedback = document.getElementById("reviewFeedbackInput").value.trim();
        U.saveSession(REP_KEY, reps);
        toastEl.classList.remove("d-none");
      }
      if (modal) modal.hide();
      render();
    });

    filterEl.addEventListener("change", render);
    render();
    document.addEventListener("unitrain:rlang", render);
  }

  document.addEventListener("DOMContentLoaded", function () {
    U.initShell();
    initDashboard();
    initRequests();
    initReports();
    U.initChat({
      storageKey: MSG_KEY,
      defaultConversations: DEFAULT_SUP_CONVS,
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