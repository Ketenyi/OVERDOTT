<?php
declare(strict_types=1);

header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');
header('Cache-Control: no-store');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: /contact/', true, 303);
    exit;
}

function clean_text(mixed $value, int $maxLength): string
{
    if (!is_string($value)) {
        return '';
    }

    $value = trim(str_replace(["\r", "\0"], '', $value));
    return mb_substr($value, 0, $maxLength, 'UTF-8');
}

function clean_line(mixed $value, int $maxLength): string
{
    return trim(preg_replace('/[\r\n\t]+/', ' ', clean_text($value, $maxLength)) ?? '');
}

function redirect_with_status(string $status, array $context = []): never
{
    $location = $status === 'success' ? '/contact/success/' : '/contact/error/';
    $params = [];
    $allowedKeys = ['interest', 'type', 'service', 'contactMethod', 'source', 'pillar', 'problem', 'useCase', 'tool', 'modules', 'summary'];
    $limits = [
        'interest' => 60,
        'type' => 100,
        'service' => 140,
        'contactMethod' => 20,
        'source' => 180,
        'pillar' => 60,
        'problem' => 100,
        'useCase' => 140,
        'tool' => 100,
        'modules' => 300,
        'summary' => 1200,
    ];

    if ($status === 'error') {
        $params['status'] = 'error';
    }
    foreach ($allowedKeys as $key) {
        if (isset($context[$key]) && is_string($context[$key]) && $context[$key] !== '') {
            $params[$key] = clean_line($context[$key], $limits[$key]);
        }
    }
    if ($params !== []) {
        $location .= '?' . http_build_query($params, '', '&', PHP_QUERY_RFC3986);
    }
    if ($status === 'error') {
        $location .= '#enquiry-error';
    }

    header('Location: ' . $location, true, 303);
    exit;
}

$honeypot = clean_text($_POST['bot-field'] ?? '', 200);
if ($honeypot !== '') {
    redirect_with_status('success');
}

$name = clean_line($_POST['name'] ?? '', 120);
$organization = clean_line($_POST['organization'] ?? '', 180);
$email = clean_line($_POST['email'] ?? '', 180);
$phone = clean_line($_POST['phone'] ?? '', 60);
$service = clean_line($_POST['service'] ?? '', 140);
$enquiryType = clean_line($_POST['type'] ?? '', 100);
$description = clean_text($_POST['description'] ?? '', 5000);
$consent = clean_line($_POST['privacy-consent'] ?? '', 10);
$interest = clean_line($_POST['interest'] ?? '', 60);
$contactMethod = clean_line($_POST['contact-method'] ?? '', 20);
$source = clean_line($_POST['source'] ?? '', 180);
$pillar = clean_line($_POST['pillar'] ?? '', 60);
$problem = clean_line($_POST['problem'] ?? '', 100);
$useCase = clean_line($_POST['useCase'] ?? '', 140);
$tool = clean_line($_POST['tool'] ?? '', 100);
$modules = clean_line($_POST['modules'] ?? '', 300);
$summary = clean_text($_POST['summary'] ?? '', 1200);

$context = compact('interest', 'source', 'pillar', 'problem', 'useCase', 'tool', 'modules', 'summary', 'service');
$context['type'] = $enquiryType;
$context['contactMethod'] = $contactMethod;

$allowedCategories = [
    'Software & Web Development',
    'Business Process Automation',
    'Cybersecurity',
    'IT Service Management',
    'Velldot ERP',
    'Technology Sourcing',
    'General Enquiry',
];
$allowedTypes = [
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
];
$allowedContactMethods = ['email', 'phone', 'whatsapp'];
$allowedInterests = [
    '',
    'general',
    'digital-development',
    'website-development',
    'software-development',
    'digital-marketing',
    'business-automation',
    'business-process-automation',
    'cybersecurity',
    'cybersecurity-assessment',
    'security-readiness',
    'it-infrastructure',
    'infrastructure',
    'itsm-consultation',
    'it-service-management',
    'itsm-maturity',
    'cloud-it-management',
    'technology-procurement',
    'velldot',
    'velldot-demo',
    'velldot-early-access',
    'velldot-deployment',
    'velldot-documentation',
    'velldot-contact',
    'velldot-trial',
    'velldot-purchase',
    'velldot-sales',
];
$allowedPillars = ['', 'software', 'automation', 'cybersecurity', 'itsm', 'velldot'];
$allowedProblems = [
    '',
    'disconnected-systems',
    'website-outgrown',
    'software-does-not-fit',
    'manual-approvals',
    'customer-enquiries',
    'employee-onboarding',
    'manual-reporting',
    'account-access',
    'endpoint-risk',
    'security-visibility',
    'service-requests',
    'incident-visibility',
    'asset-visibility',
];
$allowedUseCases = [
    '',
    'website-or-web-application',
    'custom-business-application',
    'customer-enquiry-management',
    'approval-workflow-automation',
    'employee-onboarding-automation',
    'management-reporting-automation',
    'microsoft-365-security-review',
    'endpoint-patch-management',
    'it-service-request-management',
];
$allowedTools = [
    '',
    'software-planner',
    'automation-estimator',
    'security-readiness',
    'itsm-maturity',
    'velldot-module-explorer',
    'problem-explorer',
];
$allowedModules = [
    '',
    'projects',
    'finance',
    'procurement',
    'sales-crm',
    'human-resources',
    'inventory',
    'helpdesk',
    'assets',
    'point-of-sale',
    'signatures',
];

