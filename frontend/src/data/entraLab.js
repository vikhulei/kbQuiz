const entraLabQuestions = [
    {
        "id": "entra-051",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Hybrid identity: Review an existing synchronised user and determine which attributes are managed on-premises.",
        "answer": "Open Entra Lab > Users and select an authorised existing synchronised user. Review on-premises sync enabled, last sync time, UPN and available on-premises attributes. Compare with a cloud-only user. Identify which attributes are mastered on-premises; do not edit either account. Tenant-side information cannot establish OU filtering or connector health conclusively."
    },
    {
        "id": "entra-052",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Hybrid authentication: Determine which hybrid authentication methods are configured in the tenant.",
        "answer": "Open Entra Lab > Entra Connect and review the available sync and authentication overview, including PTA agent status and PHS status if exposed. Check an existing synchronised user’s sign-in authentication details. Distinguish enabled methods from the actual method used. Do not access sync servers, stop agents or change settings; record anything not visible as unverified."
    },
    {
        "id": "entra-053",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Groups and licensing: Investigate how an existing user receives licences and whether group membership is dynamic.",
        "answer": "Open an existing user and review group memberships and licence assignment information where visible. Inspect the relevant group’s type, membership type, dynamic rule and sync status. Identify direct versus inherited licensing if shown; otherwise note that detailed licensing administration may require Microsoft 365 admin centre access. Do not change memberships or licences."
    },
    {
        "id": "entra-054",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Administrative units: Review how administrative permissions are delegated to a specific office or department.",
        "answer": "Open Entra Lab > Administrative units. Inspect an existing unit’s members, membership type and scoped role assignments. Compare a scoped Helpdesk Administrator assignment with a tenant-wide assignment in Roles & administrators. If no unit exists, review the available configuration options without creating one. Do not assign roles or test password resets."
    },
    {
        "id": "entra-055",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Authentication methods: Review the tenant’s passwordless and MFA methods and determine whether an existing user is eligible for TAP.",
        "answer": "Open Protection > Authentication methods > Policies. Inspect Microsoft Authenticator, passkeys and Temporary Access Pass targeting and exclusions. Review the selected user’s existing authentication methods or registration details if authorised. Compare group membership with policy scope. Do not issue a TAP, register a method or save changes."
    },
    {
        "id": "entra-056",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Conditional Access: Draft a policy that blocks SharePoint Online access outside an approved public IP range.",
        "answer": "Review existing named locations and Conditional Access policies. If the unsaved new-policy form is available, select a hypothetical pilot group, SharePoint Online, any network and exclude an existing approved location; select Block access and Report-only. Review emergency access exclusions and dependencies. Use What If separately to evaluate existing policies, not the unsaved draft. Close and discard the draft; never select Create or Save."
    },
    {
        "id": "entra-057",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Conditional Access: Determine whether existing policies require compliant Windows devices for Exchange Online.",
        "answer": "Review existing policies targeting Exchange Online or broader resource sets. Inspect user scope, device platform conditions, grant controls, exclusions and policy state. Use What If with an authorised existing user and Windows scenario. Compare with historical sign-in logs and device compliance information. Do not change policies or enrol devices."
    },
    {
        "id": "entra-058",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Session controls: Review existing sign-in frequency settings and plan a four-hour reauthentication policy.",
        "answer": "Inspect existing Conditional Access session controls and their target applications. In an unsaved new-policy form, select a hypothetical pilot scope and configure Sign-in frequency to four hours. Review interactions with existing policies and note that reauthentication depends on session/token evaluation. Discard the draft without creating or enabling it."
    },
    {
        "id": "entra-059",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "SSPR: Assess whether an existing synchronised user is eligible for self-service password reset and password writeback.",
        "answer": "Open Password reset and inspect Properties, registration requirements, authentication requirements and On-premises integration. Check the user’s group membership and registration status. Review existing SSPR audit events if available. Record whether writeback is shown as enabled; do not reset or unlock accounts or access the sync server. End-to-end writeback cannot be verified by configuration alone."
    },
    {
        "id": "entra-060",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Devices: Compare existing Entra registered, Entra joined and hybrid joined device records.",
        "answer": "Open Entra Lab > Devices > All devices. Filter by join type and inspect representative existing devices, ownership, enabled state, compliance, management and last activity. Compare the three join types and identify any stale or duplicate records for review only. Do not register, join, disable or delete devices."
    },
    {
        "id": "entra-061",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Enterprise applications: Review an existing SAML SSO configuration and identify likely causes of authentication failure.",
        "answer": "Open Enterprise applications and select an existing SAML application. Review Properties, assignment requirements, Users and groups, entity ID, reply URL, claims and signing certificate expiry where visible. Examine historical application sign-in failures for relevant errors. Do not use Test SSO, edit claims, change certificates or assign users."
    },
    {
        "id": "entra-062",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "App registrations: Assess an existing application’s Microsoft Graph permissions and authentication configuration.",
        "answer": "Open App registrations and select an authorised existing application. Review Overview, Authentication and API permissions. Distinguish delegated and application permissions, redirect URIs and consent status. Identify whether permissions appear broader than the documented purpose; confirm with the owner before drawing conclusions. Do not register apps, grant consent or acquire tokens."
    },
    {
        "id": "entra-063",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Application security: Review existing application credentials and identify upcoming expiry or excessive privilege.",
        "answer": "Open an existing app registration and review Certificates & secrets metadata, expiry dates and credential types. Check Owners and API permissions. Identify expired or soon-to-expire credentials and note whether certificate-based authentication is already used. Do not generate, upload, reveal or remove credentials. Record recommendations only."
    },
    {
        "id": "entra-064",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "External identities: Review guest collaboration restrictions and cross-tenant access for an existing partner.",
        "answer": "Open External Identities > External collaboration settings and review guest invitation permissions, guest access restrictions and domain restrictions. Inspect Cross-tenant access settings, default inbound/outbound settings and existing partner overrides. Review an existing guest account if authorised. Do not invite guests, add organisations or save settings."
    },
    {
        "id": "entra-065",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Sign-in logs: Investigate an existing failed sign-in and identify whether Conditional Access, MFA or device status caused it.",
        "answer": "Open Monitoring & health > Sign-in logs. Filter historical records by authorised user, time, application and failure status. Inspect error code, failure reason, authentication details, device details and Conditional Access results. Use What If for existing policies if helpful. Record the likely cause and recommended next step; do not reproduce failures or modify policies."
    },
    {
        "id": "entra-066",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Audit logs: Identify who made an existing group membership, policy or privileged role change.",
        "answer": "Open Monitoring & health > Audit logs. Filter by date, category and activity or target. Inspect Initiated by, Target resources, Modified properties and result. Distinguish user-initiated actions from service activity where evidence permits. Record the findings in accordance with internal data-handling rules. Do not generate test changes or reverse the action."
    },
    {
        "id": "entra-067",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Identity Protection: Review an existing risk detection and propose an appropriate response.",
        "answer": "Open Protection > Identity Protection and review Risky users, Risky sign-ins and Risk detections where licensed and authorised. Inspect risk level, detection type, timing and related sign-in evidence. Decide whether escalation or further investigation is appropriate. Do not confirm compromise, dismiss risk, reset passwords or revoke sessions. If no events exist, review the available filters and controls only."
    },
    {
        "id": "entra-068",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "PIM: Review an existing privileged role’s activation requirements and assignment types.",
        "answer": "Open Privileged Identity Management > Microsoft Entra roles. Inspect existing eligible and active assignments, role settings, activation duration, MFA or authentication context, justification and approval requirements. Review existing activation or audit history if visible. Do not activate, extend, renew or assign any role, or edit role settings."
    },
    {
        "id": "entra-069",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Access reviews: Examine how an existing access review controls group or application access.",
        "answer": "Open Identity Governance > Access reviews. Inspect an existing review’s scope, reviewers, recurrence, decision settings and auto-apply configuration. Review historical results if authorised. If no review exists, inspect the unsaved setup form only if available, then discard it. Do not submit decisions, start reviews or apply results."
    },
    {
        "id": "entra-070",
        "type": "flashcard",
        "category": "Entra Lab",
        "question": "Monitoring: Review existing diagnostic settings and determine whether sign-in and audit logs are retained externally.",
        "answer": "Open Monitoring & health > Diagnostic settings. Inspect existing enabled log categories and configured destinations such as Log Analytics, storage or Event Hubs. If authorised read access to the existing workspace is available, run a read-only query: SigninLogs | where TimeGenerated > ago(24h) | where ResultType != \"0\" | summarize Failures=count() by AppDisplayName. Otherwise review portal logs only. Do not create diagnostic settings, workspaces or alerts."
    }
];


export default entraLabQuestions;
