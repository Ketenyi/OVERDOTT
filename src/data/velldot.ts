export type VelldotProductStatus = 'verified' | 'module-available' | 'development' | 'details-pending';

export type VelldotProduct = {
  slug: string;
  name: string;
  shortName: string;
  status: VelldotProductStatus;
  statusLabel: string;
  description: string;
  accent: string;
  surface: 'suite' | 'operations' | 'finance' | 'people' | 'service' | 'retail' | 'identity';
  features: string[];
  audience?: string[];
  painPoints?: string[];
  outcomes?: string[];
  workflow?: string[];
  useCases?: Array<{ title: string; description: string }>;
  consideration: string;
  navigation: Array<{ href: string; label: string }>;
};

const standaloneNavigation = (slug: string) => [
  { href: `/velldot/${slug}/`, label: 'Overview' },
  { href: `/velldot/${slug}/features/`, label: 'Features' },
  { href: `/velldot/${slug}/pricing/`, label: 'Pricing' },
  { href: `/velldot/${slug}/trial/`, label: 'Trial & Demo' },
  { href: `/velldot/${slug}/resources/`, label: 'Resources' },
  { href: `/velldot/${slug}/support/`, label: 'Support' },
];

export const velldotProducts: VelldotProduct[] = [
  {
    slug: 'erp', name: 'Velldot ERP', shortName: 'ERP', status: 'verified', statusLabel: 'Verified build',
    description: 'A modular business management product with verified organization workspaces and ERP capabilities.',
    accent: '#5b43b8', surface: 'suite',
    features: ['Organization workspaces', 'Modular business operations', 'PDF and CSV reporting'],
    consideration: 'Configured around your organization, modules, users and operating workflows.',
    navigation: [
      { href: '/velldot/erp/', label: 'Overview' },
      { href: '/velldot/erp/features/', label: 'Features' },
      { href: '/velldot/erp/pricing/', label: 'Pricing' },
      { href: '/velldot/erp/resources/', label: 'Resources' },
      { href: '/velldot/erp/support/', label: 'Support' },
    ],
  },
  {
    slug: 'projects', name: 'Velldot Projects', shortName: 'Projects', status: 'module-available', statusLabel: 'Verified project management capabilities',
    description: 'Plan and govern delivery through portfolios, Gantt schedules, tasks, approvals, costs and project analytics.',
    accent: '#2860a8', surface: 'operations',
    features: ['Portfolios, tenders and Gantt', 'Tasks, kanban and teams', 'Timesheets and expenses', 'Change control, UAT and SLA', 'Analytics and scheduled reports'],
    consideration: 'Designed for structured delivery, clear ownership and connected project reporting.',
    navigation: standaloneNavigation('projects'),
  },
  {
    slug: 'finance', name: 'Velldot Finance', shortName: 'Finance', status: 'module-available', statusLabel: 'Verified ERP module',
    description: 'Manage invoicing, chart of accounts, journals, ledgers and financial reporting in a structured finance workspace.',
    accent: '#13705b', surface: 'finance',
    features: ['Quotations, invoices and receivables', 'Chart of accounts and journals', 'Ledger and trial balance', 'Financial statements', 'Banking'],
    consideration: 'Designed for clear account structures, controlled journals and dependable financial reporting.',
    navigation: standaloneNavigation('finance'),
  },
  {
    slug: 'procurement', name: 'Velldot Procurement', shortName: 'Procurement', status: 'module-available', statusLabel: 'Verified ERP module',
    description: 'Control purchasing and supplier obligations from requests and purchase orders to receipts, bills and payments.',
    accent: '#8a5a20', surface: 'operations',
    features: ['Purchase orders and RFQs', 'Goods receipts', 'Supplier bills and payments', 'Accounts-payable aging'],
    consideration: 'Configured to support your purchasing process, approvals and supplier workflow.',
    navigation: standaloneNavigation('procurement'),
  },
  {
    slug: 'hr', name: 'Velldot HR', shortName: 'HR', status: 'module-available', statusLabel: 'Verified people management capabilities',
    description: 'Support employees, payroll, leave, attendance, performance and recruitment from a structured people workspace.',
    accent: '#b24f73', surface: 'people',
    features: ['Employees and attendance', 'Leave management', 'Recruitment and performance', 'Payroll and payslips', 'Training and succession'],
    consideration: 'Designed to bring employee, payroll, leave and performance processes into one workspace.',
    navigation: standaloneNavigation('hr'),
  },
  {
    slug: 'inventory', name: 'Velldot Inventory', shortName: 'Inventory', status: 'module-available', statusLabel: 'Verified ERP module',
    description: 'Track products, categories, stock movements, transfers and inventory reporting across organizational locations.',
    accent: '#3c7a73', surface: 'operations',
    features: ['Products and categories', 'Stock movements and transfers', 'Adjustments', 'Valuation and low-stock reports'],
    consideration: 'Designed for clear stock visibility, organized movements and dependable inventory reporting.',
    navigation: standaloneNavigation('inventory'),
  },
  {
    slug: 'sales-crm', name: 'Velldot Sales & CRM', shortName: 'Sales & CRM', status: 'module-available', statusLabel: 'Verified ERP module',
    description: 'Turn quotations, sales opportunities, client relationships and vendor records into a clear, accountable sales operation.',
    accent: '#c06b32', surface: 'finance',
    features: ['Quotations and pipeline', 'Clients and vendors', 'Relationship records', 'Reports and exports'],
    audience: ['Sales teams', 'Relationship managers', 'Finance and operations teams', 'Growing organizations'],
    painPoints: ['Sales activity is spread across messages, sheets and disconnected records.', 'Teams need a clear view of opportunities, quotations and follow-up.', 'Managers need reliable reporting without rebuilding progress information manually.', 'Client and vendor information needs consistent ownership and access.'],
    outcomes: ['Create a shared view of pipeline and sales activity.', 'Prepare quotations from organized customer and opportunity records.', 'Give managers a clearer basis for review and forecasting.', 'Keep relationship information and exports available to the right teams.', 'Support consistent follow-up across sales and operations.'],
    workflow: ['Capture', 'Qualify', 'Quote', 'Review', 'Convert', 'Report'],
    useCases: [
      { title: 'Manage the sales pipeline', description: 'Move opportunities through a defined sequence with clear ownership and status.' },
      { title: 'Prepare and track quotations', description: 'Create quotation activity from organized client and sales records for consistent follow-up.' },
      { title: 'Unify client relationships', description: 'Give teams a structured place to understand clients, vendors and ongoing relationship history.' },
      { title: 'Report on sales activity', description: 'Use reports and exports to review pipeline progress and operational sales information.' },
    ],
    consideration: 'Designed for connected sales activity, organized relationships and clear pipeline reporting.',
    navigation: standaloneNavigation('sales-crm'),
  },
  {
    slug: 'helpdesk', name: 'Velldot Helpdesk & SLA', shortName: 'Helpdesk & SLA', status: 'module-available', statusLabel: 'Verified ERP module',
    description: 'Structure ticket intake, assignment and service follow-up with SLA countdowns, surveys, preventive checks and AMC tracking.',
    accent: '#4a6d7c', surface: 'service',
    features: ['Ticket engine and routing', 'SLA countdowns and contracts', 'Preventive health checks', 'AMC tracking', 'Surveys and email ingestion'],
    consideration: 'Configured around your service teams, ticket flow, response targets and contract requirements.',
    navigation: standaloneNavigation('helpdesk'),
  },
  {
    slug: 'assets', name: 'Velldot Asset Management', shortName: 'Asset Management', status: 'module-available', statusLabel: 'Verified ERP module',
    description: 'Maintain an asset register with lifecycle records, QR check-in/out, depreciation, custody and repair history.',
    accent: '#667a35', surface: 'service',
    features: ['Asset register and labels', 'QR check-in and checkout', 'Maintenance and repair history', 'Depreciation', 'Endpoint-agent inventory'],
    consideration: 'Configured for your asset lifecycle, custody process and maintenance program.',
    navigation: standaloneNavigation('assets'),
  },
  {
    slug: 'pos', name: 'Velldot POS', shortName: 'POS', status: 'module-available', statusLabel: 'Verified ERP module',
    description: 'Run fast checkout sessions with split payments, receipts, refunds, voids and real-time operational reporting.',
    accent: '#b73d35', surface: 'retail',
    features: ['Fast checkout and receipts', 'Split payments', 'Refunds and voids', 'Till sessions and operators', 'Reporting'],
    consideration: 'Designed for fast checkout, controlled operations and connected inventory and finance workflows.',
    navigation: standaloneNavigation('pos'),
  },
  {
    slug: 'signatures', name: 'Velldot Signatures', shortName: 'Signatures', status: 'module-available', statusLabel: 'Verified digital identity capabilities',
    description: 'Manage email signatures and privacy-first digital cards, rotating QR codes and Apple and Google Wallet passes.',
    accent: '#176b87', surface: 'identity',
    features: ['Email signature templates', 'Deployment queues', 'Mailbox integrations', 'Privacy-first digital cards', 'Rotating QR codes', 'Apple and Google Wallet passes'],
    consideration: 'Designed for consistent email identity, controlled deployment and engaging digital contact sharing.',
    navigation: standaloneNavigation('signatures'),
  },
];

export const standaloneVelldotProducts = velldotProducts.filter((product) =>
  !['erp'].includes(product.slug),
);

export const getVelldotProduct = (slug: string) =>
  velldotProducts.find((product) => product.slug === slug);

const signupModuleBySlug: Record<string, string> = {
  erp: 'erp',
  projects: 'projects',
  finance: 'finance',
  procurement: 'procurement',
  hr: 'human-resources',
  inventory: 'inventory',
  'sales-crm': 'sales-crm',
  helpdesk: 'helpdesk',
  assets: 'assets',
  pos: 'point-of-sale',
  signatures: 'signatures',
};

export const buildVelldotSignupUrl = (slug: string) => {
  const module = signupModuleBySlug[slug] || slug;
  const params = new URLSearchParams({
    module,
    modules: module,
    product: slug,
    source: 'overdott-corporate',
  });
  return `https://velldot.overdott.com/signup?${params.toString()}`;
};