if (!in_array($interest, $allowedInterests, true)) {
    $interest = 'general';
}
if (!in_array($pillar, $allowedPillars, true)) {
    $pillar = '';
}
if (!in_array($problem, $allowedProblems, true)) {
    $problem = '';
}
if (!in_array($useCase, $allowedUseCases, true)) {
    $useCase = '';
}
if (!in_array($tool, $allowedTools, true)) {
    $tool = '';
}
$moduleIds = array_values(array_unique(array_filter(
    array_map('trim', explode(',', $modules)),
    static fn (string $module): bool => in_array($module, $allowedModules, true) && $module !== '',
)));
$modules = implode(',', array_slice($moduleIds, 0, 10));
$context = compact('interest', 'source', 'pillar', 'problem', 'useCase', 'tool', 'modules', 'summary', 'service');
$context['type'] = $enquiryType;
$context['contactMethod'] = $contactMethod;

if (clean_line($_SERVER['HTTP_SEC_FETCH_SITE'] ?? '', 30) === 'cross-site') {
    redirect_with_status('error', $context);
}

$needsPhone = in_array($contactMethod, ['phone', 'whatsapp'], true);
if (
    $name === ''
    || !filter_var($email, FILTER_VALIDATE_EMAIL)
    || !in_array($service, $allowedCategories, true)
    || !in_array($enquiryType, $allowedTypes, true)
    || !in_array($contactMethod, $allowedContactMethods, true)
    || $description === ''
    || mb_strlen($description, 'UTF-8') < 10
    || $consent !== 'yes'
    || ($needsPhone && $phone === '')
) {
    redirect_with_status('error', $context);
}

$to = clean_line(getenv('OVERDOTT_CONTACT_EMAIL') ?: 'info@overdott.com', 180);
$from = clean_line(getenv('OVERDOTT_MAIL_FROM') ?: 'no-reply@overdott.com', 180);
if (!filter_var($to, FILTER_VALIDATE_EMAIL)) {
    $to = 'info@overdott.com';
}
if (!filter_var($from, FILTER_VALIDATE_EMAIL)) {
    $from = 'no-reply@overdott.com';
}

$subject = 'Overdott website enquiry: ' . $service . ' / ' . $enquiryType;
$contactLabels = [
    'email' => 'Email',
    'phone' => 'Phone call',
    'whatsapp' => 'WhatsApp',
];

$bodyLines = [
    'New Overdott website enquiry',
    '',
    'Name: ' . $name,
    'Organization: ' . ($organization !== '' ? $organization : 'Not provided'),
    'Email: ' . $email,
    'Phone: ' . ($phone !== '' ? $phone : 'Not provided'),
    'Preferred contact: ' . $contactLabels[$contactMethod],
    'Service area: ' . $service,
    'Enquiry type: ' . $enquiryType,
    'Interest: ' . ($interest !== '' ? $interest : 'general'),
    '',
    'Enquiry context:',
    'Source: ' . ($source !== '' ? $source : 'Not provided'),
    'Pillar: ' . ($pillar !== '' ? $pillar : 'Not provided'),
    'Problem: ' . ($problem !== '' ? $problem : 'Not provided'),
    'Use case: ' . ($useCase !== '' ? $useCase : 'Not provided'),
    'Tool: ' . ($tool !== '' ? $tool : 'Not provided'),
    'Velldot modules: ' . ($modules !== '' ? $modules : 'Not provided'),
    'Summary: ' . ($summary !== '' ? $summary : 'Not provided'),
    '',
    'Message:',
    $description,
];
$body = implode("\n", $bodyLines);

$headers = implode("\r\n", [
    'From: Overdott Website <' . $from . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
]);

$sent = mail($to, $subject, $body, $headers);
redirect_with_status($sent ? 'success' : 'error', $context);
