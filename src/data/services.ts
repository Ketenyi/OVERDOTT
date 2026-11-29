export const pillarIds = ['software', 'automation', 'cybersecurity', 'itsm'] as const;

export type ServicePillarId = (typeof pillarIds)[number];
export type PillarVisual = 'software' | 'workflow' | 'security' | 'itsm';

export type Service = {
  slug: string;
  pillar: ServicePillarId | null;
  relatedPillars: ServicePillarId[];
  supporting?: boolean;
  parent?: { label: string; href: string };
  category: string;
  title: string;
  summary: string;
  image: string;
  cta: string;
  interest: string;
  enquiryType?: string;
  problems: string[];
  capabilities: string[];
  technologies?: string[];
  faqs: { question: string; answer: string }[];
  related: string[];
  useCaseSlugs: string[];
};

export type ServicePillar = {
  id: ServicePillarId;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  href: string;
  interest: string;
  cta: string;
  visual: PillarVisual;
  outcomes: string[];
  services: { title: string; description: string }[];
  serviceSlugs: string[];
  problemIds: string[];
  useCaseSlugs: string[];
  tool?: { id: string; label: string; href: string };
  startingPointsLabel: 'Project starting points' | 'Engagement areas';
  startingPoints: string[];
  technologies?: string[];
};

