import type { ServicePillarId } from './services';

export type Problem = {
  id: string;
  label: string;
  shortLabel: string;
  pillar: ServicePillarId;
  summary: string;
  useCaseSlug: string;
  cta: string;
  interest: string;
};

export const problems: Problem[] = [
  {
    id: 'disconnected-systems',
    label: 'Important work is spread across spreadsheets, email and different systems.',
    shortLabel: 'Disconnected systems',
    pillar: 'software',
    summary: 'A connected business application can bring requirements, records and reporting into a clearer shared workflow.',
    useCaseSlug: 'custom-business-application',
    cta: 'Explore a connected business application',
    interest: 'software-development',
  },
  {
    id: 'website-outgrown',
    label: 'Your website no longer explains the business or supports the next step customers need.',
    shortLabel: 'An outdated website',
    pillar: 'software',
    summary: 'A website or web application should match the current offer, audience and customer journey—not just look different.',
    useCaseSlug: 'website-or-web-application',
    cta: 'Plan a website or web application',
    interest: 'website-development',
  },
  {
    id: 'software-does-not-fit',
    label: 'Available software does not fit an important business process.',
    shortLabel: 'Software that does not fit',
    pillar: 'software',
    summary: 'Requirements discovery can establish whether configuration, integration or custom development is the practical path.',
    useCaseSlug: 'custom-business-application',
    cta: 'Discuss a custom software requirement',
    interest: 'software-development',
  },
  {
    id: 'manual-approvals',
    label: 'Approvals depend on email, paperwork and repeated follow-up.',
    shortLabel: 'Manual approvals',
    pillar: 'automation',
    summary: 'A structured approval workflow can make request status, responsibility and decision records easier to track.',
    useCaseSlug: 'approval-workflow-automation',
    cta: 'Explore approval automation',
    interest: 'business-automation',
  },
  {
    id: 'customer-enquiries',
    label: 'Customer enquiries are recorded manually and follow-up is inconsistent.',
    shortLabel: 'Customer enquiries',
    pillar: 'automation',
    summary: 'An enquiry workflow can capture information, assign ownership, notify staff and track follow-up.',
    useCaseSlug: 'customer-enquiry-management',
    cta: 'Explore enquiry management',
    interest: 'business-automation',
  },
  {
    id: 'employee-onboarding',
    label: 'Onboarding tasks involve several people, tools and easy-to-miss steps.',
    shortLabel: 'Employee onboarding',
    pillar: 'automation',
    summary: 'A coordinated onboarding workflow can connect tasks, approvals, notifications and completion checks.',
    useCaseSlug: 'employee-onboarding-automation',
    cta: 'Explore onboarding automation',
    interest: 'business-automation',
  },
  {
    id: 'manual-reporting',
    label: 'Management reports require repeated collection from different spreadsheets.',
    shortLabel: 'Manual reporting',
    pillar: 'automation',
    summary: 'Automated collection and reporting can reduce repetitive preparation when data sources and definitions are clear.',
    useCaseSlug: 'management-reporting-automation',
    cta: 'Explore reporting automation',
    interest: 'business-automation',
  },
  {
    id: 'account-access',
    label: 'You are concerned about employee, former employee or administrator access.',
    shortLabel: 'Account access',
    pillar: 'cybersecurity',
    summary: 'An identity and access review can clarify MFA, administrative accounts, permissions and leaver processes.',
    useCaseSlug: 'microsoft-365-security-review',
    cta: 'Explore a Microsoft 365 security review',
    interest: 'cybersecurity-assessment',
  },
  {
    id: 'endpoint-risk',
    label: 'Device protection and update coverage are difficult to see or manage.',
    shortLabel: 'Endpoint protection',
    pillar: 'cybersecurity',
    summary: 'A scoped endpoint review can establish device visibility, protection status, update coverage and exceptions.',
    useCaseSlug: 'endpoint-patch-management',
    cta: 'Explore endpoint and patch management',
    interest: 'cybersecurity-assessment',
  },
  {
    id: 'security-visibility',
    label: 'Security priorities are unclear and improvements are difficult to prioritise.',
    shortLabel: 'Security visibility',
    pillar: 'cybersecurity',
    summary: 'A readiness checklist can highlight discussion areas before a properly scoped assessment.',
    useCaseSlug: 'microsoft-365-security-review',
    cta: 'Start with a readiness check',
    interest: 'cybersecurity-assessment',
  },
  {
    id: 'service-requests',
    label: 'IT requests are handled through email and informal channels.',
    shortLabel: 'IT service requests',
    pillar: 'itsm',
    summary: 'A structured request process can create a central record, clear ownership and better reporting.',
    useCaseSlug: 'it-service-request-management',
    cta: 'Explore IT service request management',
    interest: 'itsm-consultation',
  },
  {
    id: 'incident-visibility',
    label: 'There is no central view of incidents, priorities and resolution ownership.',
    shortLabel: 'Incident visibility',
    pillar: 'itsm',
    summary: 'Incident and problem management can clarify restoration, escalation and root-cause follow-up.',
    useCaseSlug: 'it-service-request-management',
    cta: 'Discuss incident management',
    interest: 'itsm-consultation',
  },
  {
    id: 'asset-visibility',
    label: 'IT assets, changes and support history lack consistent records.',
    shortLabel: 'Asset visibility',
    pillar: 'itsm',
    summary: 'Asset and configuration visibility can support better support, lifecycle and change decisions.',
    useCaseSlug: 'it-service-request-management',
    cta: 'Discuss ITSM foundations',
    interest: 'itsm-consultation',
  },
];

export const findProblem = (id: string | null | undefined) =>
  id ? problems.find((problem) => problem.id === id) : undefined;
