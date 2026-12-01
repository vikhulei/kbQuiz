const entraLabQuestions = [
    {
        "id": "entra-051",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Hybrid identity: A new OU containing 10 test users is not synchronising. Identify the cause and enable synchronisation for that OU.",
        "answer": "1. Check the Entra Connect Sync server and current OU filtering.\n2. Confirm the test OU is in scope using the configuration wizard; review pending changes before applying.\n3. Run Start-ADSyncSyncCycle -PolicyType Initial on the sync server if required after filtering changes.\n4. Check Synchronization Service Manager for export errors and confirm the users appear in Entra. Avoid excluding existing production OUs."
    },
    {
        "id": "entra-052",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Hybrid authentication: In a PTA lab, investigate whether authentication can continue if one authentication agent becomes unavailable.",
        "answer": "1. Check agent health under Entra Connect and confirm at least two healthy agents exist.\n2. In an isolated lab, stop one agent service.\n3. Test a fresh sign-in with a synchronised test account and inspect sign-in logs.\n4. Restore the agent and confirm health. PHS is not an automatic PTA failover mechanism."
    },
    {
        "id": "entra-053",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Groups and licensing: A test user receives a licence from two groups with different service plans. Determine the effective services and remove one assignment safely.",
        "answer": "1. Create two test licensing groups with available licences and different enabled service plans in Microsoft 365 admin center.\n2. Add the test user to both groups.\n3. Inspect assignment sources and effective service plans.\n4. Remove one membership and verify that services granted by the remaining group persist."
    },
    {
        "id": "entra-054",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Administrative units: Delegate password administration for test users in one office without granting tenant-wide helpdesk permissions.",
        "answer": "1. Create an administrative unit and add the office test users.\n2. Assign Helpdesk Administrator at the administrative unit scope to a test administrator.\n3. Test a permitted reset for an ordinary in-scope user and an out-of-scope user.\n4. Confirm scope limitations and remove the test assignment."
    },
    {
        "id": "entra-055",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Authentication methods: Onboard a test user to passwordless authentication using a Temporary Access Pass.",
        "answer": "1. Enable Temporary Access Pass and an appropriate passkey method for a pilot group in Authentication methods.\n2. Issue a short-lived TAP to the test user.\n3. Sign in to https://mysignins.microsoft.com/security-info and register a supported passkey.\n4. Test a fresh passwordless sign-in and remove any remaining TAP."
    },
    {
        "id": "entra-056",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Conditional Access: Prevent a pilot user from accessing SharePoint Online from outside an approved public IP range.",
        "answer": "1. Create a named location using the approved public egress IP range.\n2. Create a policy targeting the pilot group and SharePoint Online; include any network and exclude the approved location.\n3. Set Block access and Report-only; exclude emergency access accounts.\n4. Test with What If and sign-in logs from both networks, then enable only in the lab and verify."
    },
    {
        "id": "entra-057",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Conditional Access: Require a compliant Windows device for a pilot group accessing Exchange Online.",
        "answer": "1. Confirm an Intune-enrolled test device has a compliance policy and is compliant.\n2. Target the pilot group, Exchange Online and Windows platform in Conditional Access.\n3. Require device to be marked as compliant; exclude emergency access accounts and start in Report-only.\n4. Compare sign-ins from compliant and unmanaged Windows devices before enabling in the lab."
    },
    {
        "id": "entra-058",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Session controls: Configure a pilot application to require reauthentication every four hours and investigate the result.",
        "answer": "1. Create a Conditional Access policy targeting a test group and supported application.\n2. Set Session > Sign-in frequency to four hours.\n3. Start in Report-only, review impact and enable in the lab.\n4. Test a fresh session and access after the interval; reauthentication occurs when session/token evaluation requires it, not necessarily at the exact four-hour mark."
    },
    {
        "id": "entra-059",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "SSPR: A synchronised test user can reset their password in the cloud but the new password does not work on-premises. Diagnose the writeback path.",
        "answer": "1. Review SSPR audit logs and confirm the reset outcome.\n2. Verify password writeback configuration in Entra and the sync agent, licensing and AD connector permissions.\n3. Check agent event logs, connectivity and AD password policy restrictions.\n4. Repeat the reset and validate the new password against an on-premises resource."
    },
    {
        "id": "entra-060",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Devices: Register a personal Windows test VM and join a separate corporate test VM to Entra Lab. Compare their identities.",
        "answer": "1. Use Access work or school to register the personal VM with a test account.\n2. On a supported separate VM, select Join this device to Microsoft Entra Lab.\n3. Run dsregcmd /status on each and compare AzureAdJoined and WorkplaceJoined.\n4. Compare join type and ownership in Entra Devices; clean up test registrations."
    },
    {
        "id": "entra-061",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Enterprise applications: Configure SAML SSO for a test application and diagnose a deliberately incorrect reply URL.",
        "answer": "1. Use a SAML-capable lab application and create its enterprise application.\n2. Configure entity ID, reply URL, claims and signing certificate using application metadata.\n3. Assign a test user and verify SSO.\n4. Introduce a reply URL mismatch in the lab, inspect the error and sign-in logs, then restore the correct URL."
    },
    {
        "id": "entra-062",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "App registrations: Build a test application that reads the signed-in user profile through Microsoft Graph without directory-wide access.",
        "answer": "1. Register a test public-client application and configure its supported redirect URI.\n2. Add delegated Microsoft Graph User.Read permission; grant consent as permitted.\n3. Authenticate interactively using a supported MSAL client and call GET https://graph.microsoft.com/v1.0/me.\n4. Inspect the token scopes locally without sharing the token; verify no application permissions are granted."
    },
    {
        "id": "entra-063",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Application security: Replace a lab application client secret with certificate-based authentication without interrupting access.",
        "answer": "1. Identify the test app and its existing credential and permissions.\n2. Generate a test certificate, protect its private key and upload the public certificate to the app registration.\n3. Update the test client to authenticate using the certificate and verify token acquisition and authorised API access.\n4. Remove the old secret only after validation and record the certificate expiry."
    },
    {
        "id": "entra-064",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "External identities: Allow guest collaboration with an approved partner domain while restricting invitations to other domains.",
        "answer": "1. Review existing external collaboration and cross-tenant access settings.\n2. In an isolated tenant, configure collaboration domain allow-list restrictions for the approved partner.\n3. Test invitations to approved and unapproved domains with authorised test accounts.\n4. Verify results and note that invitation restrictions do not automatically remove existing guests."
    },
    {
        "id": "entra-065",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Sign-in logs: A pilot user receives an access-denied error after a Conditional Access change. Identify the exact policy and failed control.",
        "answer": "1. Reproduce the failure and record the correlation ID and time.\n2. Filter Entra sign-in logs by user, application and time.\n3. Inspect failure reason, Conditional Access tab, authentication details and device information.\n4. Use What If to confirm relevant conditions and correct only the intended lab policy."
    },
    {
        "id": "entra-066",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Audit logs: Investigate an unexpected privileged role assignment and establish who made the change.",
        "answer": "1. Create a controlled role assignment to a test account using an authorised administrator.\n2. Filter Audit logs by time, role management category and target.\n3. Inspect initiated by, target resources, modified properties and result.\n4. Export evidence and remove the test assignment; distinguish direct assignments from PIM activation events."
    },
    {
        "id": "entra-067",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Identity Protection: Investigate a risky user and decide how to remediate the identity safely.",
        "answer": "1. Use an existing authorised lab risk detection or a documented sample; do not deliberately compromise credentials.\n2. Review Risky users, Risky sign-ins and Risk detections, including detection type and sign-in context.\n3. Determine whether evidence supports compromise; if confirmed, follow incident response, reset credentials securely and revoke sessions as appropriate.\n4. Verify remediation and risk status; do not dismiss genuine risk merely to clear an alert."
    },
    {
        "id": "entra-068",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "PIM: Configure a time-limited eligible role assignment with MFA and justification, then verify privilege removal after deactivation.",
        "answer": "1. In PIM, select a supported low-impact Entra role and configure activation duration, MFA and justification.\n2. Assign the role as eligible to a test administrator.\n3. Activate it and verify the permitted action.\n4. Deactivate the role, obtain a fresh session and verify access is removed; review PIM audit history."
    },
    {
        "id": "entra-069",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Access reviews: Review access to a test enterprise application and automatically remove a denied direct assignment.",
        "answer": "1. Create a test enterprise application with directly assigned test users.\n2. Configure an access review for the application with a designated reviewer and auto-apply results.\n3. Approve one user and deny another; complete the review.\n4. Verify the denied direct assignment is removed and test access using a fresh session."
    },
    {
        "id": "entra-070",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Monitoring: Send Entra audit and sign-in logs to Log Analytics and query failed sign-ins from the last 24 hours.",
        "answer": "1. Create or select a lab Log Analytics workspace.\n2. In Entra diagnostic settings, select AuditLogs and SignInLogs and send them to the workspace.\n3. Generate a controlled failed sign-in and allow ingestion time.\n4. Run KQL: SigninLogs | where TimeGenerated > ago(24h) | where ResultType != \"0\" | project TimeGenerated, UserPrincipalName, AppDisplayName, ResultType, ResultDescription. Review retention and ingestion costs."
    }
];

export default entraLabQuestions;
