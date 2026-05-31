# articulate-lms-renewal-automation
Salesforce automation framework for Articulate LMS to minimize customer churn, enforce data integrity, and track seat consumption metrics.
# Articulate LMS Renewal Automation 🚀

## 📌 Project Executive Summary
The **Articulate LMS Renewal Automation** project delivers an end-to-end technical infrastructure on the Salesforce platform. It is designed to eliminate customer churn, prevent critical data duplication, and provide real-time consumption metrics to Sales and Customer Success teams. 

By automating backend business logic via robust Apex architectures and creating a frictionless frontend presentation layer, this framework turns raw subscription data into actionable proactive revenue milestones.

---

## 🎯 Core Business Objectives
* **Proactive Churn Minimization:** Automatically classifies accounts into High, Medium, or Low renewal risk profiles based on usage metrics and expiration timelines to save endangered revenue pipelines.
* **Upsell Identification:** Monitors the variance between Purchased Licenses versus active Consumed Employee Seats to prompt expansion opportunities.
* **Data Integrity Enforcement:** Restricts standard database transactions via backend validation layers to stop duplicate or corrupt renewal pipelines before hitting core tables.

---

## 🛠️ Technical Architecture & Skills Demonstrated
* **Backend Development:** Apex Architecture, Custom Validation Exception Models (`FIELD_CUSTOM_VALIDATION_EXCEPTION`).
* **Frontend Layer:** Lightning Web Components (LWC), Visualforce Pages, Salesforce Lightning Design System (SLDS), Secure Canvas Containers.
* **Quality Assurance:** Safe in-memory data mocking configurations (Zero-DML memory bypass assertions) achieving 100% test run success.
* **Compliance:** Compiled against Salesforce API v60.0 schemas with zero external library overhead dependencies.

---

## 🧱 Component Matrix & Deliverables

| Component Name | Type | Operational Duty Description |
| :--- | :--- | :--- |
| **RenewalHelperTest.cls** | Apex Class (Test) | Validates structural deduplication and renewal flows using zero-DML memory bypass assertions. Status: 100% Green. |
| **renewalManager** | LWC Bundle | Modern frontend web architecture designed for modular data rendering across custom Home or Record Layout panes (`lightning__RecordPage`, `lightning__HomePage`). |
| **LMS_Output** | Visualforce Page | High-performance client dashboard component deployed directly via secure canvas containers to escape local layout caching bugs. |

---

## 📊 Live Visual Layout & Risk Logic

The frontend system tracks live subscription seat data and classifies customer health dynamically:

* **Total Purchased Seats:** 100
* **Total Consumed Seats:** 85

### ⚠️ Risk Matrix Logic
* 🔴 **HIGH RISK:** Usage < 50% or Expiring ≤ 30 Days (Triggers immediate sales retention workflows).
* 🟡 **MEDIUM RISK:** Usage 50%-75% or Expiring ≤ 60 Days.
* 🔵 **LOW RISK:** Usage > 75% & Stable Timeline.

> **💡 Key Feature:** The console features a stateful asynchronous execution controller button labeled **"Refresh Data"**. When clicked, it activates an immediate global browser callback notification informing users that active seating calculations have been dynamically synced.
