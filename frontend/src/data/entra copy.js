const entraQuestions = [
    {
        "id": "entra-001",
        "type": "multiple-choice",
        "category": "Entra ID",
        "question": "Which feature provides just-in-time privileged role activation?",
        "options": [
            "Conditional Access",
            "Privileged Identity Management",
            "Access Reviews",
            "Identity Protection"
        ],
        "answer": "Privileged Identity Management",
        "explanation": "PIM provides time-limited activation of eligible privileged role assignments."
    },
    {
        "id": "entra-002",
        "type": "true-false",
        "category": "Entra ID",
        "question": "Conditional Access policies can require MFA based on location.",
        "options": [
            "True",
            "False"
        ],
        "answer": "True",
        "explanation": "Network location can be evaluated when applying grant controls."
    },
    {
        "id": "entra-003",
        "type": "written",
        "category": "Entra ID",
        "question": "What does PHS stand for in hybrid identity?",
        "answers": [
            "Password Hash Synchronization",
            "Password Hash Synchronisation"
        ],
        "explanation": "PHS synchronises a derived password hash to Entra ID."
    },
    {
        "id": "entra-004",
        "type": "flashcard",
        "category": "Entra ID",
        "question": "What is the difference between PHS and PTA?",
        "answer": "PHS enables cloud authentication using synchronised password hashes. PTA validates passwords against on-premises AD through authentication agents."
    },
    {
        "id": "entra-005",
        "type": "flashcard",
        "category": "Entra ID",
        "question": "Create a Conditional Access policy requiring MFA for Finance users accessing Microsoft 365.",
        "answer": "Create a policy targeting the Finance group and Office 365 resource. Select Require multifactor authentication under Grant. Exclude emergency access accounts, test in report-only mode, review results and enable after approval. Entra ID P1 or equivalent licensing is required."
    },
    {
        "id": "entra-006",
        "type": "multiple-choice",
        "category": "Entra ID",
        "question": "Which log identifies who changed a Conditional Access policy?",
        "options": [
            "Sign-in logs",
            "Provisioning logs",
            "Audit logs",
            "Risk detections"
        ],
        "answer": "Audit logs",
        "explanation": "Audit logs record configuration changes and their initiators."
    },
    {
        "id": "entra-007",
        "type": "true-false",
        "category": "Entra ID",
        "question": "Disabled per-user MFA means a user cannot be prompted for MFA.",
        "options": [
            "True",
            "False"
        ],
        "answer": "False",
        "explanation": "Conditional Access or Security Defaults can still require MFA."
    },
    {
        "id": "entra-008",
        "type": "written",
        "category": "Entra ID",
        "question": "Which tool simulates Conditional Access evaluation for a specified sign-in?",
        "answers": [
            "What If",
            "What If tool"
        ],
        "explanation": "The tool evaluates applicable policies using supplied sign-in conditions."
    },
    {
        "id": "entra-009",
        "type": "flashcard",
        "category": "Entra ID",
        "question": "Explain the difference between per-user MFA and Conditional Access MFA.",
        "answer": "Per-user MFA applies legacy account-level enforcement. Conditional Access evaluates conditions such as application, location and device state before applying MFA requirements."
    },
    {
        "id": "entra-010",
        "type": "flashcard",
        "category": "Entra ID",
        "question": "Create a dynamic security group for Finance employees.",
        "answer": "Go to Groups > New group. Select Security and Dynamic User. Set the rule to (user.department -eq \"Finance\"). Validate against sample users and create the group. Ensure appropriate licensing."
    },
    {
        "id": "entra-011",
        "type": "multiple-choice",
        "category": "Entra ID",
        "question": "Which DNS record is commonly used to verify an Entra custom domain?",
        "options": [
            "PTR",
            "SRV",
            "CNAME",
            "TXT"
        ],
        "answer": "TXT",
        "explanation": "A TXT record can prove ownership of a custom domain."
    },
    {
        "id": "entra-012",
        "type": "true-false",
        "category": "Entra ID",
        "question": "Removing a user from a licensing group removes licences inherited solely from that group.",
        "options": [
            "True",
            "False"
        ],
        "answer": "True",
        "explanation": "Other direct or group-based assignments can preserve the same licence."
    },
    {
        "id": "entra-013",
        "type": "written",
        "category": "Entra ID",
        "question": "Which feature sends cloud password resets back to on-premises AD?",
        "answers": [
            "Password writeback"
        ],
        "explanation": "Password writeback updates the on-premises password through the configured hybrid identity service."
    },
    {
        "id": "entra-014",
        "type": "flashcard",
        "category": "Entra ID",
        "question": "How would you troubleshoot a failed SSPR attempt for a synchronised user?",
        "answer": "Check SSPR scope, registered methods, licensing, audit logs, password writeback configuration, connector health, AD permissions and password policy restrictions."
    },
    {
        "id": "entra-015",
        "type": "flashcard",
        "category": "Entra ID",
        "question": "Configure SSPR for a pilot group in a hybrid environment.",
        "answer": "Create a pilot security group. Under Password reset > Properties select Selected and assign the group. Configure verification requirements and authentication methods. Verify writeback, licensing and AD permissions, then test with a pilot account."
    },
    {
        "id": "entra-016",
        "type": "multiple-choice",
        "category": "Entra ID",
        "question": "Which identity represents an application in a specific tenant?",
        "options": [
            "Application object",
            "Service principal",
            "Administrative unit",
            "Device object"
        ],
        "answer": "Service principal",
        "explanation": "A service principal is the tenant-local application identity."
    },
    {
        "id": "entra-017",
        "type": "true-false",
        "category": "Entra ID",
        "question": "Delegated API permissions allow an application to act on behalf of a signed-in user.",
        "options": [
            "True",
            "False"
        ],
        "answer": "True",
        "explanation": "Delegated access is constrained by granted scopes and the user’s applicable permissions."
    },
    {
        "id": "entra-018",
        "type": "written",
        "category": "Entra ID",
        "question": "Which XML-based protocol is commonly used for enterprise application SSO?",
        "answers": [
            "SAML",
            "SAML 2.0"
        ],
        "explanation": "SAML exchanges assertions between an identity provider and a service provider."
    },
    {
        "id": "entra-019",
        "type": "flashcard",
        "category": "Entra ID",
        "question": "Explain the difference between App registrations and Enterprise applications.",
        "answer": "App registrations manage application definitions and credentials. Enterprise applications manage tenant-local service principals, assignments, consent and applicable SSO or provisioning settings."
    },
    {
        "id": "entra-020",
        "type": "flashcard",
        "category": "Entra ID",
        "question": "Restrict an enterprise application to an approved security group.",
        "answer": "Open the enterprise application. Under Properties set Assignment required to Yes. Under Users and groups assign the approved group. Review existing assignments and test authorised and unauthorised users. Group assignment requires appropriate licensing."
    },
    {
        "id": "entra-021",
        "type": "multiple-choice",
        "category": "Entra ID",
        "question": "Which device identity is normally created when a personal device is registered for work access without joining Entra ID?",
        "options": [
            "Hybrid Entra joined",
            "Entra joined",
            "Entra registered",
            "Domain controller"
        ],
        "answer": "Entra registered",
        "explanation": "Entra registration supports work access from personal devices without a full Entra join."
    },
    {
        "id": "entra-022",
        "type": "true-false",
        "category": "Entra ID",
        "question": "Disabling an Entra device automatically deletes its Intune record.",
        "options": [
            "True",
            "False"
        ],
        "answer": "False",
        "explanation": "Entra and Intune maintain separate device records."
    },
    {
        "id": "entra-023",
        "type": "written",
        "category": "Entra ID",
        "question": "Which Windows command displays Entra device join status?",
        "answers": [
            "dsregcmd /status"
        ],
        "explanation": "The output includes device state and relevant authentication information."
    },
    {
        "id": "entra-024",
        "type": "flashcard",
        "category": "Entra ID",
        "question": "Explain Entra registered, Entra joined and hybrid Entra joined devices.",
        "answer": "Registered devices have a work identity alongside their existing sign-in. Entra joined devices are joined directly to Entra ID. Hybrid joined devices are joined to on-premises AD and registered as hybrid joined in Entra ID."
    },
    {
        "id": "entra-025",
        "type": "flashcard",
        "category": "Entra ID",
        "question": "Investigate why a hybrid joined laptop fails a compliant-device access requirement.",
        "answer": "Check the failed sign-in and Conditional Access results. Compare its device ID with Entra and Intune records. Run dsregcmd /status, check Intune compliance details and last check-in, then resolve the identified issue before retesting."
    },
    {
        "id": "entra-026",
        "type": "multiple-choice",
        "category": "Entra ID",
        "question": "Which feature scopes supported administrative roles to a subset of directory objects?",
        "options": [
            "Administrative units",
            "Named locations",
            "Authentication strengths",
            "Access packages"
        ],
        "answer": "Administrative units",
        "explanation": "Administrative units allow scoped delegation for supported roles and resources."
    },
    {
        "id": "entra-027",
        "type": "true-false",
        "category": "Entra ID",
        "question": "SMS satisfies the built-in phishing-resistant MFA authentication strength.",
        "options": [
            "True",
            "False"
        ],
        "answer": "False",
        "explanation": "Phishing-resistant methods include supported passkeys, Windows Hello for Business and qualifying certificate-based authentication."
    },
    {
        "id": "entra-028",
        "type": "written",
        "category": "Entra ID",
        "question": "Which session control governs how often users must reauthenticate?",
        "answers": [
            "Sign-in frequency",
            "Sign in frequency"
        ],
        "explanation": "Sign-in frequency defines reauthentication requirements for applicable sessions."
    },
    {
        "id": "entra-029",
        "type": "flashcard",
        "category": "Entra ID",
        "question": "What is the difference between an eligible and an active PIM role assignment?",
        "answer": "An eligible assignment requires activation before permissions become available. An active assignment grants permissions during its active period without a separate activation step."
    },
    {
        "id": "entra-030",
        "type": "flashcard",
        "category": "Entra ID",
        "question": "Configure a Helpdesk Administrator role to require PIM activation with approval.",
        "answer": "In PIM > Microsoft Entra roles, configure the role settings to require approval, justification and appropriate MFA or authentication context. Set a short activation duration and approvers. Assign the user as eligible and test activation. Appropriate PIM licensing is required."
    },
    {
        "id": "entra-031",
        "type": "multiple-choice",
        "category": "Entra ID",
        "question": "Which feature periodically reassesses whether users still need application access?",
        "options": [
            "Identity Secure Score",
            "Access reviews",
            "Named locations",
            "Password protection"
        ],
        "answer": "Access reviews",
        "explanation": "Access reviews allow reviewers to confirm or remove existing access."
    },
    {
        "id": "entra-032",
        "type": "true-false",
        "category": "Entra ID",
        "question": "B2B guest users can be subject to Conditional Access policies in the resource tenant.",
        "options": [
            "True",
            "False"
        ],
        "answer": "True",
        "explanation": "The resource tenant can apply its policies to external users, subject to cross-tenant trust settings."
    },
    {
        "id": "entra-033",
        "type": "written",
        "category": "Entra ID",
        "question": "Which setting can allow a partner tenant’s MFA claim to satisfy your MFA requirement?",
        "answers": [
            "Inbound MFA trust",
            "MFA trust"
        ],
        "explanation": "Inbound cross-tenant trust can accept MFA performed in the home tenant."
    },
    {
        "id": "entra-034",
        "type": "flashcard",
        "category": "Entra ID",
        "question": "What is the difference between delegated and application API permissions?",
        "answer": "Delegated permissions operate in the context of a signed-in user. Application permissions allow an application to act as itself without a signed-in user and generally require administrator consent."
    },
    {
        "id": "entra-035",
        "type": "flashcard",
        "category": "Entra ID",
        "question": "Configure a quarterly access review for guests in a security group.",
        "answer": "In ID Governance > Access reviews create a review for the target group, select guest users only, assign reviewers, configure quarterly recurrence and decide how denied or unanswered reviews are handled. Verify licensing and review results before applying removals."
    },
    {
        "id": "entra-036",
        "type": "multiple-choice",
        "category": "Entra ID",
        "question": "Which sign-in log category is most useful for investigating an application authenticating with its own client secret?",
        "options": [
            "Interactive user sign-ins",
            "Non-interactive user sign-ins",
            "Service principal sign-ins",
            "Managed identity sign-ins"
        ],
        "answer": "Service principal sign-ins",
        "explanation": "Service principal sign-ins record application-only authentication by service principals."
    },
    {
        "id": "entra-037",
        "type": "true-false",
        "category": "Entra ID",
        "question": "Report-only Conditional Access policies enforce their configured block controls.",
        "options": [
            "True",
            "False"
        ],
        "answer": "False",
        "explanation": "Report-only evaluates policy outcomes without enforcing the policy controls."
    },
    {
        "id": "entra-038",
        "type": "written",
        "category": "Entra ID",
        "question": "What is the default Entra Connect Sync scheduler interval?",
        "answers": [
            "30 minutes",
            "30 min"
        ],
        "explanation": "The default built-in scheduler interval is 30 minutes."
    },
    {
        "id": "entra-039",
        "type": "flashcard",
        "category": "Entra ID",
        "question": "How would you investigate a synchronised AD attribute that is not updating in Entra ID?",
        "answer": "Verify the on-premises attribute and source of authority, OU and attribute filtering, connector import and synchronisation results, export errors and object matching. Check scheduler health and confirm the cloud value after resolution."
    },
    {
        "id": "entra-040",
        "type": "flashcard",
        "category": "Entra ID",
        "question": "Investigate a duplicate UPN synchronisation error.",
        "answer": "Review Entra Connect Health or Synchronization Service Manager export errors. Identify both conflicting objects in AD and Entra, including deleted objects if relevant. Correct the authoritative attribute after confirming ownership, run a delta sync and verify the export succeeds."
    },
    {
        "id": "entra-041",
        "type": "multiple-choice",
        "category": "Entra ID",
        "question": "Which feature detects leaked credentials and other identity risk signals?",
        "options": [
            "Administrative units",
            "Identity Protection",
            "Access reviews",
            "Custom branding"
        ],
        "answer": "Identity Protection",
        "explanation": "Identity Protection uses risk detections to identify potentially compromised identities."
    },
    {
        "id": "entra-042",
        "type": "true-false",
        "category": "Entra ID",
        "question": "A Conditional Access policy can use sign-in risk and user risk as separate conditions.",
        "options": [
            "True",
            "False"
        ],
        "answer": "True",
        "explanation": "Risk-based policies can evaluate these distinct signals with appropriate Entra ID P2 licensing."
    },
    {
        "id": "entra-043",
        "type": "written",
        "category": "Entra ID",
        "question": "Which feature measures identity security posture through recommended improvements?",
        "answers": [
            "Identity Secure Score"
        ],
        "explanation": "Identity Secure Score tracks recommended identity security actions."
    },
    {
        "id": "entra-044",
        "type": "flashcard",
        "category": "Entra ID",
        "question": "What is the difference between user risk and sign-in risk?",
        "answer": "User risk estimates the likelihood that an identity is compromised. Sign-in risk estimates the likelihood that a particular authentication attempt is unauthorised."
    },
    {
        "id": "entra-045",
        "type": "flashcard",
        "category": "Entra ID",
        "question": "Create a policy blocking high-risk sign-ins.",
        "answer": "Create a Conditional Access policy targeting users and all resources, with appropriate emergency access exclusions. Select High under Sign-in risk and Block access under Grant. Test in report-only mode, review impact and enable after approval. Entra ID P2 is required."
    },
    {
        "id": "entra-046",
        "type": "multiple-choice",
        "category": "Entra ID",
        "question": "Which credential is generally preferable to a long-lived client secret when a workload cannot use managed identity or federation?",
        "options": [
            "User password",
            "SMS code",
            "App password",
            "Certificate"
        ],
        "answer": "Certificate",
        "explanation": "Certificate-based application authentication avoids shared client secrets, although private keys still require protection and rotation."
    },
    {
        "id": "entra-047",
        "type": "true-false",
        "category": "Entra ID",
        "question": "Revoking user sign-in sessions guarantees that every existing access token becomes invalid immediately.",
        "options": [
            "True",
            "False"
        ],
        "answer": "False",
        "explanation": "Existing access tokens may remain valid until expiry unless supported mechanisms such as Continuous Access Evaluation invalidate access sooner."
    },
    {
        "id": "entra-048",
        "type": "written",
        "category": "Entra ID",
        "question": "Which authentication method provides a time-limited passcode for onboarding passwordless credentials?",
        "answers": [
            "Temporary Access Pass",
            "TAP"
        ],
        "explanation": "TAP can bootstrap registration of supported authentication methods."
    },
    {
        "id": "entra-049",
        "type": "flashcard",
        "category": "Entra ID",
        "question": "How would you investigate repeated unexpected MFA prompts?",
        "answer": "Review interactive and non-interactive sign-in logs, authentication details, Conditional Access session controls, device state, client token behaviour and risk events. Determine whether prompts are legitimate or indicate attempted compromise."
    },
    {
        "id": "entra-050",
        "type": "flashcard",
        "category": "Entra ID",
        "question": "Configure phishing-resistant MFA for privileged administrators.",
        "answer": "Create a Conditional Access policy targeting appropriate directory roles and resources. Require the built-in phishing-resistant MFA authentication strength. Ensure administrators have compatible methods, exclude emergency access accounts, test in report-only mode and roll out after approval."
    }
];


export default entraQuestions;