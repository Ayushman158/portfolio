import { MockupViewer } from './mockups';

export const metadata = {
  title: 'Keeping creative projects moving — Client Commitment Tool (work in progress)',
  description: 'A shared project plan for digital studios and their clients to keep files, approvals, and deadlines in sync. M.Des project, tested once and redesigned.',
};

export default function ClientCommitmentLayout({ children }) {
  return <MockupViewer>{children}</MockupViewer>;
}
