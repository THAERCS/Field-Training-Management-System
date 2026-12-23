(function () {
  var LANG_KEY = "unitrain_lang";
  var BS_LTR = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css";
  var BS_RTL = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.rtl.min.css";

  var APPS_KEY = "unitrain_demo_apps";
  var TASKS_KEY = "unitrain_demo_tasks";
  var MSG_KEY = "unitrain_student_messages";

  var I18N = {
    en: {
      "brand.name": "UniTrain",
      "brand.sub": "Field Training Platform",
      "lang.switch": "العربية",
      "common.menu": "Toggle sidebar",
      "common.signout": "Sign Out",
      "common.home": "Main Site",
      "common.preview_note": "Preview Mode — sample records are displayed locally. Live database operations will connect once the ASP.NET Core Web API is built.",
      "common.all": "All",
      "common.search": "Search",
      "common.reset": "Reset",
      "common.close": "Close",
      "common.cancel": "Cancel",
      "common.submit": "Submit",
      "common.view_all": "View All",
      "common.no_results": "No matching records found.",

      "st.badge": "Student Portal",
      "st.nav.dashboard": "Overview",
      "st.nav.opportunities": "Internship Opportunities",
      "st.nav.tasks": "Training Tasks",
      "st.nav.messages": "Messages & Files",
      "st.user.name": "Omar Khaled",
      "st.user.meta": "ID: 2022104501 · Computer Science · GPA 3.25",

      "st.title.dashboard": "Student Dashboard — UniTrain",
      "st.title.opportunities": "Internship Opportunities — UniTrain",
      "st.title.tasks": "Training Tasks — UniTrain",
      "st.title.messages": "Messages & Files — UniTrain",

      "st.dash.heading": "Student Overview",
      "st.dash.sub": "Track your applications, assigned tasks, and supervisor communication.",
      "st.kpi.opps": "Open Opportunities",
      "st.kpi.apps": "My Applications",
      "st.kpi.tasks": "Pending Tasks",
      "st.kpi.msgs": "Unread Messages",
      "st.placement.title": "Current Training Placement",
      "st.placement.active": "Approved Placement",
      "st.placement.desc": "Your training placement at Sample Cloud Solutions has been approved by both the company and your university supervisor.",
      "st.placement.company": "Company",
      "st.placement.company_val": "Sample Cloud Solutions",
      "st.placement.supervisor": "University Supervisor",
      "st.placement.supervisor_val": "Dr. Rami Mansour",
      "st.placement.city": "Location",
      "st.placement.cta_tasks": "Go to Tasks",
      "st.placement.cta_msgs": "Message Supervisor",
      "st.apps.title": "My Applications",
      "st.apps.col_company": "Company",
      "st.apps.col_role": "Position",
      "st.apps.col_city": "City",
      "st.apps.col_date": "Applied",
      "st.apps.col_status": "Status",

      "st.opps.heading": "Internship Opportunities",
      "st.opps.sub": "Filter available training positions by city and specialization.",
      "st.opps.search_ph": "Search by title or company...",
      "st.opps.city": "City",
      "st.opps.spec": "Specialization",
      "st.opps.count": "Showing",
      "st.opps.results": "opportunities",
      "st.opps.duration": "Duration",
      "st.opps.mode": "Mode",
      "st.opps.apply": "Apply Now",
      "st.opps.applied": "Applied (Pending)",
      "st.opps.modal_title": "Submit Internship Application",
      "st.opps.modal_note": "Short Note to Company",
      "st.opps.modal_note_ph": "Briefly mention why you are interested in this role...",
      "st.opps.modal_cv": "Attach CV (Optional Preview)",
      "st.opps.modal_confirm": "Send Application",
      "st.opps.toast_ok": "Preview application submitted! Status updated locally for this session.",

      "st.tasks.heading": "Training Tasks",
      "st.tasks.sub": "View tasks assigned by your university and company supervisors and submit files.",
      "st.tasks.filter_status": "Status",
      "st.tasks.filter_source": "Assigned By",
      "st.tasks.due": "Due",
      "st.tasks.submit_btn": "Submit Work",
      "st.tasks.resubmit_btn": "Update Submission",
      "st.tasks.submitted_file": "Attached",
      "st.tasks.modal_title": "Submit Task Deliverable",
      "st.tasks.modal_note": "Submission Notes",
      "st.tasks.modal_note_ph": "Summarize what you completed...",
      "st.tasks.modal_file": "Attach File or Image (PDF, DOCX, PNG, JPG)",
      "st.tasks.modal_confirm": "Confirm Submission",
      "st.tasks.toast_ok": "Task marked as submitted in preview mode!",

      "st.msgs.heading": "Messages & Attachments",
      "st.msgs.sub": "Communicate directly with your university supervisor and company supervisor.",
      "st.msgs.conversations": "Conversations",
      "st.msgs.placeholder": "Write a message...",
      "st.msgs.attach": "Attach file or image",
      "st.msgs.attachment_only": "Attachment",
      "st.msgs.send": "Send",
      "st.msgs.remove": "Remove attachment",
      "st.msgs.sent_note": "Preview saved",

      "status.approved": "Approved",
      "status.pending": "Pending",
      "status.rejected": "Rejected",
      "status.submitted": "Submitted",
      "status.reviewed": "Reviewed",

      "source.university": "University Supervisor",
      "source.company": "Company Supervisor",

      "city.amman": "Amman",
      "city.zarqa": "Zarqa",
      "city.irbid": "Irbid",
      "city.aqaba": "Aqaba",

      "spec.ai": "Artificial Intelligence",
      "spec.cyber": "Cybersecurity",
      "spec.se": "Software Engineering",
      "spec.cs": "Computer Science",
      "spec.ds": "Data Science",
      "spec.networks": "Networks"
    },
    ar: {
      "brand.name": "UniTrain",
      "brand.sub": "منصة التدريب الميداني",
      "lang.switch": "English",
      "common.menu": "فتح أو إغلاق القائمة",
      "common.signout": "تسجيل الخروج",
      "common.home": "الموقع الرئيسي",
      "common.preview_note": "وضع معاينة — البيانات المعروضة تجريبية ومحفوظة محلياً. سيتم ربط العمليات الحقيقية بعد بناء الـ ASP.NET Core Web API.",
      "common.all": "الكل",
      "common.search": "بحث",
      "common.reset": "إعادة ضبط",
      "common.close": "إغلاق",
      "common.cancel": "إلغاء",
      "common.submit": "إرسال",
      "common.view_all": "عرض الكل",
      "common.no_results": "لا توجد نتائج مطابقة لخيارات البحث.",

      "st.badge": "بوابة الطالب",
      "st.nav.dashboard": "نظرة عامة",
      "st.nav.opportunities": "فرص التدريب",
      "st.nav.tasks": "مهام التدريب",
      "st.nav.messages": "الرسائل والملفات",
      "st.user.name": "عمر خالد",
      "st.user.meta": "الرقم: 2022104501 · علم الحاسوب · المعدل 3.25",

      "st.title.dashboard": "لوحة الطالب — UniTrain",
      "st.title.opportunities": "فرص التدريب — UniTrain",
      "st.title.tasks": "مهام التدريب — UniTrain",
      "st.title.messages": "الرسائل والملفات — UniTrain",

      "st.dash.heading": "نظرة عامة للطالب",
      "st.dash.sub": "تابع طلبات التدريب والمهام المطلوبة والتواصل مع المشرفين.",
      "st.kpi.opps": "الفرص المتاحة",
      "st.kpi.apps": "طلباتي المقدّمة",
      "st.kpi.tasks": "المهام قيد الانتظار",
      "st.kpi.msgs": "رسائل غير مقروءة",
      "st.placement.title": "حالة التدريب الحالية",
      "st.placement.active": "تدريب معتمد",
      "st.placement.desc": "تم اعتماد تدريبك لدى حلول السحابة (نموذج) من قِبل الشركة والمشرف الجامعي.",
      "st.placement.company": "الشركة",
      "st.placement.company_val": "حلول السحابة (نموذج)",
      "st.placement.supervisor": "المشرف الجامعي",
      "st.placement.supervisor_val": "د. رامي منصور",
      "st.placement.city": "الموقع",
      "st.placement.cta_tasks": "الانتقال للمهام",
      "st.placement.cta_msgs": "مراسلة المشرف",
      "st.apps.title": "طلباتي المقدّمة",
      "st.apps.col_company": "الشركة",
      "st.apps.col_role": "المسمّى التدريبي",
      "st.apps.col_city": "المدينة",
      "st.apps.col_date": "تاريخ التقديم",
      "st.apps.col_status": "الحالة",

      "st.opps.heading": "فرص التدريب المتاحة",
      "st.opps.sub": "ابحث وفلتر فرص التدريب حسب المدينة والتخصص.",
      "st.opps.search_ph": "ابحث باسم الفرصة أو الشركة...",
      "st.opps.city": "المدينة",
      "st.opps.spec": "التخصص",
      "st.opps.count": "عرض",
      "st.opps.results": "فرصة",
      "st.opps.duration": "المدة",
      "st.opps.mode": "النمط",
      "st.opps.apply": "تقديم طلب",
      "st.opps.applied": "تم التقديم (قيد المراجعة)",
      "st.opps.modal_title": "تقديم طلب تدريب",
      "st.opps.modal_note": "ملاحظة مختصرة للشركة",
      "st.opps.modal_note_ph": "اكتب سبب اهتمامك بهذه الفرصة بشكل موجز...",
      "st.opps.modal_cv": "إرفاق السيرة الذاتية (معاينة اختيارية)",
      "st.opps.modal_confirm": "إرسال الطلب",
      "st.opps.toast_ok": "تم تسجيل طلب المعاينة محلياً وتحديث الحالة لهذه الجلسة!",

      "st.tasks.heading": "مهام التدريب",
      "st.tasks.sub": "استعرض المهام الواردة من المشرف الجامعي ومشرف الشركة وسلّم الملفات المطلوبة.",
      "st.tasks.filter_status": "الحالة",
      "st.tasks.filter_source": "الجهة المرسِلة",
      "st.tasks.due": "الموعد",
      "st.tasks.submit_btn": "تسليم المهمة",
      "st.tasks.resubmit_btn": "تحديث التسليم",
      "st.tasks.submitted_file": "المرفق",
      "st.tasks.modal_title": "تسليم مرفق المهمة",
      "st.tasks.modal_note": "ملاحظات التسليم",
      "st.tasks.modal_note_ph": "لخّص ما أنجزته في هذه المهمة...",
      "st.tasks.modal_file": "إرفاق ملف أو صورة (PDF, DOCX, PNG, JPG)",
      "st.tasks.modal_confirm": "تأكيد التسليم",
      "st.tasks.toast_ok": "تم تحديث حالة المهمة إلى (تم التسليم) في وضع المعاينة!",

      "st.msgs.heading": "الرسائل والمرفقات",
      "st.msgs.sub": "تواصل مباشرة مع المشرف الجامعي ومشرف الشركة وأرفق الملفات والصور.",
      "st.msgs.conversations": "المحادثات",
      "st.msgs.placeholder": "اكتب رسالتك هنا...",
      "st.msgs.attach": "إرفاق ملف أو صورة",
      "st.msgs.attachment_only": "مرفق",
      "st.msgs.send": "إرسال",
      "st.msgs.remove": "إزالة المرفق",
      "st.msgs.sent_note": "محفوظ بالمعاينة",

      "status.approved": "مقبول",
      "status.pending": "قيد الانتظار",
      "status.rejected": "مرفوض",
      "status.submitted": "تم التسليم",
      "status.reviewed": "تمت المراجعة",

      "source.university": "المشرف الجامعي",
      "source.company": "مشرف الشركة",

      "city.amman": "عمّان",
      "city.zarqa": "الزرقاء",
      "city.irbid": "إربد",
      "city.aqaba": "العقبة",

      "spec.ai": "الذكاء الاصطناعي",
      "spec.cyber": "الأمن السيبراني",
      "spec.se": "هندسة البرمجيات",
      "spec.cs": "علم الحاسوب",
      "spec.ds": "علم البيانات",
      "spec.networks": "الشبكات"
    }
  };

  var DEMO_OPPS = [
    {
      id: "opp-1",
      city: "amman",
      spec: "ai",
      duration: { en: "8 Weeks", ar: "8 أسابيع" },
      mode: { en: "Hybrid", ar: "مدمج" },
      title: { en: "AI & Machine Learning Intern", ar: "متدرب ذكاء اصطناعي وتعلّم آلي" },
      company: { en: "Sample Tech Labs", ar: "مختبرات تقنية (نموذج)" },
      desc: {
        en: "Work on dataset preparation, model evaluation, and Python automation workflows with senior engineers.",
        ar: "المساعدة في تجهيز البيانات وتقييم النماذج وأتمتة المهام بـ Python مع فريق الهندسة."
      }
    },
    {
      id: "opp-2",
      city: "amman",
      spec: "cyber",
      duration: { en: "8 Weeks", ar: "8 أسابيع" },
      mode: { en: "On-site", ar: "حضوري" },
      title: { en: "Cybersecurity Analyst Intern", ar: "متدرب تحليل أمن سيبراني" },
      company: { en: "Sample Shield Systems", ar: "أنظمة الحماية (نموذج)" },
      desc: {
        en: "Support vulnerability assessments, SIEM log reviews, and enterprise security documentation.",
        ar: "دعم فحص الثغرات ومراقبة السجلات وتوثيق سياسات الأمان في بيئات المؤسسات."
      }
    },
    {
      id: "opp-3",
      city: "zarqa",
      spec: "se",
      duration: { en: "10 Weeks", ar: "10 أسابيع" },
      mode: { en: "On-site", ar: "حضوري" },
      title: { en: "Full Stack Web Developer Intern", ar: "متدرب تطوير ويب Full Stack" },
      company: { en: "Sample Cloud Solutions", ar: "حلول السحابة (نموذج)" },
      desc: {
        en: "Build responsive Bootstrap interfaces and REST APIs using C#, ASP.NET Core, and SQL Server.",
        ar: "تطوير واجهات Bootstrap متجاوبة ونقاط REST API باستخدام C# وASP.NET Core وSQL Server."
      }
    },
    {
      id: "opp-4",
      city: "irbid",
      spec: "cs",
      duration: { en: "8 Weeks", ar: "8 أسابيع" },
      mode: { en: "Hybrid", ar: "مدمج" },
      title: { en: "Software Systems & QA Intern", ar: "متدرب أنظمة برمجية وضمان جودة" },
      company: { en: "North Valley Tech (Sample)", ar: "تقنيات الشمال (نموذج)" },
      desc: {
        en: "Participate in backend unit testing, algorithm optimization, and technical documentation.",
        ar: "المشاركة في اختبارات الأنظمة وتحسين الأداء وكتابة التوثيق التقني."
      }
    },
    {
      id: "opp-5",
      city: "aqaba",
      spec: "ds",
      duration: { en: "6 Weeks", ar: "6 أسابيع" },
      mode: { en: "On-site", ar: "حضوري" },
      title: { en: "Data Analytics & BI Intern", ar: "متدرب تحليل بيانات وذكاء أعمال" },
      company: { en: "Red Sea Digital (Sample)", ar: "البحر الأحمر الرقمية (نموذج)" },
      desc: {
        en: "Clean operational datasets, write SQL queries, and create clear KPI dashboards for management.",
        ar: "تنظيف البيانات التشغيلية وكتابة استعلامات SQL وتصميم لوحات مؤشرات الأداء."
      }
    },
    {
      id: "opp-6",
      city: "zarqa",
      spec: "networks",
      duration: { en: "8 Weeks", ar: "8 أسابيع" },
      mode: { en: "On-site", ar: "حضوري" },
      title: { en: "Network & Infrastructure Intern", ar: "متدرب شبكات وبنية تحتية" },
      company: { en: "CoreLink Jordan (Sample)", ar: "كورلينك الأردن (نموذج)" },
      desc: {
        en: "Assist with switch configuration, LAN troubleshooting, VLAN planning, and uptime monitoring.",
        ar: "المساعدة في إعداد المبدّلات وحل أعطال الشبكات المحلية ومراقبة جاهزية الاتصال."
      }
    }
  ];

  var DEFAULT_APPS = [
    { oppId: "opp-3", date: "2026-12-18", status: "approved", note: "", cvFile: "Omar_Khaled_CV.pdf" },
    { oppId: "opp-1", date: "2026-12-20", status: "pending", note: "", cvFile: "" }
  ];

  var DEFAULT_TASKS = [
    {
      id: "tsk-1",
      source: "university",
      due: "2026-12-28",
      status: "pending",
      title: { en: "Submit Signed Training Agreement", ar: "رفع اتفاقية التدريب الموقّعة" },
      desc: {
        en: "Upload a scanned PDF or clear image of the agreement signed by the company supervisor.",
        ar: "ارفع نسخة PDF أو صورة واضحة من اتفاقية التدريب الموقّعة من مشرف الشركة."
      },
      fileName: ""
    },
    {
      id: "tsk-2",
      source: "company",
      due: "2026-12-30",
      status: "pending",
      title: { en: "Week 1 Environment Setup Report", ar: "تقرير تهيئة بيئة العمل للأسبوع الأول" },
      desc: {
        en: "Document the tools installed (Git, VS Code, SQL Server) and include a screenshot of your local run.",
        ar: "وثّق الأدوات التي تم تثبيتها وأرفق لقطة شاشة لتشغيل المشروع محلياً."
      },
      fileName: ""
    },
    {
      id: "tsk-3",
      source: "university",
      due: "2026-12-20",
      status: "reviewed",
      title: { en: "Update Academic Profile & CV", ar: "تحديث الملف الأكاديمي والسيرة الذاتية" },
      desc: {
        en: "Confirm your residence city, phone number, and upload your latest CV before starting applications.",
        ar: "تأكد من بيانات السكن ورقم الهاتف وارفع أحدث نسخة من سيرتك الذاتية."
      },
      fileName: "Student_CV_2026.pdf"
    }
  ];

  var DEFAULT_CONVERSATIONS = [
    {
      id: "conv-sup",
      initials: "RM",
      name: { en: "Dr. Rami Mansour", ar: "د. رامي منصور" },
      roleKey: "source.university",
      unread: 1,
      messages: [
        {
          dir: "in",
          time: "10:15 AM",
          text: {
            en: "Hello Omar, please upload the signed agreement before Sunday so I can keep your file complete.",
            ar: "مرحباً عمر، يرجى رفع الاتفاقية الموقّعة قبل يوم الأحد لاستكمال ملف التدريب."
          },
          attachment: { name: "Training_Plan_Template.pdf", type: "file", dataUrl: "" }
        },
        {
          dir: "out",
          time: "10:42 AM",
          text: {
            en: "Sure Doctor, I will scan it right after the company orientation and upload it here.",
            ar: "أكيد دكتور، رح أصوّرها وأرفعها هنا مباشرة بعد الجلسة التعريفية مع الشركة."
          }
        }
      ]
    },
    {
      id: "conv-co",
      initials: "NH",
      name: { en: "Nour Al-Hasan", ar: "نور الحسن" },
      roleKey: "source.company",
      unread: 1,
      messages: [
        {
          dir: "in",
          time: "Yesterday",
          text: {
            en: "Welcome aboard! Your first task covers setting up the local ASP.NET Core environment and SQL Server.",
            ar: "أهلاً بك في الفريق! مهمتك الأولى تتعلق بتجهيز بيئة ASP.NET Core وSQL Server على جهازك."
          }
        }
      ]
    }
  ];

  function todayIso() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getLang() {
    return localStorage.getItem(LANG_KEY) === "ar" ? "ar" : "en";
  }

  function t(key) {
    var lang = getLang();
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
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
      // Ignore storage quota errors in preview mode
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

    var titleKey = document.body.getAttribute("data-d-title");
    if (titleKey) document.title = t(titleKey);

    document.querySelectorAll("[data-d-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-d-i18n"));
    });

    document.querySelectorAll("[data-d-ph]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-d-ph")));
    });

    document.querySelectorAll("[data-d-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-d-aria")));
    });

    document.querySelectorAll("[data-d-title-attr]").forEach(function (el) {
      el.setAttribute("title", t(el.getAttribute("data-d-title-attr")));
    });

    document.dispatchEvent(new CustomEvent("unitrain:dlang", { detail: { lang: target } }));
  }

  function statusBadgeHtml(status) {
    return '<span class="badge rounded-pill badge-status-' + status + '">' + escapeHtml(t("status." + status)) + "</span>";
  }

  function getOppById(id) {
    return DEMO_OPPS.find(function (o) { return o.id === id; });
  }

  function initSidebar() {
    var sidebar = document.getElementById("dashboardSidebar");
    var backdrop = document.getElementById("sidebarBackdrop");
    if (!sidebar || !backdrop) return;

    document.querySelectorAll("[data-sidebar-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var willOpen = !sidebar.classList.contains("open");
        sidebar.classList.toggle("open", willOpen);
        backdrop.classList.toggle("show", willOpen);
      });
    });

    backdrop.addEventListener("click", function () {
      sidebar.classList.remove("open");
      backdrop.classList.remove("show");
    });
  }

  /* Page: student/dashboard.html */
  function initStudentDashboard() {
    var tbody = document.getElementById("studentRecentApps");
    if (!tbody) return;

    function render() {
      var lang = getLang();
      var apps = loadSession(APPS_KEY, DEFAULT_APPS);
      var tasks = loadSession(TASKS_KEY, DEFAULT_TASKS);
      var convs = loadSession(MSG_KEY, DEFAULT_CONVERSATIONS);
      var pendingTasks = tasks.filter(function (tk) { return tk.status === "pending"; }).length;
      var unread = convs.reduce(function (acc, c) { return acc + c.unread; }, 0);

      document.getElementById("kpiOpps").textContent = String(DEMO_OPPS.length);
      document.getElementById("kpiApps").textContent = String(apps.length);
      document.getElementById("kpiTasks").textContent = String(pendingTasks);
      document.getElementById("kpiUnread").textContent = String(unread);

      tbody.innerHTML = apps.map(function (app) {
        var opp = getOppById(app.oppId);
        if (!opp) return "";
        var cvChip = app.cvFile
          ? '<div class="small text-primary mt-1"><i class="bi bi-paperclip me-1"></i>' + escapeHtml(app.cvFile) + "</div>"
          : "";
        return (
          "<tr>" +
            "<td class=\"fw-semibold\">" + escapeHtml(opp.company[lang]) + "</td>" +
            "<td><div>" + escapeHtml(opp.title[lang]) + "</div>" + cvChip + "</td>" +
            "<td>" + escapeHtml(t("city." + opp.city)) + "</td>" +
            "<td class=\"text-secondary small\">" + escapeHtml(app.date) + "</td>" +
            "<td>" + statusBadgeHtml(app.status) + "</td>" +
          "</tr>"
        );
      }).join("");
    }

    render();
    document.addEventListener("unitrain:dlang", render);
  }

  /* Page: student/opportunities.html */
  function initStudentOpportunities() {
    var grid = document.getElementById("oppGrid");
    if (!grid) return;

    var searchEl = document.getElementById("oppSearch");
    var cityEl = document.getElementById("oppCityFilter");
    var specEl = document.getElementById("oppSpecFilter");
    var resetEl = document.getElementById("oppResetBtn");
    var countEl = document.getElementById("oppResultsCount");
    var toastEl = document.getElementById("oppToast");
    var modalEl = document.getElementById("applyModal");
    var modal = modalEl ? bootstrap.Modal.getOrCreateInstance(modalEl) : null;
    var selectedOppId = null;

    function render() {
      var lang = getLang();
      var apps = loadSession(APPS_KEY, DEFAULT_APPS);
      var appliedSet = {};
      apps.forEach(function (a) { appliedSet[a.oppId] = true; });

      var q = searchEl.value.trim().toLowerCase();
      var city = cityEl.value;
      var spec = specEl.value;

      var filtered = DEMO_OPPS.filter(function (o) {
        if (city !== "all" && o.city !== city) return false;
        if (spec !== "all" && o.spec !== spec) return false;
        if (q) {
          var hay = (o.title.en + " " + o.title.ar + " " + o.company.en + " " + o.company.ar).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      countEl.textContent = String(filtered.length);

      if (filtered.length === 0) {
        grid.innerHTML =
          '<div class="col-12"><div class="panel-card p-5 text-center text-secondary">' +
          '<i class="bi bi-search fs-2 d-block mb-2 opacity-50"></i>' +
          escapeHtml(t("common.no_results")) + "</div></div>";
        return;
      }

      grid.innerHTML = filtered.map(function (o) {
        var applied = !!appliedSet[o.id];
        return (
          '<div class="col-md-6 col-xl-4">' +
            '<div class="surface-card p-4 h-100 d-flex flex-column">' +
              '<div class="d-flex justify-content-between align-items-center gap-2 mb-3">' +
                '<span class="tag-pill">' + escapeHtml(t("spec." + o.spec)) + "</span>" +
                '<span class="badge sample-badge">' + escapeHtml(o.mode[lang]) + "</span>" +
              "</div>" +
              '<h3 class="h6 fw-bold mb-1">' + escapeHtml(o.title[lang]) + "</h3>" +
              '<div class="small text-secondary mb-1"><i class="bi bi-building me-1"></i>' + escapeHtml(o.company[lang]) + "</div>" +
              '<div class="d-flex flex-wrap gap-3 small text-secondary mb-3">' +
                '<span><i class="bi bi-geo-alt me-1"></i>' + escapeHtml(t("city." + o.city)) + "</span>" +
                '<span><i class="bi bi-clock me-1"></i>' + escapeHtml(o.duration[lang]) + "</span>" +
              "</div>" +
              '<p class="small text-secondary mb-4">' + escapeHtml(o.desc[lang]) + "</p>" +
              (applied
                ? '<button type="button" class="btn btn-sm btn-success mt-auto" disabled><i class="bi bi-check2-circle me-1"></i>' + escapeHtml(t("st.opps.applied")) + "</button>"
                : '<button type="button" class="btn btn-sm btn-brand mt-auto" data-apply-id="' + escapeHtml(o.id) + '">' + escapeHtml(t("st.opps.apply")) + "</button>") +
            "</div>" +
          "</div>"
        );
      }).join("");

      grid.querySelectorAll("[data-apply-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          selectedOppId = btn.getAttribute("data-apply-id");
          var opp = getOppById(selectedOppId);
          if (!opp || !modal) return;
          document.getElementById("applyOppTitle").textContent = opp.title[getLang()] + " — " + opp.company[getLang()];
          document.getElementById("applyNote").value = "";
          document.getElementById("applyFile").value = "";
          modal.show();
        });
      });
    }

    document.getElementById("applyConfirmBtn").addEventListener("click", function () {
      if (!selectedOppId) return;
      var apps = loadSession(APPS_KEY, DEFAULT_APPS);
      var exists = apps.some(function (a) { return a.oppId === selectedOppId; });
      if (!exists) {
        var noteVal = document.getElementById("applyNote").value.trim();
        var fileInput = document.getElementById("applyFile");
        var fileObj = fileInput.files && fileInput.files[0];
        apps.unshift({
          oppId: selectedOppId,
          date: todayIso(),
          status: "pending",
          note: noteVal,
          cvFile: fileObj ? fileObj.name : ""
        });
        saveSession(APPS_KEY, apps);
      }
      if (modal) modal.hide();
      toastEl.classList.remove("d-none");
      render();
    });

    searchEl.addEventListener("input", render);
    cityEl.addEventListener("change", render);
    specEl.addEventListener("change", render);
    resetEl.addEventListener("click", function () {
      searchEl.value = "";
      cityEl.value = "all";
      specEl.value = "all";
      render();
    });

    render();
    document.addEventListener("unitrain:dlang", render);
  }

  /* Page: student/tasks.html */
  function initStudentTasks() {
    var container = document.getElementById("tasksContainer");
    if (!container) return;

    var statusFilter = document.getElementById("taskStatusFilter");
    var sourceFilter = document.getElementById("taskSourceFilter");
    var toastEl = document.getElementById("taskToast");
    var modalEl = document.getElementById("submitTaskModal");
    var modal = modalEl ? bootstrap.Modal.getOrCreateInstance(modalEl) : null;
    var activeTaskId = null;

    function render() {
      var lang = getLang();
      var tasks = loadSession(TASKS_KEY, DEFAULT_TASKS);
      var st = statusFilter.value;
      var src = sourceFilter.value;

      var filtered = tasks.filter(function (tk) {
        if (st !== "all" && tk.status !== st) return false;
        if (src !== "all" && tk.source !== src) return false;
        return true;
      });

      if (filtered.length === 0) {
        container.innerHTML =
          '<div class="col-12"><div class="panel-card p-5 text-center text-secondary">' +
          escapeHtml(t("common.no_results")) + "</div></div>";
        return;
      }

      container.innerHTML = filtered.map(function (tk) {
        var isUniv = tk.source === "university";
        var srcBadge = '<span class="tag-pill"><i class="bi ' + (isUniv ? "bi-mortarboard" : "bi-building") + ' me-1"></i>' + escapeHtml(t("source." + tk.source)) + "</span>";
        var fileLine = tk.fileName
          ? '<div class="small text-primary fw-semibold mb-3"><i class="bi bi-paperclip me-1"></i>' + escapeHtml(t("st.tasks.submitted_file")) + ": " + escapeHtml(tk.fileName) + "</div>"
          : "";
        var actionBtn = tk.status === "reviewed"
          ? ""
          : '<button type="button" class="btn btn-sm ' + (tk.status === "pending" ? "btn-brand" : "btn-outline-brand") + ' mt-auto align-self-start" data-task-id="' + escapeHtml(tk.id) + '">' +
              '<i class="bi bi-upload me-1"></i>' + escapeHtml(t(tk.status === "pending" ? "st.tasks.submit_btn" : "st.tasks.resubmit_btn")) +
            "</button>";

        return (
          '<div class="col-lg-6">' +
            '<div class="panel-card p-4 h-100 d-flex flex-column">' +
              '<div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">' +
                srcBadge + statusBadgeHtml(tk.status) +
              "</div>" +
              '<h3 class="h6 fw-bold mb-1">' + escapeHtml(tk.title[lang]) + "</h3>" +
              '<div class="small text-secondary mb-2"><i class="bi bi-calendar-event me-1"></i>' + escapeHtml(t("st.tasks.due")) + ": " + escapeHtml(tk.due) + "</div>" +
              '<p class="small text-secondary mb-3">' + escapeHtml(tk.desc[lang]) + "</p>" +
              fileLine + actionBtn +
            "</div>" +
          "</div>"
        );
      }).join("");

      container.querySelectorAll("[data-task-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          activeTaskId = btn.getAttribute("data-task-id");
          var tasksNow = loadSession(TASKS_KEY, DEFAULT_TASKS);
          var tk = tasksNow.find(function (x) { return x.id === activeTaskId; });
          if (!tk || !modal) return;
          document.getElementById("submitTaskTitle").textContent = tk.title[getLang()];
          document.getElementById("submitTaskNote").value = "";
          document.getElementById("submitTaskFile").value = "";
          document.getElementById("submitTaskFileInfo").textContent = "";
          modal.show();
        });
      });
    }

    document.getElementById("submitTaskFile").addEventListener("change", function (e) {
      var file = e.target.files && e.target.files[0];
      var info = document.getElementById("submitTaskFileInfo");
      info.textContent = file ? (file.name + " (" + Math.max(1, Math.round(file.size / 1024)) + " KB)") : "";
    });

    document.getElementById("submitTaskConfirmBtn").addEventListener("click", function () {
      if (!activeTaskId) return;
      var tasks = loadSession(TASKS_KEY, DEFAULT_TASKS);
      var tk = tasks.find(function (x) { return x.id === activeTaskId; });
      if (tk) {
        var fileInput = document.getElementById("submitTaskFile");
        var file = fileInput.files && fileInput.files[0];
        tk.status = "submitted";
        if (file) tk.fileName = file.name;
        else if (!tk.fileName) tk.fileName = "submission-note.txt";
        saveSession(TASKS_KEY, tasks);
      }
      if (modal) modal.hide();
      toastEl.classList.remove("d-none");
      render();
    });

    statusFilter.addEventListener("change", render);
    sourceFilter.addEventListener("change", render);
    render();
    document.addEventListener("unitrain:dlang", render);
  }

  /* Page: student/messages.html */
  function initMessagesPage() {
    var listEl = document.getElementById("conversationList");
    if (!listEl) return;

    var conversations = loadSession(MSG_KEY, DEFAULT_CONVERSATIONS);
    var activeId = conversations[0] ? conversations[0].id : null;
    var pendingFile = null;

    var headerName = document.getElementById("chatHeaderName");
    var headerRole = document.getElementById("chatHeaderRole");
    var headerAvatar = document.getElementById("chatHeaderAvatar");
    var msgsEl = document.getElementById("chatMessages");
    var form = document.getElementById("chatForm");
    var input = document.getElementById("chatInput");
    var fileInput = document.getElementById("chatFileInput");
    var previewWrap = document.getElementById("chatAttachmentPreview");
    var previewName = document.getElementById("chatAttachmentName");
    var clearBtn = document.getElementById("chatClearAttachment");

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
          snippet = last.text.raw != null && last.text.raw !== "" ? last.text.raw : (last.text[lang] || "");
          if (!snippet && last.attachment) {
            snippet = t("st.msgs.attachment_only") + ": " + last.attachment.name;
          }
        }
        return (
          '<button type="button" class="conversation-item d-flex align-items-center gap-3 ' + (c.id === activeId ? "active" : "") + '" data-conv-id="' + escapeHtml(c.id) + '">' +
            '<span class="avatar-circle">' + escapeHtml(c.initials) + "</span>" +
            '<span class="flex-grow-1 min-w-0">' +
              '<span class="d-flex justify-content-between align-items-center gap-2">' +
                '<span class="fw-bold small text-truncate">' + escapeHtml(c.name[lang]) + "</span>" +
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
          var conv = conversations.find(function (c) { return c.id === activeId; });
          if (conv && conv.unread > 0) {
            conv.unread = 0;
            saveSession(MSG_KEY, conversations);
          }
          render();
        });
      });
    }

    function renderThread() {
      var lang = getLang();
      var conv = conversations.find(function (c) { return c.id === activeId; });
      if (!conv) return;

      headerAvatar.textContent = conv.initials;
      headerName.textContent = conv.name[lang];
      headerRole.textContent = t(conv.roleKey);

      msgsEl.innerHTML = "";
      conv.messages.forEach(function (m) {
        var bubble = document.createElement("div");
        bubble.className = "msg-bubble " + (m.dir === "out" ? "msg-outgoing" : "msg-incoming");

        var textVal = m.text.raw != null ? m.text.raw : m.text[lang];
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

    function pushMessage(txt, att) {
      var conv = conversations.find(function (c) { return c.id === activeId; });
      if (!conv) return;

      var now = new Date();
      var hh = String(now.getHours()).padStart(2, "0");
      var mm = String(now.getMinutes()).padStart(2, "0");

      conv.messages.push({
        dir: "out",
        time: hh + ":" + mm + " · " + t("st.msgs.sent_note"),
        text: { raw: txt },
        attachment: att
      });

      saveSession(MSG_KEY, conversations);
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
    document.addEventListener("unitrain:dlang", render);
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
    document.querySelectorAll('[data-d-i18n="common.signout"]').forEach(function (el) {
      var link = el.closest("a");
      if (link && !link.dataset.signoutBound) {
        link.dataset.signoutBound = "1";
        link.addEventListener("click", clearPreviewSession);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLang(getLang());
    document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLang(getLang() === "en" ? "ar" : "en");
      });
    });

    initSidebar();
    bindSignOut();
    initStudentDashboard();
    initStudentOpportunities();
    initStudentTasks();
    initMessagesPage();
  });
})();