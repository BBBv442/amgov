# 18. คู่มือนักพัฒนาและสถาปัตยกรรมโค้ด (Developer & Architecture Guide)

## โครงสร้างโมดูลหลัก
- `src/types/amgoal.ts`: TypeScript Interfaces ทั้งหมด (Assets, Dictionary, Quality, Approvals, Lineage, Audit, Policies, Privacy)
- `src/utils/amgoalEngine.ts`: ฟังก์ชันบริสุทธิ์ (Pure Functions) ที่แยกจาก React UI เพื่อความเสถียรและทดสอบได้ด้วย `tsx --test`:
  - `computeQuality7Score`
  - `validateExternalSharingGate`
  - `canRoleActOnApproval` & `applyApprovalAction`
  - `computeImpactAnalysis` (BFS traversal)
  - `maskFieldForDisplay` & `exportRowsToCsv`
- `src/context/AmgoalContext.tsx`: React Context พร้อม `localStorage` key `amgoal_enterprise_prototype_v2`
- `src/components/`:
  - `ShellLayout.tsx`, `ExecutiveDashboard.tsx`
  - `DataManagementViews.tsx`, `DataQualityViews.tsx`, `LineageGraphModule.tsx`, `LifecycleAndRetentionViews.tsx`
  - `GovernanceWorkflowViews.tsx`, `SecurityPrivacyViews.tsx`, `ExchangeAndServicesViews.tsx`, `AnalyticsAuditAdminViews.tsx`

## แผนภาพสถาปัตยกรรมโมดูล (Component Flow)

```mermaid
flowchart TD
    APP[App.tsx - HashRouter] --> CTX[AmgoalProvider - localStorage]
    CTX --> SHELL[ShellLayout - Header + 8-Group Sidebar]
    SHELL --> PAGES[9 Feature View Modules]
    PAGES --> ENGINE[amgoalEngine.ts - Pure Governance Logic]
    PAGES --> DATA[mockDatabase.ts & mockDatabasePart2.ts]
```
