# 11. กระบวนการอนุมัติและสิทธิ์ตามบทบาท (Approval Workflows & RBAC)

## กระบวนการอนุมัติ 12 ขั้นตอน (`/governance/approvals`)

```mermaid
stateDiagram-v2
    [*] --> submitted
    submitted --> steward_review
    steward_review --> owner_review: Steward Approves
    owner_review --> security_review: Confidential / Restricted / External
    owner_review --> approved: Internal Low Risk
    security_review --> privacy_review: Security Officer Approves
    privacy_review --> legal_review: DPO Approves (External)
    privacy_review --> approved: DPO Approves (Internal)
    legal_review --> executive_approval: Legal Officer Approves (High Risk)
    legal_review --> approved: Legal Officer Approves (Medium/Low)
    executive_approval --> approved: Executive Approves
    steward_review --> returned: Return for Revision
    owner_review --> rejected: Reject Request
```

## สิทธิ์ Least-Privilege RBAC (12 บทบาท)
ระบบบังคับตรวจสิทธิ์ด้วย `canRoleActOnApproval(roleId, currentStep)` ในทุกคำขอ:
- `steward_review` → เฉพาะ **Data Steward** หรือ **DGO**
- `owner_review` → เฉพาะ **Data Owner**
- `security_review` → เฉพาะ **Security Officer**
- `privacy_review` → เฉพาะ **Privacy Officer / DPO**
- `legal_review` → เฉพาะ **Legal Officer**
- `executive_approval` → เฉพาะ **Executive**
- บทบาทอื่น เช่น `Data Analyst`, `Auditor`, `External Consumer` ไม่สามารถกดอนุมัติแทนได้
