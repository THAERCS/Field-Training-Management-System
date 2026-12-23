(function () {
  var STORAGE_KEY = "unitrain_lang";
  var BS_LTR = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css";
  var BS_RTL = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.rtl.min.css";

  var TRANSLATIONS = {
    en: {
      "brand.name": "UniTrain",
      "brand.sub": "Field Training Platform",
      "nav.how": "How It Works",
      "nav.roles": "Roles",
      "nav.opps": "Opportunities",
      "nav.signin": "Sign In",
      "nav.register": "Create Account",
      "nav.home": "Home",
      "nav.back_home": "Back to Home",
      "nav.admin": "Admin Portal",
      "lang.switch": "العربية",

      "role.student": "Student",
      "role.supervisor": "University Supervisor",
      "role.company": "Company Supervisor",
      "role.admin": "Administrator",

      "title.home": "UniTrain — Field Training Platform",
      "title.login": "Sign In — UniTrain",
      "title.reg_student": "Student Registration — UniTrain",
      "title.reg_supervisor": "University Supervisor Registration — UniTrain",
      "title.reg_company": "Company Supervisor Registration — UniTrain",
      "title.admin_login": "Admin Portal — UniTrain",

      "hero.badge": "University Field Training Management",
      "hero.title": "Connect Students, Universities, and Companies in One Platform",
      "hero.desc": "UniTrain streamlines field training from verified registration and internship discovery to approvals, task tracking, progress reports, and direct file sharing.",
      "hero.cta_register": "Create Account",
      "hero.cta_login": "Sign In",
      "hero.card_title": "Platform Overview",
      "hero.stat_roles": "Dedicated Portals",
      "hero.stat_roles_val": "4 Roles",
      "hero.stat_verify": "Registration Check",
      "hero.stat_verify_val": "Pre-Verified",
      "hero.stat_lang": "Interface Support",
      "hero.stat_lang_val": "EN / AR",
      "hero.stat_flow": "Supervision Flow",
      "hero.stat_flow_val": "End-to-End",

      "steps.eyebrow": "Workflow",
      "steps.title": "How UniTrain Works",
      "steps.subtitle": "Three structured steps to launch, manage, and complete university field training.",
      "steps.s1_t": "1. Verified Registration",
      "steps.s1_d": "Students and university supervisors verify against academic records; companies register with their commercial registration number for admin approval.",
      "steps.s2_t": "2. Match & Approve",
      "steps.s2_d": "Students filter opportunities by location and specialization, submit requests, and receive approvals from both the company and university supervisor.",
      "steps.s3_t": "3. Track & Evaluate",
      "steps.s3_d": "Exchange tasks, messages, images, and evaluation reports inside one structured workspace throughout the training term.",

      "roles.eyebrow": "Accounts",
      "roles.title": "Built for Every Training Role",
      "roles.subtitle": "Choose your account type to get started with a dedicated registration form.",
      "roles.st_d": "Discover verified internships and stay aligned with both university and company requirements.",
      "roles.st_b1": "Filter opportunities by location and specialization.",
      "roles.st_b2": "Track assigned tasks from university and company.",
      "roles.st_b3": "Send messages, documents, and progress images.",
      "roles.st_cta": "Register as Student",
      "roles.sup_d": "Oversee student placements, monitor company reports, and guide trainees smoothly.",
      "roles.sup_b1": "Approve or reject student company requests.",
      "roles.sup_b2": "Review periodic reports submitted by companies.",
      "roles.sup_b3": "Message students and attach required university files.",
      "roles.sup_cta": "Register as Supervisor",
      "roles.co_d": "Publish internships, review applicants, and manage trainee tasks directly.",
      "roles.co_b1": "Post openings tailored to specific majors.",
      "roles.co_b2": "Approve or reject incoming student applications.",
      "roles.co_b3": "Assign tasks, evaluate progress, and send reports.",
      "roles.co_cta": "Register as Company",

      "opps.eyebrow": "Preview",
      "opps.title": "Featured Internship Opportunities",
      "opps.subtitle": "A preview of how published internships will appear to students inside the platform.",
      "opps.notice": "Static preview data — live search, filters, and applications will connect once the ASP.NET Core Web API is built.",
      "opps.badge_sample": "Preview",
      "opps.apply": "Sign In to Apply",
      "opps.o1_t": "AI & Machine Learning Intern",
      "opps.o1_c": "Sample Tech Labs",
      "opps.o1_loc": "Amman, Jordan",
      "opps.o1_tag": "Artificial Intelligence",
      "opps.o1_d": "Assist with data preparation, model evaluation, and Python automation workflows alongside senior engineers.",
      "opps.o2_t": "Cybersecurity Analyst Intern",
      "opps.o2_c": "Sample Shield Systems",
      "opps.o2_loc": "Amman, Jordan",
      "opps.o2_tag": "Cybersecurity",
      "opps.o2_d": "Support vulnerability assessments, log monitoring, and security documentation for enterprise environments.",
      "opps.o3_t": "Full Stack Web Developer Intern",
      "opps.o3_c": "Sample Cloud Solutions",
      "opps.o3_loc": "Zarqa, Jordan",
      "opps.o3_tag": "Software Engineering",
      "opps.o3_d": "Build responsive web interfaces and REST API endpoints using C#, ASP.NET Core, SQL Server, and JavaScript.",

      "footer.about": "Bilingual university field training platform connecting students, faculty supervisors, and industry partners.",
      "footer.links": "Navigation",
      "footer.accounts": "Registration",
      "footer.security_note": "Administrator access is separate and provisioned securely without public sign-up.",
      "footer.rights": "© 2026 UniTrain — Field Training Management System.",

      "auth.have_account": "Already have an account?",
      "auth.no_account": "Don't have an account yet?",
      "auth.register_as": "Create an account as:",
      "auth.identifier": "Account Identifier",
      "auth.identifier_ph": "University ID / Employee ID / Commercial Reg. No.",
      "auth.identifier_hint": "Your account role is detected automatically upon sign-in.",
      "auth.email": "Email Address",
      "auth.email_ph": "name@example.com",
      "auth.phone": "Phone Number",
      "auth.phone_ph": "+962 7X XXX XXXX",
      "auth.password": "Password",
      "auth.password_ph": "Enter your password",
      "auth.password_hint": "Use at least 8 characters.",
      "auth.confirm_password": "Confirm Password",
      "auth.confirm_ph": "Re-enter your password",
      "auth.show_pw": "Toggle password visibility",
      "auth.preview_success": "Client-side validation passed! Submission will connect to the ASP.NET Core Web API in the backend phase.",
      "auth.preview_login_ok": "Validation passed! Sign-in and automatic role routing will connect to the ASP.NET Core Web API in the backend phase.",

      "login.title": "Sign In to UniTrain",
      "login.subtitle": "Enter your assigned ID number and password. Your role is detected automatically.",
      "login.submit": "Sign In",
      "login.auto_role_note": "Students use their University ID, university supervisors use their Employee ID, and company supervisors use their Commercial Registration Number.",

      "reg_st.title": "Student Registration",
      "reg_st.subtitle": "Create your student account to search and track field training opportunities.",
      "reg_st.uni_id": "University ID",
      "reg_st.uni_id_ph": "e.g., 2022104501",
      "reg_st.uni_id_note": "Your full name, major, and GPA will be retrieved automatically from university records to prevent input errors.",
      "reg_st.residence": "City / Residence",
      "reg_st.residence_ph": "e.g., Zarqa, Jordan",
      "reg_st.submit": "Create Student Account",

      "reg_sup.title": "University Supervisor Registration",
      "reg_sup.subtitle": "Register as a faculty supervisor to manage and approve student training.",
      "reg_sup.emp_id": "Employee / Faculty ID",
      "reg_sup.emp_id_ph": "e.g., FAC-4021",
      "reg_sup.emp_id_note": "Your ID will be verified against university records and activated by an Administrator before access is enabled.",
      "reg_sup.dept": "Supervised Department",
      "reg_sup.dept_ph": "Select a department",
      "reg_sup.submit": "Submit Supervisor Registration",

      "reg_co.title": "Company Supervisor Registration",
      "reg_co.subtitle": "Register using your company's official commercial registration number.",
      "reg_co.cr_no": "Commercial Registration Number",
      "reg_co.cr_no_ph": "e.g., CR-10024589",
      "reg_co.cr_no_note": "Company name, location, and profile details will be completed after your account is verified and activated by an Administrator.",
      "reg_co.phone_label": "Company / Training Contact Phone",
      "reg_co.submit": "Submit Company Registration",

      "dept.cs": "Computer Science",
      "dept.ai": "Artificial Intelligence",
      "dept.cyber": "Cybersecurity",
      "dept.se": "Software Engineering",
      "dept.ds": "Data Science",

      "admin.badge": "Restricted Access",
      "admin.title": "Administrator Portal",
      "admin.subtitle": "Sign in to activate accounts, manage departments, review statistics, and moderate posts.",
      "admin.username": "Admin Username or Email",
      "admin.username_ph": "admin@unitrain.local",
      "admin.submit": "Sign In to Admin Panel",
      "admin.no_signup": "Public sign-up is disabled for administrators. Admin accounts are seeded securely through the database.",
      "admin.preview_ok": "Validation passed! Admin authentication will connect to the secured ASP.NET Core Web API endpoint in the backend phase.",

      "val.required": "This field is required.",
      "val.email": "Please enter a valid email address.",
      "val.phone": "Please enter a valid phone number (at least 8 digits).",
      "val.pw_min": "Password must be at least 8 characters long.",
      "val.pw_match": "Passwords do not match.",
      "val.id_len": "Please enter a valid ID number (at least 4 characters).",
      "val.summary_err": "Please review and fix the highlighted fields."
    },
    ar: {
      "brand.name": "UniTrain",
      "brand.sub": "منصة التدريب الميداني",
      "nav.how": "كيف يعمل",
      "nav.roles": "الأدوار",
      "nav.opps": "فرص التدريب",
      "nav.signin": "تسجيل الدخول",
      "nav.register": "إنشاء حساب",
      "nav.home": "الرئيسية",
      "nav.back_home": "العودة للرئيسية",
      "nav.admin": "بوابة الإدارة",
      "lang.switch": "English",

      "role.student": "طالب",
      "role.supervisor": "مشرف جامعي",
      "role.company": "مشرف شركة",
      "role.admin": "مدير النظام",

      "title.home": "UniTrain — منصة التدريب الميداني",
      "title.login": "تسجيل الدخول — UniTrain",
      "title.reg_student": "تسجيل حساب طالب — UniTrain",
      "title.reg_supervisor": "تسجيل مشرف جامعي — UniTrain",
      "title.reg_company": "تسجيل مشرف شركة — UniTrain",
      "title.admin_login": "بوابة الإدارة — UniTrain",

      "hero.badge": "إدارة التدريب الميداني الجامعي",
      "hero.title": "اربط الطلاب والجامعات والشركات في منصة واحدة منظّمة",
      "hero.desc": "تسهّل منصة UniTrain رحلة التدريب الميداني بالكامل: من التحقق المسبق من الحسابات والبحث عن الفرص، إلى الموافقات ومتابعة المهام والتقارير ومشاركة الملفات.",
      "hero.cta_register": "إنشاء حساب",
      "hero.cta_login": "تسجيل الدخول",
      "hero.card_title": "نظرة عامة على المنصة",
      "hero.stat_roles": "بوابات مخصّصة",
      "hero.stat_roles_val": "4 أدوار",
      "hero.stat_verify": "التحقق عند التسجيل",
      "hero.stat_verify_val": "بيانات موثّقة",
      "hero.stat_lang": "دعم اللغات",
      "hero.stat_lang_val": "عربي / EN",
      "hero.stat_flow": "متابعة التدريب",
      "hero.stat_flow_val": "متكاملة",

      "steps.eyebrow": "آلية العمل",
      "steps.title": "كيف تعمل منصة UniTrain؟",
      "steps.subtitle": "ثلاث خطوات واضحة لبدء التدريب الميداني الجامعي وإدارته وإنهائه بنجاح.",
      "steps.s1_t": "1. تسجيل موثّق",
      "steps.s1_d": "يُتحقق من بيانات الطالب والمشرف الجامعي عبر سجلات الجامعة، وتُسجّل الشركات برقم السجل التجاري بانتظار تفعيل الإدارة.",
      "steps.s2_t": "2. بحث وموافقات",
      "steps.s2_d": "يبحث الطالب عن الفرص حسب الموقع والتخصص ويقدّم طلبه ليحصل على موافقة الشركة والمشرف الجامعي.",
      "steps.s3_t": "3. متابعة وتقييم",
      "steps.s3_d": "تبادل المهام والرسائل والصور وتقارير التقييم داخل مساحة عمل واحدة طوال فترة التدريب.",

      "roles.eyebrow": "الحسابات",
      "roles.title": "مصمّمة لكل أطراف التدريب الميداني",
      "roles.subtitle": "اختر نوع حسابك للانتقال مباشرة إلى صفحة التسجيل المخصّصة لك.",
      "roles.st_d": "اكتشف فرص التدريب المتاحة وتابع متطلبات الجامعة والشركة في مكان واحد.",
      "roles.st_b1": "فلترة الفرص حسب موقع الشركة والتخصص.",
      "roles.st_b2": "متابعة المهام المطلوبة من الجامعة والشركة.",
      "roles.st_b3": "إرسال الرسائل والملفات والصور مباشرة.",
      "roles.st_cta": "التسجيل كطالب",
      "roles.sup_d": "أشرف على طلبات الطلاب وتابع تقارير الشركات ووجّه المتدربين بسهولة.",
      "roles.sup_b1": "الموافقة على طلبات التدريب في الشركات أو رفضها.",
      "roles.sup_b2": "مراجعة التقارير الدورية الواردة من الشركات.",
      "roles.sup_b3": "التواصل مع الطلبة وإرفاق الملفات المطلوبة.",
      "roles.sup_cta": "التسجيل كمشرف جامعي",
      "roles.co_d": "انشر فرص التدريب وراجع المتقدمين وأدر مهام الطلبة المتدربين مباشرة.",
      "roles.co_b1": "نشر فرص تدريب مخصّصة لتخصصات محددة.",
      "roles.co_b2": "قبول أو رفض طلبات الطلاب المتقدمين.",
      "roles.co_b3": "إرسال المهام ومتابعة الإنجاز والتقارير.",
      "roles.co_cta": "التسجيل كمشرف شركة",

      "opps.eyebrow": "معاينة",
      "opps.title": "أبرز فرص التدريب المتاحة",
      "opps.subtitle": "نموذج معاينة يوضّح كيف ستظهر الفرص المنشورة للطلاب داخل المنصة.",
      "opps.notice": "بيانات معاينة ثابتة حالياً — سيتم ربط البحث المباشر والفلترة وتقديم الطلبات فور بناء الـ ASP.NET Core Web API.",
      "opps.badge_sample": "معاينة",
      "opps.apply": "سجّل دخولك للتقديم",
      "opps.o1_t": "متدرب ذكاء اصطناعي وتعلّم آلي",
      "opps.o1_c": "مختبرات تقنية (نموذج)",
      "opps.o1_loc": "عمّان، الأردن",
      "opps.o1_tag": "الذكاء الاصطناعي",
      "opps.o1_d": "المساعدة في تجهيز البيانات وتقييم النماذج وأتمتة المهام باستخدام Python إلى جانب مهندسين ذوي خبرة.",
      "opps.o2_t": "متدرب تحليل أمن سيبراني",
      "opps.o2_c": "أنظمة الحماية (نموذج)",
      "opps.o2_loc": "عمّان، الأردن",
      "opps.o2_tag": "الأمن السيبراني",
      "opps.o2_d": "دعم تقييم الثغرات ومراقبة السجلات وتوثيق إجراءات الأمان في بيئات المؤسسات.",
      "opps.o3_t": "متدرب تطوير ويب Full Stack",
      "opps.o3_c": "حلول السحابة (نموذج)",
      "opps.o3_loc": "الزرقاء، الأردن",
      "opps.o3_tag": "هندسة البرمجيات",
      "opps.o3_d": "بناء واجهات ويب متجاوبة ونقاط REST API باستخدام C# وASP.NET Core وSQL Server وJavaScript.",

      "footer.about": "منصة ثنائية اللغة لإدارة التدريب الميداني الجامعي وربط الطلاب والمشرفين الأكاديميين والشركات.",
      "footer.links": "التنقل",
      "footer.accounts": "إنشاء الحسابات",
      "footer.security_note": "دخول الإدارة منفصل تماماً ولا يتوفر تسجيل عام لحساب الأدمن.",
      "footer.rights": "© 2026 UniTrain — نظام إدارة التدريب الميداني.",

      "auth.have_account": "لديك حساب بالفعل؟",
      "auth.no_account": "ليس لديك حساب بعد؟",
      "auth.register_as": "إنشاء حساب كـ:",
      "auth.identifier": "رقم المعرّف",
      "auth.identifier_ph": "الرقم الجامعي / الرقم الوظيفي / السجل التجاري",
      "auth.identifier_hint": "يتعرّف النظام على نوع حسابك تلقائياً بعد تسجيل الدخول.",
      "auth.email": "البريد الإلكتروني",
      "auth.email_ph": "name@example.com",
      "auth.phone": "رقم الهاتف",
      "auth.phone_ph": "+962 7X XXX XXXX",
      "auth.password": "كلمة المرور",
      "auth.password_ph": "أدخل كلمة المرور",
      "auth.password_hint": "استخدم 8 أحرف على الأقل.",
      "auth.confirm_password": "تأكيد كلمة المرور",
      "auth.confirm_ph": "أعد إدخال كلمة المرور",
      "auth.show_pw": "إظهار أو إخفاء كلمة المرور",
      "auth.preview_success": "تم التحقق من صحة البيانات بنجاح! سيتم ربط الإرسال بالـ ASP.NET Core Web API في مرحلة الباك إند.",
      "auth.preview_login_ok": "تم التحقق من البيانات بنجاح! سيتم ربط تسجيل الدخول وتحديد الدور تلقائياً بالـ Web API في مرحلة الباك إند.",

      "login.title": "تسجيل الدخول إلى UniTrain",
      "login.subtitle": "أدخل رقم المعرّف الخاص بك وكلمة المرور، وسيتم تحديد دورك تلقائياً.",
      "login.submit": "تسجيل الدخول",
      "login.auto_role_note": "الطالب يدخل رقمه الجامعي، والمشرف الجامعي رقمه الوظيفي، ومشرف الشركة رقم السجل التجاري.",

      "reg_st.title": "إنشاء حساب طالب",
      "reg_st.subtitle": "سجّل حسابك للبحث عن فرص التدريب الميداني ومتابعة مهامك.",
      "reg_st.uni_id": "الرقم الجامعي",
      "reg_st.uni_id_ph": "مثال: 2022104501",
      "reg_st.uni_id_note": "سيتم جلب الاسم والتخصص والمعدل تلقائياً من سجلات الجامعة لتجنب أخطاء الإدخال.",
      "reg_st.residence": "المدينة / مكان السكن",
      "reg_st.residence_ph": "مثال: الزرقاء، الأردن",
      "reg_st.submit": "إنشاء حساب الطالب",

      "reg_sup.title": "إنشاء حساب مشرف جامعي",
      "reg_sup.subtitle": "سجّل كمشرف أكاديمي لإدارة طلبات تدريب الطلبة ومراجعتها.",
      "reg_sup.emp_id": "الرقم الوظيفي",
      "reg_sup.emp_id_ph": "مثال: FAC-4021",
      "reg_sup.emp_id_note": "سيتم التحقق من الرقم الوظيفي ومطابقته مع سجلات الجامعة، ثم تفعيل الحساب من قِبل الإدارة.",
      "reg_sup.dept": "القسم المسؤول عن الإشراف",
      "reg_sup.dept_ph": "اختر القسم",
      "reg_sup.submit": "إرسال طلب تسجيل المشرف",

      "reg_co.title": "إنشاء حساب مشرف شركة",
      "reg_co.subtitle": "سجّل باستخدام رقم السجل التجاري الرسمي للشركة أو المؤسسة.",
      "reg_co.cr_no": "رقم السجل التجاري",
      "reg_co.cr_no_ph": "مثال: CR-10024589",
      "reg_co.cr_no_note": "سيتم استكمال اسم الشركة ومكانها وتفاصيلها بعد مراجعة الحساب وتفعيله من قِبل الأدمن.",
      "reg_co.phone_label": "رقم هاتف الشركة أو مسؤول التدريب",
      "reg_co.submit": "إرسال طلب تسجيل الشركة",

      "dept.cs": "علم الحاسوب",
      "dept.ai": "الذكاء الاصطناعي",
      "dept.cyber": "الأمن السيبراني",
      "dept.se": "هندسة البرمجيات",
      "dept.ds": "علم البيانات",

      "admin.badge": "وصول مقيّد",
      "admin.title": "بوابة مدير النظام",
      "admin.subtitle": "سجّل الدخول لتفعيل الحسابات وإدارة الأقسام ومراجعة الإحصائيات والمنشورات.",
      "admin.username": "اسم المستخدم أو البريد الإلكتروني للأدمن",
      "admin.username_ph": "admin@unitrain.local",
      "admin.submit": "الدخول إلى لوحة الإدارة",
      "admin.no_signup": "تم إيقاف إنشاء الحسابات العامة للأدمن. يتم تجهيز حسابات الإدارة بشكل آمن عبر قاعدة البيانات.",
      "admin.preview_ok": "تم التحقق من البيانات بنجاح! سيتم ربط دخول الإدارة بنقطة API محمية في مرحلة الباك إند.",

      "val.required": "هذا الحقل مطلوب.",
      "val.email": "يرجى إدخال بريد إلكتروني صحيح.",
      "val.phone": "يرجى إدخال رقم هاتف صحيح (8 أرقام على الأقل).",
      "val.pw_min": "يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.",
      "val.pw_match": "كلمتا المرور غير متطابقتين.",
      "val.id_len": "يرجى إدخال رقم معرّف صحيح (4 خانات على الأقل).",
      "val.summary_err": "يرجى مراجعة الحقول المميّزة وإصلاح الأخطاء."
    }
  };

  function getCurrentLang() {
    return localStorage.getItem(STORAGE_KEY) === "ar" ? "ar" : "en";
  }

  function t(key) {
    var lang = getCurrentLang();
    return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || TRANSLATIONS.en[key] || key;
  }

  function applyLanguage(lang) {
    var target = lang === "ar" ? "ar" : "en";
    localStorage.setItem(STORAGE_KEY, target);

    document.documentElement.lang = target;
    document.documentElement.dir = target === "ar" ? "rtl" : "ltr";

    // Dynamic swap between LTR and RTL Bootstrap builds (no static integrity hash here by design)
    var bsLink = document.getElementById("bootstrap-css");
    var desiredHref = target === "ar" ? BS_RTL : BS_LTR;
    if (bsLink && bsLink.getAttribute("href") !== desiredHref) {
      bsLink.setAttribute("href", desiredHref);
    }

    var titleKey = document.body.getAttribute("data-page-title");
    if (titleKey) {
      document.title = t(titleKey);
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });

    document.dispatchEvent(new CustomEvent("unitrain:langchange", { detail: { lang: target } }));
  }

  function toggleLanguage() {
    applyLanguage(getCurrentLang() === "en" ? "ar" : "en");
  }

  window.UniTrainI18n = {
    t: t,
    getCurrentLang: getCurrentLang,
    applyLanguage: applyLanguage,
    toggleLanguage: toggleLanguage
  };

  document.addEventListener("DOMContentLoaded", function () {
    applyLanguage(getCurrentLang());
    document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
      btn.addEventListener("click", toggleLanguage);
    });
  });
})();