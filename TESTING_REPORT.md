
# CyberShield – Security Testing Report

## 1. Introduction

This report documents the functional testing of the
CyberShield Security Log Analyzer application.

## 2. Testing Objectives

- Verify security log analysis.
- Identify failed login attempts.
- Detect repeated failed login attempts.
- Verify suspicious IP detection.
- Test dashboard statistics.
- Verify the Clear button.

## 3. Test Environment

- Operating System: Windows
- Code Editor: Visual Studio Code
- Runtime: Node.js
- Backend: Express.js
- Browser: Google Chrome
- Application: CyberShield Log Analyzer

## 4. Test Cases

### Test Case 1: Sample Log Analysis

Expected Results:
- Total Logs: 6
- Failed Logins: 4
- Suspicious IPs: 1
- Security Alerts: 1

Actual Result: All expected values displayed correctly.

Status: PASS

### Test Case 2: Clear Button

Expected Result:
All dashboard values return to zero and previous
analysis results are cleared.

Actual Result: Clear button worked correctly.

Status: PASS

### Test Case 3: Normal Login Test

Expected Results:
- Total Logs: 3
- Failed Logins: 1
- Suspicious IPs: 0
- Security Alerts: 0

Actual Result: All expected values displayed correctly.

Status: PASS

### Test Case 4: Repeated Failed Login Detection

Expected Results:
- Total Logs: 4
- Failed Logins: 3
- Suspicious IPs: 1
- Security Alerts: 1

Actual Result: To be recorded after completing
the repeated login detection test.

Status: Pending

## 5. Testing Conclusion

The completed functional tests demonstrate that
CyberShield can analyze simulated security logs,
identify failed login attempts, detect repeated
login patterns, and display security alerts.

Further testing is required before final deployment.
