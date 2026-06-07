## 

HVAC / AC SERVICE & MAINTENANCE SYSTEM 

This document outlines the end-to-end phased development plan and operational workflow architecture for a **100% web-based HVAC/AC CRM** . Built on Laravel with session-based authentication, the system manages the full lifecycle of HVAC services — from lead capture and technical assessment to billing, AMC contracts, and customer retention. Designed for office operators, field technicians, and enterprise stakeholders, every module operates through responsive web portals with no native mobile app required. 

## Project Overview & Architectural Guidelines 

The objective is to build a robust, web-based CRM that manages the full operational lifecycle of HVAC/AC services, installations, breakdowns, and Annual Maintenance Contracts (AMC). The system is engineered for reliability, security, and ease of use across all roles — from office dispatchers to field technicians working on-site. 

## Fully Web-Based Platform 

Responsive web application optimized for desktop consoles (office operators, accounts) and touch-friendly browsers on tablets and phones (field technicians). No native mobile app is required — all functionality is accessible through a standard web browser. 

## Session-Based Security 

Powered by standard Laravel web sessions, cookie-based authentication, and native CSRF middleware to ensure secure, stateful user interactions across all roles — admin, dispatcher, technician, and accounts. 

## Full Lifecycle Coverage 

From initial lead capture through technical assessment, procurement, execution, billing, and AMC renewal — every operational stage is tracked and managed within a single unified platform. 

## **Core Design Principle** 

## Who Uses This System? 

Every interaction — from a technician uploading a photo on-site to an accounts manager recording a partial payment — is backed by a secure web session and persisted to a relational database in real time. 

- — Lead management, scheduling, 

- and dispatch 

- **Field Technicians** — Diagnostics, job cards, and signatures via browser 

- **Accounts Team** — Invoicing, payment tracking, and ledger management 

- **Enterprise Stakeholders** — AMC dashboards, SLA monitoring, and reporting 

## 

The global workflow traces a client enquiry through six operational phases — from initial sales intake to AMC lifecycle management. Each phase is handled through a dedicated web portal interface, ensuring seamless handoffs between sales, operations, technical, and finance teams. The diagram below illustrates how data and responsibility flow across the system. 

automatically; SCR completion unlocks tax invoice generation; and every completed job updates the client's Service Passport — creating a closed-loop system that drives both operational efficiency and customer retention. 

## Web Entity State Transitions 

The session-state machine maintains full synchronization across standard database transactions and web session boundaries. Every entity — from a newly captured lead to a fully paid invoice — progresses through a defined set of states, with each transition logged and auditable within the system. 

> Lead Captured 1 Web form input logged. Office contacted. Urgency level assigned (Critical / Routine). Queued for dispatch. 2 Site Visit Scheduled Technician assigned via dispatch dashboard. Field browser login. Diagnostics in progress. Technical report saved to session. 

> Quotation Review 3 Web estimate draft created. Sent to client. Awaiting response — approved (LPO logged) or rejected (revision requested). 4 Active Job Execution Warehouse requisition completed. Crew dispatched. Onsite work logged. SCR HTML5 signature captured and saved. 

> Invoicing Pipeline 5 Invoice generated. Submitted to client. Payment tracked — full, partial, or overdue with escalation 

> rules applied. 6 AMC Enrollment Accounts cleared. Active AMC enrolled. Preventive maintenance work orders auto-generated. Cycle complete. 

All state transitions are backed by standard database transactions and web session persistence — ensuring no data is lost even if a technician's browser connection is interrupted mid-job. 

## Phase 1 & 2: Sales Intake & Technical Assessment 

DEVELOPMENT PHASES 1–2 

|Phase 1 — Lead & Client Intake|Phase 1 — Lead & Client Intake|Phase 1 — Lead & Client Intake||Phase 2 — Technical Assessment|Phase 2 — Technical Assessment|Phase 2 — Technical Assessment|Phase 2 — Technical Assessment||
|---|---|---|---|---|---|---|---|---|
||||||||||
|**Workflow:**Web Sales Enquiry → Vendor Portal → Client||||**Workflow:**Field Diagnostics → Automated Estimations &|||||
|Intake Form||Intake Form||Quotations|||||
||||||||||
||**•**|**Lead Manager:**Capture name, contact, location,|||**•**|**Technician Web Interface:**Mobile-responsive|||
|||and AC unit details via responsive web layout||||portal showing assigned site visits, check-in|||
||**•**|**Vendor Portal:**Supplier and subcontractor||||widgets, and field assessment forms|||
|||directory with pricing spreadsheets|||**•**|**Estimation Console:**Add inventory parts|||
||**•**|**Urgency Classification:**Submissions||||(compressors, gas, thermostats) and custom labor|||
|||auto-grouped into levels — e.g.,_Level 1: Critical_||||costs to the quotation builder|||
|||_Server Room AC Down_vs._Level 3: Routine_|||**•**|**Camera Integration:**HTML5 file inputs with|||
|||_Maintenance_||||capture="environment"|for uploading "Before"||
||**•**|**Security:**Laravel Blade forms with CSRF token||||photos directly from the technician's browser|||
|||verification on all submissions|||**•**|**Draft Quotation:**Stateful editing backed by session|||
|||||||and database saving — no data loss on browser|||
|||||||refresh|||



## Phase 3 & 4: Contract, Logistics & Job Execution 

## DEVELOPMENT PHASES 3–4 

These phases cover the operational core of the system — converting approved quotations into scheduled jobs, managing material procurement, and executing on-site work with full digital documentation. 

## Phase 3 — Contract & Logistics 

## Phase 4 — Material & Execution 

- **Document Manager:** Upload portal for signed bids and client Local Purchase Orders (LPO) 