export const servicePillars: ServicePillar[] = [
  {
    id: 'software',
    number: '01',
    title: 'Software & Web Development',
    shortTitle: 'Software & web',
    summary: 'Business websites, custom applications, portals and integrations designed around the work your organization needs to do.',
    description: 'When your website, applications and business processes no longer fit together, we help define the requirement and build a practical digital solution around it.',
    href: '/digital-services/',
    interest: 'digital-development',
    cta: 'Discuss Your Software Project',
    visual: 'software',
    outcomes: [
      'Make your offer and customer journey clearer online.',
      'Replace unsuitable tools with purpose-built applications.',
      'Connect systems and reduce repeated data entry.',
      'Create a maintainable foundation for future change.',
    ],
    services: [
      { title: 'Business Websites', description: 'Clear, responsive websites that explain your offer and make it easier for customers to take the next step.' },
      { title: 'E-commerce', description: 'Online stores with product, order and customer journeys shaped around your operating requirements.' },
      { title: 'Web Applications', description: 'Database-driven applications for internal operations, customer services and business workflows.' },
      { title: 'Custom Software', description: 'Purpose-built software for requirements that off-the-shelf products do not adequately address.' },
      { title: 'ERP Implementation', description: 'Requirements, configuration, rollout and support discussions for suitable business management systems.' },
      { title: 'Portals & Integrations', description: 'Customer portals, APIs and connections between the tools your business already uses.' },
      { title: 'Modernisation & Maintenance', description: 'Improve existing digital products through focused usability, performance, functionality and maintenance work.' },
    ],
    serviceSlugs: ['website-development', 'software-development', 'digital-marketing'],
    problemIds: ['disconnected-systems', 'website-outgrown', 'software-does-not-fit'],
    useCaseSlugs: ['website-or-web-application', 'custom-business-application'],
    tool: { id: 'software-planner', label: 'Plan a software or website project', href: '/digital-services/#software-planner' },
    startingPointsLabel: 'Project starting points',
    startingPoints: ['Business Website', 'E-commerce Development', 'Custom Web Application', 'Customer Portal', 'System Integration', 'Software Modernisation'],
  },
  {
    id: 'automation',
    number: '02',
    title: 'Business Process Automation',
    shortTitle: 'Process automation',
    summary: 'Replace repetitive manual work with structured workflows, approvals, notifications and connected business information.',
    description: 'Manual approvals, scattered spreadsheets and repeated data entry make work harder to track. We help map the process, identify a practical automation path and implement it around your existing tools.',
    href: '/services/business-process-automation/',
    interest: 'business-automation',
    cta: 'Discuss an Automation Opportunity',
    visual: 'workflow',
    outcomes: [
      'Reduce repetitive administrative work.',
      'Make process status and ownership clearer.',
      'Standardise approvals and information capture.',
      'Improve reporting and operational visibility.',
    ],
    services: [
      { title: 'Workflow Automation', description: 'Digitise repeatable processes with structured steps, routing, notifications and records.' },
      { title: 'Approvals & Digital Forms', description: 'Replace paper or email approvals with controlled forms, decision stages and escalation.' },
      { title: 'Customer Enquiry Workflows', description: 'Capture, assign and track enquiries so follow-up has clear ownership.' },
      { title: 'Employee Onboarding', description: 'Coordinate accounts, equipment, access and departmental tasks through a shared checklist.' },
      { title: 'Data Synchronisation', description: 'Connect systems and reduce repeated entry where reliable interfaces are available.' },
      { title: 'Reporting Automation', description: 'Bring operational information together through scheduled collection and reporting workflows.' },
      { title: 'Document Workflows', description: 'Structure document intake, review, approval, storage and retrieval.' },
      { title: 'Microsoft Power Automate', description: 'Explore appropriate Microsoft 365 automation after reviewing licences, connectors, data and governance requirements.' },
    ],
    serviceSlugs: ['business-process-automation'],
    problemIds: ['manual-approvals', 'customer-enquiries', 'employee-onboarding', 'manual-reporting'],
    useCaseSlugs: ['customer-enquiry-management', 'approval-workflow-automation', 'employee-onboarding-automation', 'management-reporting-automation'],
    tool: { id: 'automation-estimator', label: 'Estimate time spent on a repetitive task', href: '/services/business-process-automation/#automation-estimator' },
    startingPointsLabel: 'Engagement areas',
    startingPoints: ['Process Assessment', 'Approval Automation', 'Customer Enquiry Workflow', 'Employee Onboarding', 'Reporting Automation', 'System Integration'],
    technologies: ['Microsoft Power Automate', 'Microsoft 365', 'Business applications', 'APIs and connectors', 'Databases and reporting tools'],
  },
  {
    id: 'cybersecurity',
    number: '03',
    title: 'Cybersecurity',
    shortTitle: 'Cybersecurity',
    summary: 'Practical security reviews and implementation for identities, endpoints, email, cloud configuration and business data.',
    description: 'Security priorities become clearer when they are tied to real business risks. We help review the environment, identify gaps and scope practical improvements without promising guaranteed protection.',
    href: '/services/cybersecurity/',
    interest: 'cybersecurity-assessment',
    cta: 'Request a Security Assessment',
    visual: 'security',
    outcomes: [
      'Improve visibility into accounts, devices and controls.',
      'Strengthen identity and access practices.',
      'Prioritise endpoint, email and cloud security work.',
      'Establish clearer security responsibilities and next steps.',
    ],
    services: [
      { title: 'Cybersecurity Assessments', description: 'Scoped reviews of relevant systems, controls and business risks.' },
      { title: 'Microsoft 365 Security', description: 'Review identity, administrative access, email and tenant configuration priorities.' },
      { title: 'Identity & Access', description: 'Improve account lifecycle, permissions, administrative access and MFA practices.' },
      { title: 'Endpoint Security', description: 'Review device protection, update coverage and management visibility.' },
      { title: 'Security Configuration', description: 'Practical hardening and configuration work agreed within the engagement scope.' },
      { title: 'Vulnerability Review Support', description: 'Authorised assessment planning and remediation support appropriate to the environment.' },
      { title: 'Cloud Security Reviews', description: 'Review cloud configuration, access and governance priorities.' },
      { title: 'Security Awareness & Policy', description: 'Develop practical guidance, responsibilities and incident-reporting expectations.' },
    ],
    serviceSlugs: ['cybersecurity'],
    problemIds: ['account-access', 'endpoint-risk', 'security-visibility'],
    useCaseSlugs: ['microsoft-365-security-review', 'endpoint-patch-management'],
    tool: { id: 'security-readiness', label: 'Check your security readiness', href: '/services/cybersecurity/#security-readiness' },
    startingPointsLabel: 'Engagement areas',
    startingPoints: ['Security Assessment', 'Microsoft 365 Review', 'Identity & Access Review', 'Endpoint Security', 'Cloud Configuration Review', 'Security Planning'],
  },
  {
    id: 'itsm',
    number: '04',
    title: 'IT Service Management',
    shortTitle: 'IT service management',
    summary: 'Structure IT support, incidents, requests, assets, changes and reporting around clear ownership and service priorities.',
    description: 'When IT requests live in email and incidents lack a central record, management has limited visibility. We help define and implement practical ITSM processes and suitable supporting platforms.',
    href: '/services/it-service-management/',
    interest: 'itsm-consultation',
    cta: 'Discuss Your IT Service Delivery',
    visual: 'itsm',
    outcomes: [
      'Create a central view of IT requests and incidents.',
      'Clarify ownership, priorities and escalation.',
      'Improve asset, change and SLA visibility.',
      'Reduce manual reporting and repeat service issues.',
    ],
    services: [
      { title: 'ITSM Consulting', description: 'Review current service delivery and define practical processes, responsibilities and priorities.' },
      { title: 'Service Desk Implementation', description: 'Configure structured request intake, assignment, communication and reporting.' },
      { title: 'Incident & Problem Management', description: 'Track disruption, restoration and root-cause follow-up.' },
      { title: 'Service Request Management', description: 'Standardise recurring requests with clear fulfilment steps.' },
      { title: 'Change Management', description: 'Introduce review, approval, scheduling and documentation for IT changes.' },
      { title: 'IT Asset Management', description: 'Improve visibility into devices, ownership, lifecycle and relevant configuration information.' },
      { title: 'SLA & Reporting', description: 'Define meaningful service targets and reporting around actual operating needs.' },
      { title: 'IT Service Automation', description: 'Connect request, approval, notification and reporting workflows where appropriate.' },
    ],
    serviceSlugs: ['it-service-management', 'infrastructure', 'cloud-it-management'],
    problemIds: ['service-requests', 'incident-visibility', 'asset-visibility'],
    useCaseSlugs: ['it-service-request-management', 'endpoint-patch-management'],
    tool: { id: 'itsm-maturity', label: 'Assess your ITSM maturity', href: '/services/it-service-management/#itsm-maturity' },
    startingPointsLabel: 'Engagement areas',
    startingPoints: ['ITSM Review', 'Service Desk Implementation', 'Incident Management', 'Asset Visibility', 'Change Management', 'SLA & Reporting'],
  },
];

