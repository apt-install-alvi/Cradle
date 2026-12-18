# Implementation Plan - 8 Bug Fixes and Enhancements

This plan addresses the 8 reported issues across registration redirection, signout confirmation, account deletion, diagnosis errors/history mismatch, bottom navigation bar highlighting, adherence calendar rendering, and home page dose calculations.

## User Review Required

> [!IMPORTANT]
> 1. **Registration Redirection**: After verifying OTP, new registrations will now navigate directly to the **Dashboard** (`AppRoutes.dashboard`).
> 2. **Signout Confirmation**: Tapping the logout icon in Personal Info will now display a confirmation dialog before signing out.
> 3. **Delete Account**: Implemented `DELETE /api/auth/account` endpoint in the backend and connected the "Delete Account" button in Settings to permanently delete the user account and clear session data.
> 4. **Diagnosis Error & Risk Mismatch**: Fixed Supabase `symptom_sessions` insert query (removing invalid `status` column) so API requests succeed smoothly, saving diagnosis vitals and avoiding fallback discrepancies.
> 5. **Bottom Nav Highlighting**: Updated `selectedIndex` in `AiRiskAssessmentPage` and `HealthHistoryPage` to `2` (Diagnosis) instead of `1` (Guides).
> 6. **Adherence Calendar Colors**: Updated `_bgFor` in `AdherenceCalendarCard` to use range thresholds (`>= 90%`, `>= 70%`, `>= 40%`, `> 0%`) so partial adherence (like 67% or 33%) displays the correct colored indicator circle.
> 7. **Home Page Dose Logic**: Fixed `nextDose` calculation so past doses (e.g. 2:00 PM when current time is 4:30 PM) are not shown as "next dose". If no upcoming doses remain today, it will state "No remaining doses today".

## Proposed Changes

### Backend Updates

#### [MODIFY] [auth.service.js](file:///D:/code/Cradle/backend/modules/auth/auth.service.js) / [auth.controller.js](file:///D:/code/Cradle/backend/modules/auth/auth.controller.js) / [auth.routes.js](file:///D:/code/Cradle/backend/modules/auth/auth.routes.js)
- Add `deleteAccount(userId)` method to delete user record from Supabase.
- Expose `DELETE /api/auth/account` endpoint protected by auth middleware.

#### [MODIFY] [symptoms.service.js](file:///D:/code/Cradle/backend/modules/symptoms/symptoms.service.js)
- Fix `symptom_sessions` insert payload to remove non-existent `status` column and use `is_active: true`.

---

### Frontend Updates

#### [MODIFY] [otp_verification_page.dart](file:///D:/code/Cradle/frontend/cradle_app/lib/pages/otp_verification/otp_verification_page.dart)
- Navigate directly to `AppRoutes.dashboard` after OTP verification.

#### [MODIFY] [personal_info_page.dart](file:///D:/code/Cradle/frontend/cradle_app/lib/pages/personal_info/personal_info_page.dart)
- Add confirmation dialog when pressing the top-bar Logout button.

#### [MODIFY] [settings_page.dart](file:///D:/code/Cradle/frontend/cradle_app/lib/pages/settings/settings_page.dart) & [auth_provider.dart](file:///D:/code/Cradle/frontend/cradle_app/lib/providers/auth_provider.dart)
- Connect `_showDeleteAccountDialog` to `authProvider.deleteAccount()`.

#### [MODIFY] [symptom_input_page.dart](file:///D:/code/Cradle/frontend/cradle_app/lib/pages/symptom_input/symptom_input_page.dart)
- Send `diagnosisVitals` payload in `/symptoms` request so vitals are logged in Supabase.

#### [MODIFY] [ai_risk_assessment_page.dart](file:///D:/code/Cradle/frontend/cradle_app/lib/pages/ai_risk_assessment/ai_risk_assessment_page.dart) & [health_history_page.dart](file:///D:/code/Cradle/frontend/cradle_app/lib/pages/health_history/health_history_page.dart)
- Change `DashboardBottomNav(selectedIndex: 1)` to `selectedIndex: 2`.

#### [MODIFY] [adherence_calendar_card.dart](file:///D:/code/Cradle/frontend/cradle_app/lib/pages/medication_tracker/widgets/adherence_calendar_card.dart)
- Update `_bgFor(int? pct)` to use range comparisons.

#### [MODIFY] [dashboard_page.dart](file:///D:/code/Cradle/frontend/cradle_app/lib/pages/dashboard/dashboard_page.dart)
- Calculate `nextDose` only for upcoming doses (`(hour * 60 + minute) >= nowMinutes`).

## Verification Plan

### Manual Verification
1. **Registration**: Register new user -> Verify OTP -> Confirm redirection to Dashboard.
2. **Profile Signout**: Tap Signout icon in Personal Info -> Confirm dialog pops up before logout.
3. **Delete Account**: Tap Delete Account in Settings -> Confirm -> Verify user account is deleted and app redirects to Login.
4. **Diagnosis & History**: Run diagnosis with vitals -> Verify no error SnackBar appears, result screen opens, and History shows matching risk level and vitals.
5. **Bottom Nav Highlight**: Verify Diagnosis button (index 2) is highlighted on Risk Assessment and History pages.
6. **Adherence Calendar**: Mark 2 out of 3 doses taken (67%) -> Verify calendar circle appears for that day.
7. **Home Page Doses**: At 4:30 PM with doses at 8:00 AM & 2:00 PM -> Verify Home page shows 2:00 PM in missed doses and "No remaining doses today" as next dose status.