- **Scheduler Board:** Responsive drag-and-drop calendar displaying jobs, team schedules, and vehicles 

- **Proforma Invoice:** Auto-generated upon quotation approval, recording advance payment 

- **Requisition Form:** Digital warehouse slips tracking materials issued per job with inventory deduction 

- **• Digital Job Card:** Web forms for logging work updates, spare parts used, and labor duration 

- **HTML5 Signature Pad:** Client signature collected on tablet/smartphone browser — prevents execution disputes 

- **SCR PDF:** Professional Service Completion Report generated and stored upon job sign-off 

Digital signature collection on a responsive web page prevents execution disputes and keeps the billing cycle moving rapidly — a critical real-world advantage for field operations. 

## Phase 5 & 6: Financial Recovery & AMC Continuity 

## DEVELOPMENT PHASES 5–6 

## **Phase 5 — Financial Recovery** 

## Phase 6 — AMC Continuity & Retention 

**Workflow:** Tax Invoices → Accounts Portal → Payment Entry 

- **Accounts Desk Console:** Monitor invoice submissions, portal reference tracking, and payment schedules 

- **• Payment Ledger:** Record full, partial, or retainage payments against web-generated invoices 

- **Automated Reminders:** Web-triggered reminders for overdue invoices with session-timer expiry tracking 

- **Email Webhooks:** Sync with external email delivery to track client receipt of billing communications 

**Workflow:** AMC Monitoring → Preventive Maintenance → Renewal Alerts 

- **AMC Contract Center:** Track active maintenance plans, service cycles, and contracts nearing expiration 

- **Service Passport Console:** Central database mapping lifecycle history of every client AC asset by unique serial number 

- **Auto Work Orders:** Session-scheduled background tasks generating recurring Maintenance Work Orders 30 days prior to target dates 

- **Upsell Prompts:** Automated system alerts and web campaigns for non-AMC clients 

30 

## 100% 

## 24/7 

## Days Prior 

## Web-Based 

## Automated Checks 

Preventive maintenance work orders are auto-generated before target service dates 

All billing, reminders, and AMC tracking operate through responsive web portals 

Daily automated checks for expiring AMCs and overdue payments run in the background 

## Database Schema & Entity Relationships 

The session-backed web application deploys a normalized Entity-Relationship schema designed to support the full operational workflow. Every entity is connected through foreign-key relationships that ensure referential integrity across leads, jobs, assets, and financial records. 

The schema is organized around the **CLIENT** as the central entity, with all operational records — enquiries, site visits, job cards, invoices, and AMC contracts — linked back to the client profile. AC assets are independently tracked with their own service history, enabling the Service Passport feature that maps the complete lifecycle of every unit under management. 

## Core Entities 

Clients, Enquiries, AC_Assets, Vendors, Spare_Parts 

Operational Entities Site_Visits, Estimates, Quotations, Job_Cards, Material_Requisitions 

## Financial Entities 

Completion_Reports, Invoices, Payments, AMC_Contracts 

## Technology Stack 

The system is built entirely on a proven, open-source PHP stack centered around Laravel 12. Every layer has been selected for its compatibility with session-based authentication, responsive web delivery, and enterprise-grade reliability. 

|**Layer**|**Technology**|**Technology**|**Role / Benefit**|**Role / Benefit**|
|---|---|---|---|---|
||||||
||||||
|**Framework**|Laravel 12||Complete MVC stack managing routing,||
||||middleware, controllers, and session database||
||||drivers||
||||||
||||||
|**Authentication**|Laravel Web Guard & Sessions||Session cookie management, secure logins,||
||||CSRF middleware, and state validation||
||||||
||||||
|**Database**|MySQL||Relational data persistence for leads,||
||||technicians, logs, and stock levels||
||||||
||||||
|**Frontend UI**|Bootstrap||Ultra-responsive markup for desktop||
||||dispatchers and field technician browsers||
||||||
||||||
|**Interactive Logic**|Livewire||Real-time state management for scheduling||
||||boards with seamless session persistence||
||||||
||||||
|**PDF Generation**|Barryvdh DomPDF / Snappy||Server-side rendering of quotations and legally||
||||compliant SCR PDFs||
||||||
||||||
|**Media Handling**|Intervention Image||Image compression for browser-uploaded||
||||"Before/After" diagnostic files||



All components are open-source and widely adopted in the Laravel ecosystem, ensuring long-term maintainability, community support, and ease of onboarding for development teams. 

## Immediate Next Steps for the Development Team 

The following priority actions will establish the foundation for the full CRM build. Each step is sequenced to unblock the next, ensuring a smooth progression from schema design through to a functional technician portal. 

1 Schema Initialization 

Build database migrations for core business entities: users (with role permissions for admin, dispatcher, technician, and accounts), clients, ac_assets, and enquiries. Define foreign-key relationships and indexing for performance on high-volume queries. 

## 2 Technician Web Portal Layout 

## 3 Session & Auth Rules 

Define middleware to separate admin, dispatcher, and technician web interfaces, ensuring secure session validation and role-based access control. Configure Laravel's CSRF middleware and session timeout policies for field environments. 

Design responsive HTML5 forms with a signature canvas module for the technicians' browser view. Implement camera hooks (input type="file" capture="environment") for "Before" photo uploads and integrate the HTML5 Canvas element for client signature capture. 

## **Development Principles** 

## Document Metadata 

- Every form submission must pass CSRF verification 

- • All field data is session-backed before database commit 

- PDF outputs must be server-generated, not client-side 

- Role middleware must isolate technician from admin routes 

**Prepared by:** Austin George 

**Updated:** May 18, 2026 

**System Type:** 100% Web Application 

**Framework:** Laravel 12 + Session Auth 

**Audience:** HVAC Operations Managers, Product Owners, Enterprise Stakeholders 

