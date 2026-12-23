# Field Training Management System

A full-stack, bilingual (**Arabic RTL / English LTR**) web application for managing university field training workflows between **Students**, **University Supervisors**, **Company Supervisors**, and **Administrators**.

> **Status:** Actively rebuilding from scratch with a decoupled Web API architecture and clean Git workflow.

## Key Features (Planned)
- **Role-Based Portals:** Dedicated workflows for Students, University Supervisors, Company Supervisors, and a separate Admin Portal (no public admin sign-up; seeded securely).
- **Pre-Verified Registration:** Validation against mock/seed university records (student IDs, faculty IDs) and company commercial registration numbers.
- **Internship Discovery & Filtering:** Students can filter available opportunities by location and specialization (e.g., AI, Cybersecurity).
- **End-to-End Supervision:** Application approval/rejection flow, task assignments, progress reports, file/image attachments, and in-app messaging.
- **Admin Dashboard:** Approve faculty/company accounts, manage departments/majors, review statistics, and moderate accounts or posts.

## Architecture & Tech Stack
- **Backend:** ASP.NET Core Web API (.NET 11), C#, Entity Framework Core 11
- **Database:** SQL Server 2025 Express
- **Frontend:** Decoupled HTML5, CSS3, Bootstrap 5.3, JavaScript (RTL/LTR support)
- **Version Control:** Git Flow (`main` / `develop` / `feature/*`)

## Project Structure

    Field-Training-Management-System/
    ├── backend/
    │   └── FieldTraining.API/   # ASP.NET Core Web API project
    ├── frontend/                # Bilingual HTML/CSS/Bootstrap/JS client
    └── docs/                    # ERD, API notes, and screenshots

---

## ملخص سريع (العربية)
**نظام إدارة التدريب الميداني الجامعي** هو تطبيق ويب ثنائي اللغة (**عربي RTL / إنجليزي LTR**) يربط بين **الطلاب**، **المشرفين الجامعيين**، **مشرفي الشركات**، و**الإدارة (الأدمن)** لتنظيم عملية التدريب الميداني بالكامل: من التحقق من بيانات الجامعة والسجل التجاري عند التسجيل، مروراً بالبحث والفلترة عن فرص التدريب وتقديم الطلبات والموافقة عليها، وصولاً إلى متابعة المهام والتقارير والتواصل وإرفاق الملفات.

يُبنى المشروع حالياً بمعمارية منفصلة تعتمد على **ASP.NET Core Web API (.NET 11)** و**SQL Server 2025 Express** مع واجهة أمامية بـ **HTML / CSS / Bootstrap 5.3 / JavaScript**.