export const enquiryCategories = [
  'Software & Web Development',
  'Business Process Automation',
  'Cybersecurity',
  'IT Service Management',
  'Velldot ERP',
  'Technology Sourcing',
  'General Enquiry',
] as const;

export type EnquiryCategory = (typeof enquiryCategories)[number];

export const enquiryTypes = [
  'General enquiry',
  'Software consultation',
  'Website consultation',
  'Automation consultation',
  'Security assessment',
  'ITSM consultation',
  'IT infrastructure consultation',
  'IT operations consultation',
  'Technology sourcing',
  'Digital presence consultation',
  'Velldot product walkthrough',
  'Velldot early access',
  'Velldot deployment and licensing',
  'Velldot documentation',
  'Velldot general enquiry',
] as const;

export type EnquiryType = (typeof enquiryTypes)[number];

const categoryByInterest: Record<string, EnquiryCategory> = {
  'digital-development': 'Software & Web Development',
  'website-development': 'Software & Web Development',
  'software-development': 'Software & Web Development',
  'digital-marketing': 'Software & Web Development',
  'business-automation': 'Business Process Automation',
  'business-process-automation': 'Business Process Automation',
  'cybersecurity': 'Cybersecurity',
  'cybersecurity-assessment': 'Cybersecurity',
  'security-readiness': 'Cybersecurity',
  'it-infrastructure': 'IT Service Management',
  'infrastructure': 'IT Service Management',
  'itsm-consultation': 'IT Service Management',
  'it-service-management': 'IT Service Management',
  'itsm-maturity': 'IT Service Management',
  'cloud-it-management': 'IT Service Management',
  'technology-procurement': 'Technology Sourcing',
  'velldot': 'Velldot ERP',
  'velldot-demo': 'Velldot ERP',
  'velldot-early-access': 'Velldot ERP',
  'velldot-deployment': 'Velldot ERP',
  'velldot-documentation': 'Velldot ERP',
  'velldot-contact': 'Velldot ERP',
  'velldot-trial': 'Velldot ERP',
  'velldot-purchase': 'Velldot ERP',
  'velldot-sales': 'Velldot ERP',
  general: 'General Enquiry',
};

const typeByInterest: Record<string, EnquiryType> = {
  'digital-development': 'Software consultation',
  'website-development': 'Website consultation',
  'software-development': 'Software consultation',
  'digital-marketing': 'Digital presence consultation',
  'business-automation': 'Automation consultation',
  'business-process-automation': 'Automation consultation',
  'cybersecurity': 'Security assessment',
  'cybersecurity-assessment': 'Security assessment',
  'security-readiness': 'Security assessment',
  'it-infrastructure': 'IT infrastructure consultation',
  infrastructure: 'IT infrastructure consultation',
  'itsm-consultation': 'ITSM consultation',
  'it-service-management': 'ITSM consultation',
  'itsm-maturity': 'ITSM consultation',
  'cloud-it-management': 'IT operations consultation',
  'technology-procurement': 'Technology sourcing',
  'velldot-demo': 'Velldot product walkthrough',
  'velldot-early-access': 'Velldot early access',
  'velldot-deployment': 'Velldot deployment and licensing',
  'velldot-documentation': 'Velldot documentation',
  'velldot-contact': 'Velldot general enquiry',
  'velldot-trial': 'Velldot early access',
  'velldot-purchase': 'Velldot deployment and licensing',
  'velldot-sales': 'Velldot deployment and licensing',
};

export type EnquiryContext = {
  interest?: string;
  source?: string;
  pillar?: string;
  problem?: string;
  useCase?: string;
  tool?: string;
  modules?: string[];
  summary?: string;
  enquiryType?: EnquiryType;
};

export const categoryForInterest = (interest: string | null | undefined): EnquiryCategory =>
  (interest && categoryByInterest[interest]) || 'General Enquiry';

export const typeForInterest = (interest: string | null | undefined): EnquiryType =>
  (interest && typeByInterest[interest]) || 'General enquiry';

export const buildEnquiryUrl = (context: EnquiryContext = {}) => {
  const params = new URLSearchParams();
  const values: Record<string, string | undefined> = {
    interest: context.interest,
    source: context.source,
    pillar: context.pillar,
    problem: context.problem,
    useCase: context.useCase,
    tool: context.tool,
    summary: context.summary,
    type: context.enquiryType,
  };

  Object.entries(values).forEach(([key, value]) => {
    if (value?.trim()) params.set(key, value.trim().slice(0, key === 'summary' ? 1200 : 180));
  });
  if (context.modules?.length) params.set('modules', context.modules.join(','));

  const query = params.toString();
  return `/contact/${query ? `?${query}` : ''}#enquiry`;
};
