(function () {
  var U = window.UniTrainRole;
  if (!U) return;

  var APP_KEY = "unitrain_adm_approvals";
  var DEPT_KEY = "unitrain_adm_departments";
  var ACC_KEY = "unitrain_adm_accounts";
  var POST_KEY = "unitrain_adm_posts";

  var APPROVAL_REASONS = [
    "invalid_uni_email",
    "invalid_cr",
    "missing_verification",
    "duplicate_account",
    "other"
  ];

  var SUSPEND_REASONS = [
    "policy_violation",
    "spam_activity",
    "unverified_info",
    "inappropriate_content",
    "other"
  ];

  U.registerDict(
    {
      "adm.badge": "Admin Panel",
      "adm.user.name": "System Admin",
      "adm.user.meta": "Platform Administration · UniTrain",
      "adm.nav.dashboard": "Overview",
      "adm.nav.approvals": "Pending Approvals",
      "adm.nav.departments": "Departments & Majors",
      "adm.nav.moderation": "Accounts & Posts",

      "adm.title.dashboard": "Admin Dashboard — UniTrain",
      "adm.title.approvals": "Pending Approvals — UniTrain",
      "adm.title.departments": "Departments & Majors — UniTrain",
      "adm.title.moderation": "Accounts & Posts — UniTrain",

      "adm.dash.heading": "Admin Overview",
      "adm.dash.sub": "Monitor activation requests, academic departments, accounts, and reported posts.",
      "adm.kpi.pending": "Pending Activations",
      "adm.kpi.users": "Active Accounts",
      "adm.kpi.majors": "Active Majors",
      "adm.kpi.flagged": "Flagged / Suspended",
      "adm.dash.pending_title": "Activation Queue",
      "adm.dash.snapshot_title": "Platform Snapshot",
      "adm.dash.depts_label": "Departments & Majors",
      "adm.dash.suspended_label": "Suspended Accounts",
      "adm.dash.flagged_posts_label": "Flagged Opportunity Posts",
      "adm.dash.manage_depts": "Manage Departments",
      "adm.dash.open_mod": "Open Moderation",

      "adm.app.heading": "Pending Activation Requests",
      "adm.app.sub": "Verify university supervisor emails and company commercial registrations before activation.",
      "adm.app.role": "Account Type",
      "adm.app.toast": "Activation request updated in preview mode.",
      "adm.app.email": "Email",
      "adm.app.dept": "Department",
      "adm.app.emp_id": "Employee ID",
      "adm.app.cr": "Commercial Reg #",
      "adm.app.contact": "Contact Person",

      "adm.dept.heading": "Departments & Specializations",
      "adm.dept.sub": "Manage available faculties, departments, and internship majors.",
      "adm.dept.add_btn": "Add Major",
      "adm.dept.edit_title": "Edit Major",
      "adm.dept.col_code": "Code",
      "adm.dept.col_major": "Specialization",
      "adm.dept.col_dept": "Department",
      "adm.dept.col_actions": "Actions",
      "adm.dept.field_code": "Short Code",
      "adm.dept.field_code_ph": "e.g., SE",
      "adm.dept.field_faculty": "Department / Faculty",
      "adm.dept.field_faculty_ph": "e.g., Software Engineering Dept.",
      "adm.dept.field_name": "Specialization Name",
      "adm.dept.field_name_ph": "e.g., Cloud Computing",
      "adm.dept.err_required": "Please complete code, department, and specialization name.",
      "adm.dept.deactivate": "Deactivate",
      "adm.dept.activate": "Activate",
      "adm.dept.toast_saved": "Specialization saved in preview mode.",
      "adm.dept.toast_deleted": "Specialization deleted from preview mode.",
      "adm.dept.confirm_delete": "Delete this specialization from preview mode?",

      "adm.mod.heading": "Accounts & Posts Moderation",
      "adm.mod.sub": "Suspend violating accounts, restore reviewed accounts, or remove reported internship posts.",
      "adm.mod.tab_accounts": "Accounts",
      "adm.mod.tab_posts": "Opportunity Posts",
      "adm.mod.col_user": "User",
      "adm.mod.col_role": "Role",
      "adm.mod.col_info": "Affiliation",
      "adm.mod.suspend": "Suspend",
      "adm.mod.restore": "Restore",
      "adm.mod.dismiss_flag": "Dismiss Flag",
      "adm.mod.delete_post": "Delete Post",
      "adm.mod.suspend_title": "Suspend Account",
      "adm.mod.suspend_reason_label": "Select a suspension reason",
      "adm.mod.suspend_err_select": "Please choose a suspension reason from the list.",
      "adm.mod.suspend_confirm": "Confirm Suspension",
      "adm.mod.suspend_prefix": "Suspension reason",
      "adm.mod.flag_prefix": "Report reason",
      "adm.mod.confirm_del_acc": "Permanently remove this account from preview mode?",
      "adm.mod.confirm_del_post": "Delete this opportunity post from preview mode?",
      "adm.mod.toast_updated": "Moderation action saved in preview mode.",
      "adm.mod.toast_deleted": "Item deleted from preview mode.",

      "role.student": "Student",
      "role.supervisor": "University Supervisor",
      "role.company": "Company",

      "status.active": "Active",
      "status.inactive": "Inactive",
      "status.suspended": "Suspended",
      "status.published": "Published",
      "status.flagged": "Flagged",

      "reason.invalid_uni_email": "Unverified or non-official university email",
      "reason.invalid_cr": "Commercial registration number is invalid or mismatched",
      "reason.missing_verification": "Supporting verification details are missing",
      "reason.duplicate_account": "Duplicate account already exists",
      "reason.policy_violation": "Violation of platform usage guidelines",
      "reason.spam_activity": "Spam or repetitive unwanted activity",
      "reason.unverified_info": "False or unverified account information",
      "reason.inappropriate_content": "Inappropriate messages or posted content"
    },
    {
      "adm.badge": "لوحة الإدارة",
      "adm.user.name": "مدير النظام",
      "adm.user.meta": "إدارة المنصة · UniTrain",
      "adm.nav.dashboard": "نظرة عامة",
      "adm.nav.approvals": "طلبات التفعيل",
      "adm.nav.departments": "الأقسام والتخصصات",
      "adm.nav.moderation": "الحسابات والمنشورات",

      "adm.title.dashboard": "لوحة الإدارة — UniTrain",
      "adm.title.approvals": "طلبات التفعيل — UniTrain",
      "adm.title.departments": "الأقسام والتخصصات — UniTrain",
      "adm.title.moderation": "الحسابات والمنشورات — UniTrain",

      "adm.dash.heading": "نظرة عامة للإدارة",
      "adm.dash.sub": "متابعة طلبات تفعيل الحسابات، والأقسام الأكاديمية، والحسابات والمنشورات المبلّغ عنها.",
      "adm.kpi.pending": "طلبات تفعيل معلّقة",
      "adm.kpi.users": "الحسابات النشطة",
      "adm.kpi.majors": "التخصصات الفعّالة",
      "adm.kpi.flagged": "معلّق / مبلّغ عنه",
      "adm.dash.pending_title": "قائمة طلبات التفعيل",
      "adm.dash.snapshot_title": "ملخص المنصة",
      "adm.dash.depts_label": "الأقسام والتخصصات المسجّلة",
      "adm.dash.suspended_label": "الحسابات المعلّقة",
      "adm.dash.flagged_posts_label": "منشورات الفرص المبلّغ عنها",
      "adm.dash.manage_depts": "إدارة التخصصات",
      "adm.dash.open_mod": "إدارة المخالفات",

      "adm.app.heading": "طلبات التفعيل المعلّقة",
      "adm.app.sub": "تحقق من البريد الجامعي للمشرفين والسجل التجاري للشركات قبل التفعيل.",
      "adm.app.role": "نوع الحساب",
      "adm.app.toast": "تم تحديث حالة طلب التفعيل في وضع المعاينة.",
      "adm.app.email": "البريد الإلكتروني",
      "adm.app.dept": "القسم",
      "adm.app.emp_id": "الرقم الوظيفي",
      "adm.app.cr": "رقم السجل التجاري",
      "adm.app.contact": "الشخص المسؤول",

      "adm.dept.heading": "إدارة الأقسام والتخصصات",
      "adm.dept.sub": "إضافة وتعديل وتفعيل أو تعطيل الأقسام والتخصصات المتاحة في المنصة.",
      "adm.dept.add_btn": "إضافة تخصص",
      "adm.dept.edit_title": "تعديل التخصص",
      "adm.dept.col_code": "الرمز",
      "adm.dept.col_major": "التخصص",
      "adm.dept.col_dept": "القسم",
      "adm.dept.col_actions": "إجراءات",
      "adm.dept.field_code": "الرمز المختصر",
      "adm.dept.field_code_ph": "مثال: SE",
      "adm.dept.field_faculty": "القسم / الكلية",
      "adm.dept.field_faculty_ph": "مثال: قسم هندسة البرمجيات",
      "adm.dept.field_name": "اسم التخصص",
      "adm.dept.field_name_ph": "مثال: الحوسبة السحابية",
      "adm.dept.err_required": "يرجى تعبئة الرمز والقسم واسم التخصص.",
      "adm.dept.deactivate": "تعطيل",
      "adm.dept.activate": "تفعيل",
      "adm.dept.toast_saved": "تم حفظ بيانات التخصص في وضع المعاينة.",
      "adm.dept.toast_deleted": "تم حذف التخصص من وضع المعاينة.",
      "adm.dept.confirm_delete": "هل تريد حذف هذا التخصص من وضع المعاينة؟",

      "adm.mod.heading": "إدارة الحسابات والمنشورات",
      "adm.mod.sub": "تعليق الحسابات المخالفة أو استعادتها وحذف منشورات الفرص المخالفة.",
      "adm.mod.tab_accounts": "الحسابات",
      "adm.mod.tab_posts": "منشورات الفرص",
      "adm.mod.col_user": "المستخدم",
      "adm.mod.col_role": "الدور",
      "adm.mod.col_info": "الجهة / القسم",
      "adm.mod.suspend": "تعليق",
      "adm.mod.restore": "إلغاء التعليق",
      "adm.mod.dismiss_flag": "تجاهل البلاغ",
      "adm.mod.delete_post": "حذف المنشور",
      "adm.mod.suspend_title": "تعليق الحساب",
      "adm.mod.suspend_reason_label": "اختر سبب التعليق",
      "adm.mod.suspend_err_select": "يرجى اختيار سبب التعليق من القائمة.",
      "adm.mod.suspend_confirm": "تأكيد التعليق",
      "adm.mod.suspend_prefix": "سبب التعليق",
      "adm.mod.flag_prefix": "سبب البلاغ",
      "adm.mod.confirm_del_acc": "هل تريد حذف هذا الحساب نهائياً من وضع المعاينة؟",
      "adm.mod.confirm_del_post": "هل تريد حذف هذا المنشور من وضع المعاينة؟",
      "adm.mod.toast_updated": "تم حفظ الإجراء في وضع المعاينة.",
      "adm.mod.toast_deleted": "تم حذف العنصر من وضع المعاينة.",

      "role.student": "طالب",
      "role.supervisor": "مشرف جامعي",
      "role.company": "شركة",

      "status.active": "نشط",
      "status.inactive": "غير فعّال",
      "status.suspended": "معلّق",
      "status.published": "منشور",
      "status.flagged": "مبلّغ عنه",

      "reason.invalid_uni_email": "البريد الجامعي غير رسمي أو غير موثّق",
      "reason.invalid_cr": "رقم السجل التجاري غير صحيح أو غير مطابق",
      "reason.missing_verification": "بيانات أو وثائق التحقق ناقصة",
      "reason.duplicate_account": "يوجد حساب مكرّر مسجّل مسبقاً",
      "reason.policy_violation": "مخالفة سياسات استخدام المنصة",
      "reason.spam_activity": "نشاط مزعج أو رسائل متكرّرة غير مرغوب بها",
      "reason.unverified_info": "بيانات حساب غير صحيحة أو مضلّلة",
      "reason.inappropriate_content": "محتوى أو رسائل غير لائقة"
    }
  );

  var DEFAULT_APPROVALS = [
    {
      id: "apr-1",
      role: "supervisor",
      name: { en: "Dr. Tariq Al-Najjar", ar: "د. طارق النجار" },
      email: "t.najjar@sample.edu.jo",
      dept: { en: "Computer Science Dept.", ar: "قسم علم الحاسوب" },
      empId: "EMP-4082",
      city: "irbid",
      date: "2026-12-22",
      status: "pending",
      rejectReasonKey: "",
      rejectCustomNote: ""
    },
    {
      id: "apr-2",
      role: "company",
      name: { en: "Sample Cyber Gate", ar: "بوابة الأمن السيبراني (نموذج)" },
      contact: { en: "Eng. Heba Salem", ar: "م. هبة سالم" },
      email: "hr@cybergate-sample.jo",
      crNumber: "CR-2026-88412",
      city: "amman",
      date: "2026-12-21",
      status: "pending",
      rejectReasonKey: "",
      rejectCustomNote: ""
    },
    {
      id: "apr-3",
      role: "company",
      name: { en: "Sample Horizon Soft", ar: "أفق البرمجيات (نموذج)" },
      contact: { en: "Mahmoud Darwish", ar: "محمود درويش" },
      email: "training@horizonsoft-sample.jo",
      crNumber: "CR-2025-51904",
      city: "zarqa",
      date: "2026-12-20",
      status: "pending",
      rejectReasonKey: "",
      rejectCustomNote: ""
    },
    {
      id: "apr-4",
      role: "supervisor",
      name: { en: "Dr. Maysam Al-Khatib", ar: "د. ميسم الخطيب" },
      email: "m.khatib@sample.edu.jo",
      dept: { en: "AI & Data Science Dept.", ar: "قسم الذكاء الاصطناعي وعلم البيانات" },
      empId: "EMP-3910",
      city: "amman",
      date: "2026-12-18",
      status: "approved",
      rejectReasonKey: "",
      rejectCustomNote: ""
    }
  ];

  var DEFAULT_DEPTS = [
    {
      id: "d-ai",
      code: "AI",
      faculty: { en: "Faculty of IT · Intelligent Systems", ar: "كلية تكنولوجيا المعلومات · الأنظمة الذكية" },
      name: { en: "Artificial Intelligence", ar: "الذكاء الاصطناعي" },
      status: "active"
    },
    {
      id: "d-cyber",
      code: "CYB",
      faculty: { en: "Faculty of IT · Security & Networks", ar: "كلية تكنولوجيا المعلومات · الأمن والشبكات" },
      name: { en: "Cybersecurity", ar: "الأمن السيبراني" },
      status: "active"
    },
    {
      id: "d-se",
      code: "SE",
      faculty: { en: "Faculty of IT · Software Engineering", ar: "كلية تكنولوجيا المعلومات · هندسة البرمجيات" },
      name: { en: "Software Engineering", ar: "هندسة البرمجيات" },
      status: "active"
    },
    {
      id: "d-cs",
      code: "CS",
      faculty: { en: "Faculty of IT · Computer Science", ar: "كلية تكنولوجيا المعلومات · علم الحاسوب" },
      name: { en: "Computer Science", ar: "علم الحاسوب" },
      status: "active"
    },
    {
      id: "d-ds",
      code: "DS",
      faculty: { en: "Faculty of IT · Intelligent Systems", ar: "كلية تكنولوجيا المعلومات · الأنظمة الذكية" },
      name: { en: "Data Science", ar: "علم البيانات" },
      status: "active"
    },
    {
      id: "d-net",
      code: "NET",
      faculty: { en: "Faculty of IT · Security & Networks", ar: "كلية تكنولوجيا المعلومات · الأمن والشبكات" },
      name: { en: "Networks", ar: "الشبكات" },
      status: "active"
    }
  ];

  var DEFAULT_ACCOUNTS = [
    {
      id: "acc-1",
      name: { en: "Omar Khaled", ar: "عمر خالد" },
      email: "omar.2022104501@sample.edu.jo",
      role: "student",
      info: { en: "Computer Science · Zarqa", ar: "علم الحاسوب · الزرقاء" },
      status: "active",
      reasonKey: "",
      customNote: ""
    },
    {
      id: "acc-2",
      name: { en: "Dr. Rami Mansour", ar: "د. رامي منصور" },
      email: "r.mansour@sample.edu.jo",
      role: "supervisor",
      info: { en: "Software Engineering Dept.", ar: "قسم هندسة البرمجيات" },
      status: "active",
      reasonKey: "",
      customNote: ""
    },
    {
      id: "acc-3",
      name: { en: "Sample Cloud Solutions", ar: "حلول السحابة (نموذج)" },
      email: "hr@cloudsolutions-sample.jo",
      role: "company",
      info: { en: "CR-2024-11022 · Zarqa", ar: "CR-2024-11022 · الزرقاء" },
      status: "active",
      reasonKey: "",
      customNote: ""
    },
    {
      id: "acc-4",
      name: { en: "Sample QuickAds Co.", ar: "إعلانات سريعة (نموذج)" },
      email: "contact@quickads-sample.jo",
      role: "company",
      info: { en: "Unverified CR · Amman", ar: "سجل تجاري غير موثّق · عمّان" },
      status: "suspended",
      reasonKey: "unverified_info",
      customNote: ""
    },
    {
      id: "acc-5",
      name: { en: "Lina Haddad", ar: "لينا حداد" },
      email: "lina.2022103814@sample.edu.jo",
      role: "student",
      info: { en: "Artificial Intelligence · Amman", ar: "الذكاء الاصطناعي · عمّان" },
      status: "active",
      reasonKey: "",
      customNote: ""
    }
  ];

  var DEFAULT_POSTS = [
    {
      id: "pst-1",
      title: { en: "Urgent Paid Remote Data Entry (No Interview)", ar: "إدخال بيانات عن بُعد براتب فوري (بلا مقابلة)" },
      company: { en: "Sample QuickAds Co.", ar: "إعلانات سريعة (نموذج)" },
      city: "amman",
      spec: "ds",
      date: "2026-12-22",
      status: "flagged",
      flagReason: { en: "Reported as non-technical promotional listing", ar: "تم الإبلاغ عنه كإعلان ترويجي غير تدريبي" }
    },
    {
      id: "pst-2",
      title: { en: "Full Stack Web Developer Intern", ar: "متدرب تطوير ويب Full Stack" },
      company: { en: "Sample Cloud Solutions", ar: "حلول السحابة (نموذج)" },
      city: "zarqa",
      spec: "se",
      date: "2026-12-20",
      status: "published",
      flagReason: null
    },
    {
      id: "pst-3",
      title: { en: "Network & Infrastructure Intern", ar: "متدرب شبكات وبنية تحتية" },
      company: { en: "CoreLink Jordan (Sample)", ar: "كورلينك الأردن (نموذج)" },
      city: "zarqa",
      spec: "networks",
      date: "2026-12-19",
      status: "flagged",
      flagReason: { en: "Misleading duration details reported by student", ar: "تم الإبلاغ عن اختلاف مدة التدريب الفعلية" }
    }
  ];

  function adminBadge(status) {
    var map = {
      active: "badge-status-approved",
      approved: "badge-status-approved",
      published: "badge-status-approved",
      pending: "badge-status-pending",
      flagged: "bg-warning-subtle text-warning-emphasis border border-warning-subtle",
      inactive: "bg-secondary-subtle text-secondary border border-secondary-subtle",
      rejected: "badge-status-rejected",
      suspended: "badge-status-rejected"
    };
    return '<span class="badge rounded-pill ' + (map[status] || "bg-light text-dark border") + '">' + U.escapeHtml(U.t("status." + status)) + "</span>";
  }

  function rolePill(role) {
    var icon = role === "supervisor" ? "bi-person-workspace" : (role === "company" ? "bi-building" : "bi-mortarboard");
    return '<span class="tag-pill"><i class="bi ' + icon + ' me-1"></i>' + U.escapeHtml(U.t("role." + role)) + "</span>";
  }

  function renderNoteBox(prefixKey, reasonKey, customNote) {
    if (!reasonKey) return "";
    var txt = reasonKey === "other" ? (customNote || U.t("reason.other")) : U.t("reason." + reasonKey);
    return (
      '<div class="small mt-2 px-2 py-1 rounded bg-danger-subtle text-danger border border-danger-subtle">' +
        "<strong>" + U.escapeHtml(U.t(prefixKey)) + ":</strong> " + U.escapeHtml(txt) +
      "</div>"
    );
  }

  /* Page: admin/dashboard.html */
  function initDashboard() {
    var tbody = document.getElementById("admDashPendingTable");
    if (!tbody) return;

    function render() {
      var lang = U.getLang();
      var approvals = U.loadSession(APP_KEY, DEFAULT_APPROVALS);
      var depts = U.loadSession(DEPT_KEY, DEFAULT_DEPTS);
      var accs = U.loadSession(ACC_KEY, DEFAULT_ACCOUNTS);
      var posts = U.loadSession(POST_KEY, DEFAULT_POSTS);

      var pendingApps = approvals.filter(function (a) { return a.status === "pending"; });
      var activeAccs = accs.filter(function (a) { return a.status === "active"; });
      var suspendedAccs = accs.filter(function (a) { return a.status === "suspended"; });
      var activeMajors = depts.filter(function (d) { return d.status === "active"; });
      var flaggedPosts = posts.filter(function (p) { return p.status === "flagged"; });

      document.getElementById("kpiAdmPending").textContent = String(pendingApps.length);
      document.getElementById("kpiAdmUsers").textContent = String(activeAccs.length);
      document.getElementById("kpiAdmMajors").textContent = String(activeMajors.length);
      document.getElementById("kpiAdmFlagged").textContent = String(suspendedAccs.length + flaggedPosts.length);

      document.getElementById("admDashDeptsCount").textContent = String(depts.length);
      document.getElementById("admDashSuspendedCount").textContent = String(suspendedAccs.length);
      document.getElementById("admDashFlaggedPostsCount").textContent = String(flaggedPosts.length);

      var rows = approvals.slice(0, 5);
      if (rows.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="text-center text-secondary py-4">' + U.escapeHtml(U.t("common.no_results")) + "</td></tr>";
        return;
      }

      tbody.innerHTML = rows.map(function (a) {
        return (
          "<tr>" +
            '<td><div class="fw-semibold">' + U.escapeHtml(U.pickText(a.name, lang)) + '</div><div class="small text-secondary">' + U.escapeHtml(a.email) + "</div></td>" +
            "<td>" + rolePill(a.role) + "</td>" +
            '<td class="small text-secondary">' + U.escapeHtml(a.date) + "</td>" +
            "<td>" + adminBadge(a.status) + "</td>" +
          "</tr>"
        );
      }).join("");
    }

    render();
    document.addEventListener("unitrain:rlang", render);
  }

  /* Page: admin/approvals.html */
  function initApprovals() {
    var listEl = document.getElementById("admApprovalsList");
    if (!listEl) return;

    var roleFilter = document.getElementById("admAppRoleFilter");
    var statusFilter = document.getElementById("admAppStatusFilter");
    var resetBtn = document.getElementById("admAppResetBtn");
    var toastEl = document.getElementById("admAppToast");

    var rejectCtrl = U.createRejectController({
      modalId: "rejectModal",
      formId: "rejectForm",
      selectId: "rejectReasonSelect",
      otherWrapId: "rejectOtherWrap",
      otherInputId: "rejectOtherInput",
      targetLabelId: "rejectTargetLabel",
      errorSelectId: "rejectErrSelect",
      errorOtherId: "rejectErrOther",
      reasons: APPROVAL_REASONS,
      onConfirm: function (targetId, reasonKey, customNote) {
        var data = U.loadSession(APP_KEY, DEFAULT_APPROVALS);
        var item = data.find(function (x) { return x.id === targetId; });
        if (item) {
          item.status = "rejected";
          item.rejectReasonKey = reasonKey;
          item.rejectCustomNote = customNote;
          U.saveSession(APP_KEY, data);
          toastEl.classList.remove("d-none");
          render();
        }
      }
    });

    function render() {
      var lang = U.getLang();
      var data = U.loadSession(APP_KEY, DEFAULT_APPROVALS);
      var rVal = roleFilter.value;
      var sVal = statusFilter.value;

      var filtered = data.filter(function (item) {
        if (rVal !== "all" && item.role !== rVal) return false;
        if (sVal !== "all" && item.status !== sVal) return false;
        return true;
      });

      if (filtered.length === 0) {
        listEl.innerHTML = '<div class="col-12"><div class="panel-card p-5 text-center text-secondary">' + U.escapeHtml(U.t("common.no_results")) + "</div></div>";
        return;
      }

      listEl.innerHTML = filtered.map(function (a) {
        var metaHtml = a.role === "supervisor"
          ? '<div class="small text-secondary mb-1"><strong>' + U.escapeHtml(U.t("adm.app.dept")) + ":</strong> " + U.escapeHtml(U.pickText(a.dept, lang)) + "</div>" +
            '<div class="small text-secondary mb-1"><strong>' + U.escapeHtml(U.t("adm.app.emp_id")) + ":</strong> " + U.escapeHtml(a.empId) + "</div>"
          : '<div class="small text-secondary mb-1"><strong>' + U.escapeHtml(U.t("adm.app.contact")) + ":</strong> " + U.escapeHtml(U.pickText(a.contact, lang)) + "</div>" +
            '<div class="small text-secondary mb-1"><strong>' + U.escapeHtml(U.t("adm.app.cr")) + ":</strong> " + U.escapeHtml(a.crNumber) + "</div>";

        var actions = a.status === "pending"
          ? '<div class="d-flex flex-wrap gap-2 mt-3">' +
              '<button type="button" class="btn btn-sm btn-success" data-approve-id="' + U.escapeHtml(a.id) + '"><i class="bi bi-check2-circle me-1"></i>' + U.escapeHtml(U.t("common.approve")) + "</button>" +
              '<button type="button" class="btn btn-sm btn-outline-danger" data-reject-id="' + U.escapeHtml(a.id) + '"><i class="bi bi-x-circle me-1"></i>' + U.escapeHtml(U.t("common.reject")) + "</button>" +
            "</div>"
          : "";

        return (
          '<div class="col-lg-6">' +
            '<div class="panel-card p-4 h-100 d-flex flex-column">' +
              '<div class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">' +
                '<div>' +
                  '<h2 class="h6 fw-bold mb-1">' + U.escapeHtml(U.pickText(a.name, lang)) + "</h2>" +
                  '<div class="d-flex flex-wrap gap-2">' + rolePill(a.role) + '<span class="badge sample-badge"><i class="bi bi-geo-alt me-1"></i>' + U.escapeHtml(U.t("city." + a.city)) + "</span></div>" +
                "</div>" +
                adminBadge(a.status) +
              "</div>" +
              '<div class="small text-secondary mt-2 mb-1"><strong>' + U.escapeHtml(U.t("adm.app.email")) + ":</strong> " + U.escapeHtml(a.email) + "</div>" +
              metaHtml +
              '<div class="small text-secondary"><strong>' + U.escapeHtml(U.t("common.date")) + ":</strong> " + U.escapeHtml(a.date) + "</div>" +
              (a.status === "rejected" ? U.renderReasonLine(a.rejectReasonKey, a.rejectCustomNote) : "") +
              actions +
            "</div>" +
          "</div>"
        );
      }).join("");

      listEl.querySelectorAll("[data-approve-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var id = btn.getAttribute("data-approve-id");
          var list = U.loadSession(APP_KEY, DEFAULT_APPROVALS);
          var item = list.find(function (x) { return x.id === id; });
          if (item) {
            item.status = "approved";
            item.rejectReasonKey = "";
            item.rejectCustomNote = "";
            U.saveSession(APP_KEY, list);
            toastEl.classList.remove("d-none");
            render();
          }
        });
      });

      listEl.querySelectorAll("[data-reject-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var id = btn.getAttribute("data-reject-id");
          var list = U.loadSession(APP_KEY, DEFAULT_APPROVALS);
          var item = list.find(function (x) { return x.id === id; });
          if (item && rejectCtrl) {
            rejectCtrl.open(id, U.pickText(item.name, U.getLang()) + " (" + U.t("role." + item.role) + ")");
          }
        });
      });
    }

    roleFilter.addEventListener("change", render);
    statusFilter.addEventListener("change", render);
    resetBtn.addEventListener("click", function () {
      roleFilter.value = "all";
      statusFilter.value = "all";
      render();
    });

    render();
    document.addEventListener("unitrain:rlang", render);
  }

  /* Page: admin/departments.html */
  function initDepartments() {
    var tbody = document.getElementById("admDeptsTable");
    if (!tbody) return;

    var searchEl = document.getElementById("admDeptSearch");
    var statusFilter = document.getElementById("admDeptStatusFilter");
    var addBtn = document.getElementById("admAddDeptBtn");
    var toastEl = document.getElementById("admDeptToast");
    var toastMsg = document.getElementById("admDeptToastMsg");

    var modalEl = document.getElementById("deptModal");
    var modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    var form = document.getElementById("deptForm");
    var errEl = document.getElementById("deptErr");

    function showToast(key) {
      toastMsg.setAttribute("data-r-i18n", key);
      toastMsg.textContent = U.t(key);
      toastEl.classList.remove("d-none");
    }

    function render() {
      var lang = U.getLang();
      var data = U.loadSession(DEPT_KEY, DEFAULT_DEPTS);
      var q = searchEl.value.trim().toLowerCase();
      var st = statusFilter.value;

      var filtered = data.filter(function (d) {
        if (st !== "all" && d.status !== st) return false;
        if (q) {
          var hay = (d.code + " " + U.pickText(d.name, "en") + " " + U.pickText(d.name, "ar") + " " + U.pickText(d.faculty, "en") + " " + U.pickText(d.faculty, "ar")).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center text-secondary py-4">' + U.escapeHtml(U.t("common.no_results")) + "</td></tr>";
        return;
      }

      tbody.innerHTML = filtered.map(function (d) {
        return (
          "<tr>" +
            '<td><span class="badge bg-light text-dark border fw-bold">' + U.escapeHtml(d.code) + "</span></td>" +
            '<td class="fw-semibold">' + U.escapeHtml(U.pickText(d.name, lang)) + "</td>" +
            '<td class="small text-secondary">' + U.escapeHtml(U.pickText(d.faculty, lang)) + "</td>" +
            "<td>" + adminBadge(d.status) + "</td>" +
            "<td>" +
              '<div class="d-flex flex-wrap gap-1">' +
                '<button type="button" class="btn btn-sm btn-outline-brand" data-edit-id="' + U.escapeHtml(d.id) + '" title="' + U.escapeHtml(U.t("common.edit")) + '"><i class="bi bi-pencil"></i></button>' +
                '<button type="button" class="btn btn-sm btn-outline-secondary" data-toggle-id="' + U.escapeHtml(d.id) + '">' + U.escapeHtml(U.t(d.status === "active" ? "adm.dept.deactivate" : "adm.dept.activate")) + "</button>" +
                '<button type="button" class="btn btn-sm btn-outline-danger" data-del-id="' + U.escapeHtml(d.id) + '" title="' + U.escapeHtml(U.t("common.delete")) + '"><i class="bi bi-trash"></i></button>' +
              "</div>" +
            "</td>" +
          "</tr>"
        );
      }).join("");

      tbody.querySelectorAll("[data-edit-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var id = btn.getAttribute("data-edit-id");
          var list = U.loadSession(DEPT_KEY, DEFAULT_DEPTS);
          var d = list.find(function (x) { return x.id === id; });
          if (!d) return;
          errEl.classList.add("d-none");
          document.getElementById("deptModalTitle").textContent = U.t("adm.dept.edit_title");
          document.getElementById("deptIdHidden").value = d.id;
          document.getElementById("deptCode").value = d.code;
          document.getElementById("deptFaculty").value = U.pickText(d.faculty, U.getLang());
          document.getElementById("deptName").value = U.pickText(d.name, U.getLang());
          document.getElementById("deptStatus").value = d.status;
          modal.show();
        });
      });

      tbody.querySelectorAll("[data-toggle-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var id = btn.getAttribute("data-toggle-id");
          var list = U.loadSession(DEPT_KEY, DEFAULT_DEPTS);
          var d = list.find(function (x) { return x.id === id; });
          if (d) {
            d.status = d.status === "active" ? "inactive" : "active";
            U.saveSession(DEPT_KEY, list);
            showToast("adm.dept.toast_saved");
            render();
          }
        });
      });

      tbody.querySelectorAll("[data-del-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (!window.confirm(U.t("adm.dept.confirm_delete"))) return;
          var id = btn.getAttribute("data-del-id");
          var list = U.loadSession(DEPT_KEY, DEFAULT_DEPTS).filter(function (x) { return x.id !== id; });
          U.saveSession(DEPT_KEY, list);
          showToast("adm.dept.toast_deleted");
          render();
        });
      });
    }

    addBtn.addEventListener("click", function () {
      errEl.classList.add("d-none");
      document.getElementById("deptModalTitle").textContent = U.t("adm.dept.add_btn");
      document.getElementById("deptIdHidden").value = "";
      form.reset();
      modal.show();
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var code = document.getElementById("deptCode").value.trim().toUpperCase();
      var faculty = document.getElementById("deptFaculty").value.trim();
      var name = document.getElementById("deptName").value.trim();
      if (!code || !faculty || !name) {
        errEl.classList.remove("d-none");
        return;
      }
      errEl.classList.add("d-none");

      var list = U.loadSession(DEPT_KEY, DEFAULT_DEPTS);
      var existingId = document.getElementById("deptIdHidden").value;
      var payload = {
        id: existingId || ("d-" + Date.now()),
        code: code,
        faculty: { raw: faculty },
        name: { raw: name },
        status: document.getElementById("deptStatus").value
      };

      if (existingId) {
        var idx = list.findIndex(function (x) { return x.id === existingId; });
        if (idx !== -1) list[idx] = payload;
      } else {
        list.unshift(payload);
      }

      U.saveSession(DEPT_KEY, list);
      modal.hide();
      showToast("adm.dept.toast_saved");
      render();
    });

    searchEl.addEventListener("input", render);
    statusFilter.addEventListener("change", render);
    render();
    document.addEventListener("unitrain:rlang", render);
  }

  /* Page: admin/moderation.html */
  function initModeration() {
    var accTable = document.getElementById("admAccTable");
    if (!accTable) return;

    var accSearch = document.getElementById("admAccSearch");
    var accRoleFilter = document.getElementById("admAccRoleFilter");
    var accStatusFilter = document.getElementById("admAccStatusFilter");
    var postStatusFilter = document.getElementById("admPostStatusFilter");
    var postsList = document.getElementById("admPostsList");
    var toastEl = document.getElementById("admModToast");
    var toastMsg = document.getElementById("admModToastMsg");

    function showToast(key) {
      toastMsg.setAttribute("data-r-i18n", key);
      toastMsg.textContent = U.t(key);
      toastEl.classList.remove("d-none");
    }

    var suspendCtrl = U.createRejectController({
      modalId: "suspendModal",
      formId: "suspendForm",
      selectId: "suspendReasonSelect",
      otherWrapId: "suspendOtherWrap",
      otherInputId: "suspendOtherInput",
      targetLabelId: "suspendTargetLabel",
      errorSelectId: "suspendErrSelect",
      errorOtherId: "suspendErrOther",
      reasons: SUSPEND_REASONS,
      onConfirm: function (accId, reasonKey, customNote) {
        var accs = U.loadSession(ACC_KEY, DEFAULT_ACCOUNTS);
        var item = accs.find(function (x) { return x.id === accId; });
        if (item) {
          item.status = "suspended";
          item.reasonKey = reasonKey;
          item.customNote = customNote;
          U.saveSession(ACC_KEY, accs);
          showToast("adm.mod.toast_updated");
          renderAccounts();
        }
      }
    });

    function renderAccounts() {
      var lang = U.getLang();
      var accs = U.loadSession(ACC_KEY, DEFAULT_ACCOUNTS);
      document.getElementById("admTabAccBadge").textContent = String(accs.length);

      var q = accSearch.value.trim().toLowerCase();
      var rVal = accRoleFilter.value;
      var sVal = accStatusFilter.value;

      var filtered = accs.filter(function (a) {
        if (rVal !== "all" && a.role !== rVal) return false;
        if (sVal !== "all" && a.status !== sVal) return false;
        if (q) {
          var hay = (U.pickText(a.name, "en") + " " + U.pickText(a.name, "ar") + " " + a.email).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      if (filtered.length === 0) {
        accTable.innerHTML = '<tr><td colspan="5" class="text-center text-secondary py-4">' + U.escapeHtml(U.t("common.no_results")) + "</td></tr>";
        return;
      }

      accTable.innerHTML = filtered.map(function (a) {
        var noteHtml = a.status === "suspended" ? renderNoteBox("adm.mod.suspend_prefix", a.reasonKey, a.customNote) : "";
        var toggleBtn = a.status === "active"
          ? '<button type="button" class="btn btn-sm btn-outline-warning" data-suspend-id="' + U.escapeHtml(a.id) + '">' + U.escapeHtml(U.t("adm.mod.suspend")) + "</button>"
          : '<button type="button" class="btn btn-sm btn-outline-success" data-restore-id="' + U.escapeHtml(a.id) + '">' + U.escapeHtml(U.t("adm.mod.restore")) + "</button>";

        return (
          "<tr>" +
            '<td><div class="fw-semibold">' + U.escapeHtml(U.pickText(a.name, lang)) + '</div><div class="small text-secondary">' + U.escapeHtml(a.email) + "</div>" + noteHtml + "</td>" +
            "<td>" + rolePill(a.role) + "</td>" +
            '<td class="small text-secondary">' + U.escapeHtml(U.pickText(a.info, lang)) + "</td>" +
            "<td>" + adminBadge(a.status) + "</td>" +
            '<td><div class="d-flex flex-wrap gap-1">' + toggleBtn +
              '<button type="button" class="btn btn-sm btn-outline-danger" data-del-acc-id="' + U.escapeHtml(a.id) + '" title="' + U.escapeHtml(U.t("common.delete")) + '"><i class="bi bi-trash"></i></button>' +
            "</div></td>" +
          "</tr>"
        );
      }).join("");

      accTable.querySelectorAll("[data-suspend-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var id = btn.getAttribute("data-suspend-id");
          var list = U.loadSession(ACC_KEY, DEFAULT_ACCOUNTS);
          var item = list.find(function (x) { return x.id === id; });
          if (item && suspendCtrl) {
            suspendCtrl.open(id, U.pickText(item.name, U.getLang()) + " (" + item.email + ")");
          }
        });
      });

      accTable.querySelectorAll("[data-restore-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var id = btn.getAttribute("data-restore-id");
          var list = U.loadSession(ACC_KEY, DEFAULT_ACCOUNTS);
          var item = list.find(function (x) { return x.id === id; });
          if (item) {
            item.status = "active";
            item.reasonKey = "";
            item.customNote = "";
            U.saveSession(ACC_KEY, list);
            showToast("adm.mod.toast_updated");
            renderAccounts();
          }
        });
      });

      accTable.querySelectorAll("[data-del-acc-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (!window.confirm(U.t("adm.mod.confirm_del_acc"))) return;
          var id = btn.getAttribute("data-del-acc-id");
          var list = U.loadSession(ACC_KEY, DEFAULT_ACCOUNTS).filter(function (x) { return x.id !== id; });
          U.saveSession(ACC_KEY, list);
          showToast("adm.mod.toast_deleted");
          renderAccounts();
        });
      });
    }

    function renderPosts() {
      var lang = U.getLang();
      var posts = U.loadSession(POST_KEY, DEFAULT_POSTS);
      var flaggedCount = posts.filter(function (p) { return p.status === "flagged"; }).length;
      document.getElementById("admTabPostBadge").textContent = String(flaggedCount);

      var st = postStatusFilter.value;
      var filtered = posts.filter(function (p) { return st === "all" || p.status === st; });

      if (filtered.length === 0) {
        postsList.innerHTML = '<div class="col-12"><div class="panel-card p-5 text-center text-secondary">' + U.escapeHtml(U.t("common.no_results")) + "</div></div>";
        return;
      }

      postsList.innerHTML = filtered.map(function (p) {
        var flagBox = p.status === "flagged" && p.flagReason
          ? '<div class="small mt-2 px-2 py-1 rounded bg-warning-subtle text-warning-emphasis border border-warning-subtle"><strong>' + U.escapeHtml(U.t("adm.mod.flag_prefix")) + ":</strong> " + U.escapeHtml(U.pickText(p.flagReason, lang)) + "</div>"
          : "";

        var dismissBtn = p.status === "flagged"
          ? '<button type="button" class="btn btn-sm btn-outline-success" data-dismiss-id="' + U.escapeHtml(p.id) + '"><i class="bi bi-check2 me-1"></i>' + U.escapeHtml(U.t("adm.mod.dismiss_flag")) + "</button>"
          : "";

        return (
          '<div class="col-lg-6">' +
            '<div class="panel-card p-4 h-100 d-flex flex-column">' +
              '<div class="d-flex justify-content-between align-items-start gap-2 mb-2">' +
                '<h3 class="h6 fw-bold mb-0">' + U.escapeHtml(U.pickText(p.title, lang)) + "</h3>" +
                adminBadge(p.status) +
              "</div>" +
              '<div class="small text-secondary mb-2"><i class="bi bi-building me-1"></i>' + U.escapeHtml(U.pickText(p.company, lang)) + "</div>" +
              '<div class="d-flex flex-wrap gap-2 small text-secondary mb-1">' +
                '<span class="tag-pill">' + U.escapeHtml(U.t("spec." + p.spec)) + "</span>" +
                '<span class="badge sample-badge"><i class="bi bi-geo-alt me-1"></i>' + U.escapeHtml(U.t("city." + p.city)) + "</span>" +
                '<span><i class="bi bi-calendar-event me-1"></i>' + U.escapeHtml(p.date) + "</span>" +
              "</div>" +
              flagBox +
              '<div class="d-flex flex-wrap gap-2 mt-3">' + dismissBtn +
                '<button type="button" class="btn btn-sm btn-outline-danger" data-del-post-id="' + U.escapeHtml(p.id) + '"><i class="bi bi-trash me-1"></i>' + U.escapeHtml(U.t("adm.mod.delete_post")) + "</button>" +
              "</div>" +
            "</div>" +
          "</div>"
        );
      }).join("");

      postsList.querySelectorAll("[data-dismiss-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var id = btn.getAttribute("data-dismiss-id");
          var list = U.loadSession(POST_KEY, DEFAULT_POSTS);
          var p = list.find(function (x) { return x.id === id; });
          if (p) {
            p.status = "published";
            p.flagReason = null;
            U.saveSession(POST_KEY, list);
            showToast("adm.mod.toast_updated");
            renderPosts();
          }
        });
      });

      postsList.querySelectorAll("[data-del-post-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (!window.confirm(U.t("adm.mod.confirm_del_post"))) return;
          var id = btn.getAttribute("data-del-post-id");
          var list = U.loadSession(POST_KEY, DEFAULT_POSTS).filter(function (x) { return x.id !== id; });
          U.saveSession(POST_KEY, list);
          showToast("adm.mod.toast_deleted");
          renderPosts();
        });
      });
    }

    accSearch.addEventListener("input", renderAccounts);
    accRoleFilter.addEventListener("change", renderAccounts);
    accStatusFilter.addEventListener("change", renderAccounts);
    postStatusFilter.addEventListener("change", renderPosts);

    renderAccounts();
    renderPosts();
    document.addEventListener("unitrain:rlang", function () {
      renderAccounts();
      renderPosts();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    U.initShell();
    initDashboard();
    initApprovals();
    initDepartments();
    initModeration();
  });
})();