export const services: Service[] = [
  {
    slug: 'website-development',
    pillar: 'software',
    relatedPillars: ['automation'],
    category: 'Software & Web Development',
    title: 'Corporate website and web application development',
    summary: 'Build a credible business website, online store, focused landing page or web application with clear content, responsive design and a maintainable foundation.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=85',
    cta: 'Discuss a Website Project',
    interest: 'website-development',
    enquiryType: 'Website consultation',
    problems: [
      'Your website does not clearly explain your offer to customers.',
      'The experience feels outdated or difficult to use on a phone.',
      'Content, services and enquiry paths are unclear.',
      'Your site is difficult to update, extend or integrate.',
    ],
    capabilities: [
      'Corporate websites and company profiles',
      'E-commerce development and online transactions',
      'Campaign landing pages and conversion journeys',
      'Responsive, accessible design and development',
      'Custom web applications and customer-facing tools',
      'Website redesign, modernization and maintenance',
      'API and third-party system integrations',
      'Content management, technical SEO foundations and analytics planning',
      'Testing, handover and documentation',
    ],
    faqs: [
      { question: 'Can you help with content?', answer: 'Content structure and copywriting can be discussed during project planning. Deliverables are defined in the scope.' },
      { question: 'Can you build more than a brochure website?', answer: 'Yes. E-commerce, landing pages, web applications and integration requirements can be explored. Scope, ownership and dependencies are agreed before development.' },
      { question: 'Can you improve our existing website?', answer: 'Yes. A modernization engagement can review design, usability, performance, functionality and maintenance needs before proposing changes.' },
      { question: 'Will the website work on mobile?', answer: 'Responsive layouts are part of the proposed approach. Devices and user journeys should be included in acceptance testing.' },
      { question: 'Do you promise search rankings?', answer: 'No. Technical SEO foundations can be implemented, but rankings depend on many factors and are not guaranteed.' },
    ],
    related: ['software-development', 'digital-marketing', 'cloud-it-management'],
    useCaseSlugs: ['website-or-web-application'],
  },
  {
    slug: 'software-development',
    pillar: 'software',
    relatedPillars: ['automation', 'itsm'],
    category: 'Software & Web Development',
    title: 'Custom software and business application development',
    summary: 'Design and build practical business applications around your requirements, users, data and existing systems.',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=85',
    cta: 'Discuss Your Software Project',
    interest: 'software-development',
    enquiryType: 'Software consultation',
    problems: [
      'Important operations depend on disconnected spreadsheets and manual records.',
      'Available software does not fit an important business workflow.',
      'Employees repeatedly enter the same information into different systems.',
      'An existing application cannot support growth or required reporting.',
    ],
    capabilities: [
      'Business requirements and process discovery',
      'Custom business application design and development',
      'Web application and customer portal development',
      'Database-driven applications and reporting',
      'ERP evaluation, implementation and integration',
      'API development and business system connections',
      'Software modernization, maintenance and documentation',
    ],
    faqs: [
      { question: 'When is custom software appropriate?', answer: 'It is worth exploring when a defined business requirement is not adequately served by available products, or when integration, workflow and ownership needs justify a purpose-built solution.' },
      { question: 'Do you already have a standard product for every requirement?', answer: 'No. We distinguish custom development, appropriate existing products and Overdott product initiatives during scoping.' },
      { question: 'Can you connect our existing systems?', answer: 'Integration can be explored after reviewing the systems, available interfaces and intended workflow.' },
      { question: 'How is a project estimated?', answer: 'An estimate follows a requirements discussion and written scope identifying assumptions, dependencies and deliverables.' },
    ],
    related: ['website-development', 'business-process-automation', 'technology-procurement'],
    useCaseSlugs: ['custom-business-application', 'website-or-web-application'],
  },
  {
    slug: 'business-process-automation',
    pillar: 'automation',
    relatedPillars: ['software', 'itsm'],
    category: 'Business Process Automation',
    title: 'Business process and workflow automation',
    summary: 'Map and automate approvals, enquiries, onboarding, reporting and other repetitive work with practical digital workflows.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=85',
    cta: 'Discuss an Automation Opportunity',
    interest: 'business-automation',
    enquiryType: 'Automation consultation',
    problems: [
      'Approvals depend on email, paper or repeated follow-up.',
      'Customer enquiries are recorded manually and inconsistently.',
      'Onboarding tasks are spread across people and systems.',
      'Management reports require repeated collection from spreadsheets.',
    ],
    capabilities: [
      'Business process assessment and workflow mapping',
      'Approval workflows and digital forms',
      'Customer enquiry capture, assignment and follow-up',
      'Employee onboarding and task orchestration',
      'Reporting and data collection automation',
      'System integrations and data synchronization',
      'Microsoft Power Automate where appropriate to the environment',
      'Implementation, testing, documentation and support',
    ],
    technologies: ['Microsoft Power Automate', 'Microsoft 365', 'Business applications', 'APIs and connectors', 'Databases and reporting tools'],
    faqs: [
      { question: 'Which processes are suitable for automation?', answer: 'Repeatable processes with clear inputs, rules, owners and outcomes are good candidates. Exceptions and decision points should be understood before implementation.' },
      { question: 'Can we start with one workflow?', answer: 'Yes. A focused workflow can be a practical starting point when its users, data and integration boundaries are clear.' },
      { question: 'Do we need Microsoft Power Automate?', answer: 'Not necessarily. The appropriate approach depends on existing systems, licences, governance, data and the complexity of the process.' },
      { question: 'Will automation guarantee savings?', answer: 'No. Estimates describe potential effort and scope. Actual outcomes depend on process design, adoption, data quality and implementation.' },
    ],
    related: ['software-development', 'cloud-it-management', 'it-service-management'],
    useCaseSlugs: ['customer-enquiry-management', 'approval-workflow-automation', 'employee-onboarding-automation', 'management-reporting-automation'],
  },
  {
    slug: 'cybersecurity',
    pillar: 'cybersecurity',
    relatedPillars: ['itsm'],
    category: 'Cybersecurity',
    title: 'Cybersecurity assessment and implementation',
    summary: 'Review and strengthen identity, endpoint, email, cloud and data-security practices through scoped assessments and practical implementation.',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1600&q=85',
    cta: 'Request a Security Assessment',
    interest: 'cybersecurity-assessment',
    enquiryType: 'Security assessment',
    problems: [
      'Former employees or changing roles may leave inappropriate access.',
      'Administrative and business accounts may lack consistent MFA protection.',
      'Device, email or cloud controls are inconsistent or poorly understood.',
      'Security priorities are unclear and difficult to prioritise.',
    ],
    capabilities: [
      'Scoped cybersecurity and Microsoft 365 assessments',
      'Identity, access and account lifecycle reviews',
      'Endpoint security and patch-management reviews',
      'Email, cloud and security configuration reviews',
      'Authorised vulnerability assessment planning and remediation support',
      'Security monitoring and log-management planning',
      'Security policy, awareness and incident-preparedness guidance',
      'Practical hardening and implementation within agreed scope',
    ],
    faqs: [
      { question: 'Does an assessment guarantee protection?', answer: 'No assessment or control can guarantee security. The goal is to identify relevant risks and prioritise practical improvements.' },
      { question: 'Can you review our Microsoft 365 environment?', answer: 'Yes. A scoped review can cover tenant configuration, identity, administrative access, email and endpoint-related priorities.' },
      { question: 'Can you implement recommendations?', answer: 'Implementation can be included in a proposal where it fits the engagement and required expertise.' },
      { question: 'Is the online readiness check a security audit?', answer: 'No. It is an educational checklist that highlights discussion priorities. Professional assessment requires authorisation and a defined scope.' },
    ],
    related: ['cloud-it-management', 'infrastructure', 'it-service-management'],
    useCaseSlugs: ['microsoft-365-security-review', 'endpoint-patch-management'],
  },
  {
    slug: 'it-service-management',
    pillar: 'itsm',
    relatedPillars: ['cybersecurity', 'automation'],
    category: 'IT Service Management',
    title: 'IT service management and implementation',
    summary: 'Structure IT requests, incidents, changes, assets and reporting around clear ownership, priorities and service visibility.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=85',
    cta: 'Discuss Your IT Service Delivery',
    interest: 'itsm-consultation',
    enquiryType: 'ITSM consultation',
    problems: [
      'IT requests are managed through email and informal channels.',
      'There is no central view of outstanding incidents and ownership.',
      'SLA performance and recurring issues are difficult to report.',
      'Assets and changes lack consistent documentation.',
    ],
    capabilities: [
      'ITSM process review and implementation planning',
      'Service desk and service request implementation',
      'Incident, problem and change management',
      'IT asset and configuration visibility',
      'SLA definition and operational reporting',
      'Service automation and notification workflows',
      'Platform selection and configuration discussions',
      'Training, documentation and handover',
    ],
    faqs: [
      { question: 'Do we need an ITSM platform to improve service delivery?', answer: 'A platform can help, but process clarity, ownership and usable records should be defined first. The appropriate tool depends on scale, requirements and existing systems.' },
      { question: 'Can you work with our current platform?', answer: 'Platform support is confirmed after reviewing the product, version, licences and intended configuration.' },
      { question: 'Can we start with service requests?', answer: 'Yes. A focused request catalogue can be a practical starting point before wider incident, change and asset processes.' },
      { question: 'Does the maturity check certify our ITSM?', answer: 'No. It is a discussion aid that highlights possible starting points, not a certification or formal audit.' },
    ],
    related: ['cloud-it-management', 'infrastructure', 'cybersecurity'],
    useCaseSlugs: ['it-service-request-management', 'endpoint-patch-management'],
  },
  {
    slug: 'infrastructure',
    pillar: 'itsm',
    relatedPillars: ['cybersecurity'],
    supporting: true,
    category: 'IT Infrastructure & Technical Services',
    title: 'IT infrastructure and technical services',
    summary: 'Deploy, maintain and improve the servers, virtualization, backup and technical environment that supports day-to-day business operations.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=85',
    cta: 'Discuss Your IT Environment',
    interest: 'it-infrastructure',
    enquiryType: 'IT infrastructure consultation',
    problems: [
      'Infrastructure has grown without a clear plan.',
      'Server administration and technical support need attention.',
      'Backup and recovery arrangements need review.',
      'It is unclear what to replace, retain, virtualize or expand.',
    ],
    capabilities: [
      'Server deployment, configuration and administration',
      'Windows Server and Active Directory services',
      'Virtualization deployment and support',
      'Infrastructure health assessments',
      'Backup and recovery configuration',
      'Infrastructure troubleshooting and technical support',
      'Infrastructure upgrades and optimization',
      'Technology sourcing, licensing and compatibility reviews',
      'Deployment, integration, testing and handover',
    ],
    technologies: ['Windows Server', 'VMware', 'Hyper-V', 'Nutanix', 'NetApp', 'Veeam and other backup platforms'],
    faqs: [
      { question: 'Can you work with our existing equipment?', answer: 'Yes. An engagement can start with a review of your current environment and compatibility needs before any replacement is proposed.' },
      { question: 'Do you supply equipment as well as install it?', answer: 'Technology sourcing and integration can be scoped together. Availability, licensing and procurement terms are confirmed for each enquiry.' },
      { question: 'How do you confirm technology fit?', answer: 'We review compatibility, support and deployment requirements before recommending an option. Relevant technologies are listed as delivery areas, not as a statement about every product or deployment.' },
      { question: 'Do you offer ongoing support?', answer: 'Support can be discussed and documented as part of a proposal. Coverage depends on the agreed scope.' },
    ],
    related: ['cybersecurity', 'cloud-it-management', 'technology-procurement'],
    useCaseSlugs: [],
  },
  {
    slug: 'cloud-it-management',
    pillar: 'itsm',
    relatedPillars: ['cybersecurity'],
    supporting: true,
    category: 'Cloud & IT Operations',
    title: 'Cloud, productivity and IT management',
    summary: 'Make cloud platforms, productivity tools and day-to-day IT operations easier to manage through scoped configuration and support.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=85',
    cta: 'Discuss Your IT Operations',
    interest: 'cloud-it-management',
    enquiryType: 'IT operations consultation',
    problems: [
      'Cloud services are difficult to administer.',
      'User, device or access setup is inconsistent.',
      'Manual IT tasks take time away from other work.',
      'There is limited visibility into assets, updates or service health.',
    ],
    capabilities: [
      'Cloud infrastructure planning and administration',
      'Microsoft 365 and productivity configuration',
      'Identity, endpoint and access management',
      'Patch management and IT service management',
      'Network and application monitoring and asset reporting',
    ],
    faqs: [
      { question: 'Can you work with our current cloud provider?', answer: 'An engagement can begin with your existing provider, subscriptions and configuration. Proposed changes depend on the initial review.' },
      { question: 'Can Overdott help with Microsoft 365?', answer: 'Yes. Configuration and productivity assistance can be scoped around your subscriptions, users and requirements.' },
      { question: 'Can management be ongoing?', answer: 'Ongoing administration can be considered where a suitable support scope is agreed. No service level is implied without written agreement.' },
    ],
    related: ['infrastructure', 'cybersecurity', 'it-service-management'],
    useCaseSlugs: ['endpoint-patch-management'],
  },
  {
    slug: 'technology-procurement',
    pillar: null,
    relatedPillars: ['software', 'cybersecurity', 'itsm'],
    supporting: true,
    parent: { label: 'Products', href: '/products/' },
    category: 'Technology Sourcing',
    title: 'Technology sourcing and procurement',
    summary: 'Define requirements and compare hardware, software and licensing options before committing to a purchase.',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=85',
    cta: 'Discuss a Product Requirement',
    interest: 'technology-procurement',
    enquiryType: 'Technology sourcing',
    problems: [
      'Specifications or compatibility requirements are unclear.',
      'Technically similar options are difficult to compare.',
      'Purchasing decisions have hidden implementation dependencies.',
      'Licensing needs vary across users and devices.',
    ],
    capabilities: [
      'Requirements gathering and specification reviews',
      'Hardware, software and licensing enquiries',
      'Compatibility and deployment planning',
      'Integration and implementation coordination',
    ],
    faqs: [
      { question: 'How do product enquiries work?', answer: 'We start with your requirements, compatibility and licensing needs, then confirm availability and sourcing arrangements for the enquiry.' },
      { question: 'Can I ask about one product?', answer: 'Yes. Share the product or outcome you have in mind along with compatibility and licensing requirements.' },
      { question: 'Do you sell directly online?', answer: 'This website accepts product enquiries rather than online checkout. Availability and terms are confirmed individually.' },
    ],
    related: ['infrastructure', 'cloud-it-management', 'cybersecurity'],
    useCaseSlugs: [],
  },
  {
    slug: 'digital-marketing',
    pillar: 'software',
    relatedPillars: [],
    supporting: true,
    category: 'Digital Visibility',
    title: 'Digital visibility and technical SEO',
    summary: 'Support website discoverability, content structure and online presence as part of a wider digital project, without promises of guaranteed results.',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1600&q=85',
    cta: 'Discuss Your Digital Presence',
    interest: 'digital-marketing',
    enquiryType: 'Digital presence consultation',
    problems: [
      'Prospective customers have difficulty finding your website.',
      'Your online presence is inconsistent or unclear.',
      'Digital activity lacks defined goals or measurement.',
      'Technical website issues affect discoverability.',
    ],
    capabilities: [
      'SEO foundations and technical reviews',
      'Content and online presence planning',
      'Analytics setup planning',
      'Coordination with website development',
    ],
    faqs: [
      { question: 'Can you guarantee first-page rankings?', answer: 'No. Search results depend on competition, search engine changes, content and many other factors. Rankings are never guaranteed.' },
      { question: 'Can this be combined with a website project?', answer: 'Yes. Content, technical SEO and digital visibility can be discussed together and scoped as related workstreams.' },
      { question: 'Are you a digital marketing agency?', answer: 'Overdott is a technology solutions business. Digital visibility is offered as a supporting capability where it fits a website or wider technology engagement.' },
    ],
    related: ['website-development', 'software-development', 'cloud-it-management'],
    useCaseSlugs: [],
  },
];

export const digitalServices = services.filter((service) => service.pillar === 'software');
export const coreServices = services.filter((service) => !service.supporting);
export const findService = (slug: string) => services.find((service) => service.slug === slug);
export const findPillar = (id: ServicePillarId) => servicePillars.find((pillar) => pillar.id === id);
