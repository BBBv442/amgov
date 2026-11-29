/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AmgoalProvider } from './context/AmgoalContext';
import { SimpleShell } from './components/SimpleShell';
import { SimpleOverviewView } from './components/SimpleOverviewView';
import { SimpleNodeGraphView } from './components/SimpleNodeGraphView';
import { SimpleQualityPdpaView } from './components/SimpleQualityPdpaView';
import { SimpleLifecycleApprovalView } from './components/SimpleLifecycleApprovalView';
import {
  SimpleApiAuditView,
  SimpleDocsView,
} from './components/SimpleApiAuditDocsViews';

export default function App() {
  return (
    <HashRouter>
      <AmgoalProvider>
        <SimpleShell>
          <Routes>
            <Route path="/" element={<SimpleOverviewView />} />
            <Route path="/node-graph" element={<SimpleNodeGraphView />} />
            <Route path="/quality-pdpa" element={<SimpleQualityPdpaView />} />
            <Route path="/lifecycle-approval" element={<SimpleLifecycleApprovalView />} />
            <Route path="/api-audit" element={<SimpleApiAuditView />} />
            <Route path="/docs" element={<SimpleDocsView />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </SimpleShell>
      </AmgoalProvider>
    </HashRouter>
  );
}
