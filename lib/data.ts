// Centralized mock data for the e-Panchayat Portal.
// In a production deployment this would be served by REST APIs backed by PostgreSQL.

export type Role =
  | 'citizen'
  | 'sarpanch'
  | 'secretary'
  | 'member'
  | 'govt_officer'
  | 'dept_officer'
  | 'accountant'
  | 'data_entry'
  | 'super_admin';

export const ROLES: { id: Role; label: string; description: string }[] = [
  { id: 'citizen', label: 'Citizen', description: 'Apply for services, track complaints, view schemes' },
  { id: 'sarpanch', label: 'Sarpanch', description: 'Elected head — full oversight of panchayat' },
  { id: 'secretary', label: 'Panchayat Secretary', description: 'Day-to-day administration & approvals' },
  { id: 'member', label: 'Panchayat Member', description: 'Ward representative, committee member' },
  { id: 'govt_officer', label: 'Government Officer', description: 'Block/District level oversight' },
  { id: 'dept_officer', label: 'Department Officer', description: 'Department-specific approvals' },
  { id: 'accountant', label: 'Accountant', description: 'Finance, budgets, payments, audit' },
  { id: 'data_entry', label: 'Data Entry Operator', description: 'Record entry & applications processing' },
  { id: 'super_admin', label: 'Super Admin', description: 'Full CMS & system configuration' },
];

export const VILLAGE = {
  name: 'Sundarpur',
  block: 'Phagwara',
  district: 'Kapurthala',
  state: 'Punjab',
  pincode: '144401',
  gramPanchayat: 'Sundarpur Gram Panchayat',
  established: '1961',
  areaSqKm: 12.4,
};

export const STATS = {
  population: 4820,
  male: 2480,
  female: 2340,
  children: 960,
  seniorCitizens: 410,
  literacyRate: 78.5,
  households: 945,
  voters: 3210,
  sexRatio: 944,
  areaSqKm: 12.4,
  agricultureArea: 8.2,
};

export const NEWS = [
  { id: 'n1', date: '2026-07-28', title: 'Gram Sabha meeting scheduled for August 15', category: 'Governance', excerpt: 'All residents are requested to attend the quarterly Gram Sabha at the Panchayat Bhawan at 11:00 AM.' },
  { id: 'n2', date: '2026-07-22', title: 'New water tank inaugurated in Ward No. 3', category: 'Infrastructure', excerpt: 'A 50,000-litre overhead tank funded under Jal Jeevan Mission now serves 120 households.' },
  { id: 'n3', date: '2026-07-18', title: 'PM Kisan installment credited to 312 farmers', category: 'Schemes', excerpt: 'The 18th installment of PM Kisan Samman Nidhi has been disbursed to eligible beneficiaries.' },
  { id: 'n4', date: '2026-07-10', title: 'Solar street lights installed across main road', category: 'Development', excerpt: '42 solar LED street lights commissioned along the Phagwara link road.' },
  { id: 'n5', date: '2026-07-02', title: 'Free health check-up camp on July 12', category: 'Health', excerpt: 'A multi-specialty health camp will be held at the Primary Health Centre from 9 AM.' },
];

export const ANNOUNCEMENTS = [
  { id: 'a1', text: 'Property tax collection drive — last date August 31. Pay online & get 5% rebate.', priority: 'high' as const },
  { id: 'a2', text: 'Gram Sabha on 15 August 2026 at 11:00 AM. Agenda available on the portal.', priority: 'medium' as const },
  { id: 'a3', text: 'Monsoon advisory: store drinking water, report waterlogging to 1800-180-1551.', priority: 'medium' as const },
];

export const EVENTS = [
  { id: 'e1', date: '2026-08-15', title: 'Gram Sabha Meeting', time: '11:00 AM', location: 'Panchayat Bhawan', type: 'Governance' },
  { id: 'e2', date: '2026-08-12', title: 'Independence Day Flag Hoisting', time: '8:00 AM', location: 'Village Square', type: 'Ceremony' },
  { id: 'e3', date: '2026-08-20', title: 'Tree Plantation Drive', time: '7:00 AM', location: 'Village Pond Road', type: 'Environment' },
  { id: 'e4', date: '2026-09-05', title: 'Teachers Day Celebration', time: '10:00 AM', location: 'Govt Primary School', type: 'Education' },
  { id: 'e5', date: '2026-09-14', title: 'Hindi Diwali Cultural Program', time: '5:00 PM', location: 'Community Hall', type: 'Culture' },
];

export const EMERGENCY_CONTACTS = [
  { name: 'Police Control Room', number: '100', icon: 'shield' },
  { name: 'Fire Station', number: '101', icon: 'flame' },
  { name: 'Ambulance', number: '108', icon: 'ambulance' },
  { name: 'Women Helpline', number: '1091', icon: 'heart' },
  { name: 'Child Helpline', number: '1098', icon: 'baby' },
  { name: 'Electricity Fault', number: '19121', icon: 'zap' },
  { name: 'Water Supply', number: '1800-180-1551', icon: 'droplet' },
  { name: 'Disaster Management', number: '1070', icon: 'siren' },
];

export type ServiceCategory = 'certificate' | 'utility' | 'complaint' | 'request';

export const SERVICES: { id: string; name: string; category: ServiceCategory; icon: string; fee: number; days: number; description: string }[] = [
  { id: 'birth', name: 'Birth Certificate', category: 'certificate', icon: 'baby', fee: 0, days: 7, description: 'Register and obtain a birth certificate for a newborn.' },
  { id: 'death', name: 'Death Certificate', category: 'certificate', icon: 'skull', fee: 0, days: 7, description: 'Register a death and obtain the official certificate.' },
  { id: 'income', name: 'Income Certificate', category: 'certificate', icon: 'wallet', fee: 20, days: 15, description: 'Certificate declaring annual family income for scheme eligibility.' },
  { id: 'residence', name: 'Residence Certificate', category: 'certificate', icon: 'home', fee: 20, days: 10, description: 'Proof of residence within the panchayat jurisdiction.' },
  { id: 'marriage', name: 'Marriage Certificate', category: 'certificate', icon: 'heart', fee: 50, days: 15, description: 'Register a marriage and obtain the certificate.' },
  { id: 'family', name: 'Family Certificate', category: 'certificate', icon: 'users', fee: 20, days: 10, description: 'Document listing all members of a family for scheme benefits.' },
  { id: 'character', name: 'Character Certificate', category: 'certificate', icon: 'badge-check', fee: 30, days: 15, description: 'Police verification-backed character certificate.' },
  { id: 'pension', name: 'Pension Certificate', category: 'certificate', icon: 'piggy-bank', fee: 0, days: 21, description: 'Enrollment certificate for old-age, widow or disability pension.' },
  { id: 'water', name: 'Water Connection', category: 'utility', icon: 'droplet', fee: 500, days: 30, description: 'Apply for a new domestic water connection.' },
  { id: 'electricity', name: 'Electricity Recommendation', category: 'utility', icon: 'zap', fee: 0, days: 14, description: 'Panchayat recommendation letter for new electricity connection.' },
  { id: 'streetlight', name: 'Street Light Repair', category: 'complaint', icon: 'lamp', fee: 0, days: 5, description: 'Report a faulty or non-functioning street light.' },
  { id: 'road', name: 'Road Repair', category: 'complaint', icon: 'road', fee: 0, days: 10, description: 'Report potholes, damaged or kutcha roads.' },
  { id: 'drainage', name: 'Drainage Complaint', category: 'complaint', icon: 'waves', fee: 0, days: 7, description: 'Report blocked, overflowing or damaged drains.' },
  { id: 'garbage', name: 'Garbage Complaint', category: 'complaint', icon: 'trash', fee: 0, days: 3, description: 'Report uncollected waste or open dumping.' },
  { id: 'tree', name: 'Tree Plantation Request', category: 'request', icon: 'tree-pine', fee: 0, days: 14, description: 'Request saplings for plantation along roads or public land.' },
  { id: 'property', name: 'Public Property Complaint', category: 'complaint', icon: 'building', fee: 0, days: 7, description: 'Report damage to panchayat property, parks or community assets.' },
  { id: 'scholarship', name: 'Scholarship Request', category: 'request', icon: 'graduation-cap', fee: 0, days: 21, description: 'Apply for pre/post-matric scholarship recommendation.' },
  { id: 'dev_suggestion', name: 'Village Development Suggestion', category: 'request', icon: 'lightbulb', fee: 0, days: 30, description: 'Submit a suggestion for village improvement.' },
];

export const SCHEMES = [
  { id: 'pmay', name: 'Pradhan Mantri Awas Yojana - Gramin', short: 'PMAY-G', ministry: 'Ministry of Rural Development', eligibility: 'Families without pucca house, annual income below ₹3 lakh, not owning a pucca house.', benefits: '₹1.2 lakh grant for pucca house construction.', documents: ['Aadhaar', 'Bank passbook', 'Income certificate', 'Residence certificate', 'Caste certificate (if applicable)'], deadline: 'Ongoing', beneficiaries: 184, color: 'chart-1' },
  { id: 'pmkisan', name: 'PM Kisan Samman Nidhi', short: 'PM-Kisan', ministry: 'Ministry of Agriculture', eligibility: 'Small & marginal farmers holding cultivable land, excluding income-tax payers.', benefits: '₹6,000 per year in three installments directly to bank.', documents: ['Aadhaar', 'Land records', 'Bank passbook'], deadline: 'Ongoing', beneficiaries: 312, color: 'chart-2' },
  { id: 'ayushman', name: 'Ayushman Bharat PMJAY', short: 'PMJAY', ministry: 'Ministry of Health & Family Welfare', eligibility: 'Families listed in SECC 2011 database, eligible as per state criteria.', benefits: '₹5 lakh health cover per family per year, cashless treatment.', documents: ['Aadhaar', 'Ration card', 'Mobile number'], deadline: 'Ongoing', beneficiaries: 268, color: 'chart-3' },
  { id: 'mnrega', name: 'Mahatma Gandhi NREGA', short: 'MNREGA', ministry: 'Ministry of Rural Development', eligibility: 'Any adult rural resident willing to do unskilled manual work.', benefits: '100 days of guaranteed wage employment per household per year.', documents: ['Aadhaar', 'Bank passbook', 'Residence proof', 'Photograph'], deadline: 'Ongoing', beneficiaries: 540, color: 'chart-4' },
  { id: 'oldage', name: 'Indira Gandhi Old Age Pension', short: 'IGNOAPS', ministry: 'Ministry of Rural Development', eligibility: 'BPL persons aged 60 years and above.', benefits: '₹200/month (60-79 yrs), ₹500/month (80+ yrs).', documents: ['Aadhaar', 'Age proof', 'Income certificate', 'Bank passbook'], deadline: 'Ongoing', beneficiaries: 142, color: 'chart-5' },
  { id: 'widow', name: 'Indira Gandhi Widow Pension', short: 'IGNWPS', ministry: 'Ministry of Rural Development', eligibility: 'Widows aged 40-79 years from BPL families.', benefits: '₹300/month pension.', documents: ['Aadhaar', 'Death certificate of husband', 'Income certificate', 'Bank passbook'], deadline: 'Ongoing', beneficiaries: 38, color: 'chart-1' },
  { id: 'disability', name: 'Indira Gandhi Disability Pension', short: 'IGNDPS', ministry: 'Ministry of Rural Development', eligibility: 'Persons with severe (80%+) disability aged 18-79 from BPL families.', benefits: '₹300/month pension.', documents: ['Aadhaar', 'Disability certificate', 'Income certificate', 'Bank passbook'], deadline: 'Ongoing', beneficiaries: 22, color: 'chart-2' },
  { id: 'scholarship', name: 'Pre/Post Matric Scholarship', short: 'Scholarship', ministry: 'Ministry of Social Justice', eligibility: 'Students from SC/ST/OBC categories with family income below ₹2.5 lakh.', benefits: '₹1,000-₹3,500/month + reimbursement of fees.', documents: ['Aadhaar', 'Mark sheets', 'Income certificate', 'Caste certificate', 'Bank passbook'], deadline: '31 October 2026', beneficiaries: 96, color: 'chart-3' },
];

export const COMPLAINTS = [
  { id: 'CMP-2026-0421', title: 'Street light not working near House No. 14', department: 'Electricity', status: 'in_progress' as const, priority: 'medium' as const, date: '2026-07-25', ward: 3, citizen: 'Harpreet Singh', rating: 0, updates: 3 },
  { id: 'CMP-2026-0418', title: 'Garbage not collected in Ward 2 for 4 days', department: 'Sanitation', status: 'resolved' as const, priority: 'high' as const, date: '2026-07-20', ward: 2, citizen: 'Manjit Kaur', rating: 5, updates: 4 },
  { id: 'CMP-2026-0412', title: 'Potholes on main link road to Phagwara', department: 'Public Works', status: 'pending' as const, priority: 'high' as const, date: '2026-07-15', ward: 1, citizen: 'Gurpreet Singh', rating: 0, updates: 1 },
  { id: 'CMP-2026-0405', title: 'Drainage overflow near Primary School', department: 'Public Health', status: 'resolved' as const, priority: 'medium' as const, date: '2026-07-08', ward: 4, citizen: 'Sukhdev Kaur', rating: 4, updates: 5 },
  { id: 'CMP-2026-0398', title: 'Request for tree plantation along pond road', department: 'Environment', status: 'in_progress' as const, priority: 'low' as const, date: '2026-07-01', ward: 5, citizen: 'Baljinder Singh', rating: 0, updates: 2 },
  { id: 'CMP-2026-0390', title: 'Broken handpump in Ward 6', department: 'Water Supply', status: 'resolved' as const, priority: 'high' as const, date: '2026-06-24', ward: 6, citizen: 'Rajinder Pal', rating: 5, updates: 3 },
];

export const COMPLAINT_TIMELINE = [
  { status: 'Complaint Registered', date: '2026-07-25 09:14', by: 'System', note: 'Complaint auto-assigned to Electricity Department.' },
  { status: 'Under Review', date: '2026-07-25 14:30', by: 'Dept. Officer', note: 'Inspection scheduled for 26 July.' },
  { status: 'Inspection Done', date: '2026-07-26 11:00', by: 'Lineman', note: 'Fault identified in street light pole No. 14/W3. Material requisitioned.' },
  { status: 'Repair In Progress', date: '2026-07-27 10:20', by: 'Lineman', note: 'Replacement bulb and fixture dispatched. ETA 28 July.' },
];

export const PROJECTS = [
  { id: 'PRJ-2026-07', name: 'Overhead Water Tank - Ward 3', category: 'Infrastructure', budget: 18.5, spent: 16.2, funding: 'Jal Jeevan Mission', contractor: 'Punjab Jal Board', department: 'Water Supply', startDate: '2026-01-15', endDate: '2026-08-30', status: 'in_progress' as const, progress: 85, location: '31.22°N, 75.76°E' },
  { id: 'PRJ-2026-04', name: 'Solar Street Lights - Main Road', category: 'Energy', budget: 9.2, spent: 9.2, funding: 'State Finance Commission', contractor: 'Green Energy Solutions', department: 'Electricity', startDate: '2026-03-01', endDate: '2026-06-30', status: 'completed' as const, progress: 100, location: '31.23°N, 75.77°E' },
  { id: 'PRJ-2026-09', name: 'Village Road Metalling - Ward 1', category: 'Infrastructure', budget: 24.0, spent: 6.0, funding: 'PMGSY', contractor: 'Tender pending', department: 'Public Works', startDate: '2026-07-01', endDate: '2026-12-15', status: 'tender' as const, progress: 12, location: '31.22°N, 75.75°E' },
  { id: 'PRJ-2026-05', name: 'Anganwadi Centre Renovation', category: 'Social Welfare', budget: 5.5, spent: 3.1, funding: 'State Plan', contractor: 'Sharma Constructions', department: 'Women & Child Development', startDate: '2026-04-10', endDate: '2026-09-30', status: 'in_progress' as const, progress: 55, location: '31.22°N, 75.76°E' },
  { id: 'PRJ-2026-02', name: 'Community Hall Construction', category: 'Infrastructure', budget: 42.0, spent: 38.5, funding: 'MGNREGA + State', contractor: 'National Builders Ltd', department: 'Rural Development', startDate: '2025-10-01', endDate: '2026-07-31', status: 'completed' as const, progress: 100, location: '31.23°N, 75.76°E' },
  { id: 'PRJ-2026-08', name: 'Sewer Line - Ward 4 & 5', category: 'Sanitation', budget: 31.0, spent: 2.5, funding: 'SBM-Gramin', contractor: 'Tender pending', department: 'Public Health', startDate: '2026-08-01', endDate: '2027-02-28', status: 'planning' as const, progress: 5, location: '31.22°N, 75.77°E' },
];

export const FINANCE = {
  totalBudget: 285.4,
  totalIncome: 168.2,
  totalExpense: 142.6,
  balance: 25.6,
  taxCollected: 48.3,
  taxPending: 12.1,
  income: [
    { source: 'Grants (State + Central)', amount: 120.0, color: 'chart-1' },
    { source: 'Property Tax', amount: 18.5, color: 'chart-2' },
    { source: 'Water Charges', amount: 9.2, color: 'chart-3' },
    { source: 'MNREGA Funds', amount: 14.0, color: 'chart-4' },
    { source: 'Other Receipts', amount: 6.5, color: 'chart-5' },
  ],
  expense: [
    { head: 'Development Projects', amount: 72.5, color: 'chart-1' },
    { head: 'Salaries & Wages', amount: 38.0, color: 'chart-2' },
    { head: 'Maintenance', amount: 14.2, color: 'chart-3' },
    { head: 'Office & Admin', amount: 8.4, color: 'chart-4' },
    { head: 'Vendor Payments', amount: 9.5, color: 'chart-5' },
  ],
  monthly: [
    { month: 'Feb', income: 12.4, expense: 9.8 },
    { month: 'Mar', income: 28.5, expense: 14.2 },
    { month: 'Apr', income: 14.2, expense: 11.0 },
    { month: 'May', income: 16.0, expense: 13.5 },
    { month: 'Jun', income: 18.2, expense: 15.8 },
    { month: 'Jul', income: 22.1, expense: 18.4 },
  ],
};

export const ASSETS = [
  { id: 'AS-01', name: 'Panchayat Bhawan', category: 'Building', value: 85, condition: 'Good' },
  { id: 'AS-02', name: 'Community Hall', category: 'Building', value: 120, condition: 'Good' },
  { id: 'AS-03', name: 'Overhead Water Tank (50kL)', category: 'Infrastructure', value: 18.5, condition: 'New' },
  { id: 'AS-04', name: 'Solar Street Lights (42)', category: 'Asset', value: 9.2, condition: 'New' },
  { id: 'AS-05', name: 'Panchayat Tractor', category: 'Equipment', value: 6.5, condition: 'Fair' },
  { id: 'AS-06', name: 'Village Pond (4 acres)', category: 'Land', value: 40, condition: 'Fair' },
  { id: 'AS-07', name: 'Common Land (12 acres)', category: 'Land', value: 60, condition: 'Good' },
  { id: 'AS-08', name: 'Anganwadi Building', category: 'Building', value: 15, condition: 'Good' },
];

export const FACILITIES = [
  { id: 'f1', name: 'Govt Primary School', type: 'School', distance: 0.5, icon: 'graduation-cap', contact: '01826-22045' },
  { id: 'f2', name: 'Govt Senior Secondary School', type: 'School', distance: 1.8, icon: 'graduation-cap', contact: '01826-22046' },
  { id: 'f3', name: 'Primary Health Centre', type: 'Hospital', distance: 1.2, icon: 'cross', contact: '01826-22050' },
  { id: 'f4', name: 'Anganwadi Centre', type: 'Anganwadi', distance: 0.3, icon: 'baby', contact: '01826-22051' },
  { id: 'f5', name: 'State Bank of India Branch', type: 'Bank', distance: 2.1, icon: 'landmark', contact: '01826-22060' },
  { id: 'f6', name: 'SBI ATM', type: 'ATM', distance: 2.1, icon: 'credit-card', contact: '1800-11-2211' },
  { id: 'f7', name: 'Police Post', type: 'Police', distance: 1.5, icon: 'shield', contact: '100' },
  { id: 'f8', name: 'Electricity Sub-Station', type: 'Electricity', distance: 1.0, icon: 'zap', contact: '19121' },
  { id: 'f9', name: 'Bus Stop', type: 'Transport', distance: 0.8, icon: 'bus', contact: '—' },
  { id: 'f10', name: 'Weekly Market (Saturday)', type: 'Market', distance: 0.6, icon: 'shopping-basket', contact: '—' },
];

export const STAFF = [
  { id: 's1', name: 'Sardar Balwant Singh', role: 'Sarpanch', phone: '98765-43001', email: 'sarpanch@sundarpur.gov.in', ward: '—' },
  { id: 's2', name: 'Smt. Kulwant Kaur', role: 'Deputy Sarpanch', phone: '98765-43002', email: 'deputy@sundarpur.gov.in', ward: '2' },
  { id: 's3', name: 'Sh. Rajesh Kumar', role: 'Panchayat Secretary', phone: '98765-43003', email: 'secretary@sundarpur.gov.in', ward: '—' },
  { id: 's4', name: 'Sh. Gurmeet Singh', role: 'Member (Ward 1)', phone: '98765-43004', email: 'member1@sundarpur.gov.in', ward: '1' },
  { id: 's5', name: 'Smt. Harjinder Kaur', role: 'Member (Ward 4)', phone: '98765-43005', email: 'member4@sundarpur.gov.in', ward: '4' },
  { id: 's6', name: 'Sh. Manpreet Singh', role: 'Member (Ward 5)', phone: '98765-43006', email: 'member5@sundarpur.gov.in', ward: '5' },
  { id: 's7', name: 'Sh. Sukhchain Singh', role: 'Member (Ward 6)', phone: '98765-43007', email: 'member6@sundarpur.gov.in', ward: '6' },
  { id: 's8', name: 'Sh. Davinder Pal', role: 'Data Entry Operator', phone: '98765-43008', email: 'deo@sundarpur.gov.in', ward: '—' },
];

export const MEETINGS = [
  { id: 'm1', date: '2026-08-15', title: 'Gram Sabha - Q3 2026', type: 'Gram Sabha', agenda: 'Budget approval, project review, tax proposal', attendance: 0, status: 'scheduled' as const },
  { id: 'm2', date: '2026-05-12', title: 'Gram Sabha - Q2 2026', type: 'Gram Sabha', agenda: 'Annual budget, Jal Jeevan progress, street light plan', attendance: 312, status: 'completed' as const },
  { id: 'm3', date: '2026-02-15', title: 'Gram Sabha - Q1 2026', type: 'Gram Sabha', agenda: 'New year plan, scheme enrollment drive', attendance: 285, status: 'completed' as const },
  { id: 'm4', date: '2026-07-08', title: 'Finance Committee Meeting', type: 'Committee', agenda: 'Vendor payments, audit findings', attendance: 7, status: 'completed' as const },
  { id: 'm5', date: '2026-06-20', title: 'Development Committee Meeting', type: 'Committee', agenda: 'Road metalling tender review', attendance: 9, status: 'completed' as const },
];

export const GALLERY = [
  { id: 'g1', title: 'New Water Tank Inauguration', date: '2026-07-22', category: 'Infrastructure' },
  { id: 'g2', title: 'Independence Day 2025', date: '2025-08-15', category: 'Event' },
  { id: 'g3', title: 'Tree Plantation Drive', date: '2026-06-05', category: 'Environment' },
  { id: 'g4', title: 'Health Check-up Camp', date: '2026-07-12', category: 'Health' },
  { id: 'g5', title: 'Community Hall Opening', date: '2026-07-31', category: 'Infrastructure' },
  { id: 'g6', title: 'Women SHG Mela', date: '2026-05-18', category: 'Community' },
];

export const TESTIMONIALS = [
  { id: 't1', name: 'Harpreet Singh', ward: 3, text: 'I applied for an income certificate online and got it in 6 days without visiting the office once. Excellent service.', rating: 5 },
  { id: 't2', name: 'Manjit Kaur', ward: 2, text: 'Reported garbage not being collected through the portal. It was resolved within 2 days and I could track everything.', rating: 5 },
  { id: 't3', name: 'Gurpreet Singh', ward: 1, text: 'The PMAY-G process was completely transparent. I could see my application status and documents at every step.', rating: 4 },
];

export const FAQS = [
  { q: 'How do I apply for a birth certificate?', a: 'Visit Citizen Services, select Birth Certificate, fill the application form, upload the required documents and pay the fee (if applicable). You will receive a tracking number.' },
  { q: 'How can I track my complaint status?', a: 'Go to the Complaints section, enter your complaint ID (e.g. CMP-2026-0421) or log in to your citizen dashboard to see all your complaints and their live status.' },
  { q: 'What is the property tax rebate scheme?', a: 'A 5% rebate is offered on property tax paid before August 31 every year. Pay online through the Payments module to avail the rebate automatically.' },
  { q: 'How do I know if I am eligible for PM Kisan?', a: 'Visit the Government Schemes page, open PM Kisan Samman Nidhi, and check the Eligibility section. You can also use the AI Assistant to check eligibility.' },
  { q: 'When is the next Gram Sabha meeting?', a: 'The next Gram Sabha is scheduled for 15 August 2026 at 11:00 AM at the Panchayat Bhawan. The agenda is published on the portal one week in advance.' },
  { q: 'How do I register for OTP login?', a: 'On the login page, select "OTP Login", enter your registered mobile number, and verify the 6-digit OTP sent via SMS. If your number is not registered, visit the Panchayat office.' },
];

export const GOV_LINKS = [
  { name: 'Digital India', url: 'https://www.digitalindia.gov.in' },
  { name: 'eGramSwaraj', url: 'https://egramswaraj.gov.in' },
  { name: 'UMANG', url: 'https://web.umang.gov.in' },
  { name: 'DigiLocker', url: 'https://www.digilocker.gov.in' },
  { name: 'ServicePlus', url: 'https://www.serviceplus.gov.in' },
  { name: 'MyGov', url: 'https://www.mygov.in' },
];

export const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'pa', label: 'ਪੰਜਾਬੀ' },
];

// Analytics
export const ANALYTICS = {
  kpis: [
    { label: 'Total Citizens', value: '4,820', change: '+2.1%', trend: 'up' as const, icon: 'users' },
    { label: 'Active Schemes', value: '8', change: '+1', trend: 'up' as const, icon: 'landmark' },
    { label: 'Complaints Resolved', value: '1,247', change: '+18%', trend: 'up' as const, icon: 'check-circle' },
    { label: 'Certificates Issued', value: '3,560', change: '+12%', trend: 'up' as const, icon: 'award' },
    { label: 'Revenue (₹L)', value: '168.2', change: '+8.4%', trend: 'up' as const, icon: 'wallet' },
    { label: 'Avg. Resolution Time', value: '4.2d', change: '-1.1d', trend: 'up' as const, icon: 'clock' },
  ],
  certificateTrend: [
    { month: 'Feb', birth: 12, death: 4, income: 18, residence: 22 },
    { month: 'Mar', birth: 15, death: 6, income: 24, residence: 28 },
    { month: 'Apr', birth: 9, death: 3, income: 16, residence: 19 },
    { month: 'May', birth: 14, death: 5, income: 20, residence: 25 },
    { month: 'Jun', birth: 11, death: 4, income: 22, residence: 24 },
    { month: 'Jul', birth: 16, death: 7, income: 26, residence: 30 },
  ],
  complaintByDept: [
    { dept: 'Sanitation', count: 42 },
    { dept: 'Electricity', count: 38 },
    { dept: 'Public Works', count: 35 },
    { dept: 'Water', count: 28 },
    { dept: 'Health', count: 18 },
    { dept: 'Others', count: 22 },
  ],
  schemeEnrollment: [
    { name: 'MNREGA', value: 540 },
    { name: 'PM-Kisan', value: 312 },
    { name: 'Ayushman', value: 268 },
    { name: 'PMAY-G', value: 184 },
    { name: 'Old Age', value: 142 },
    { name: 'Scholarship', value: 96 },
  ],
  wardComplaints: [
    { ward: 'W1', complaints: 28 },
    { ward: 'W2', complaints: 22 },
    { ward: 'W3', complaints: 35 },
    { ward: 'W4', complaints: 19 },
    { ward: 'W5', complaints: 24 },
    { ward: 'W6', complaints: 17 },
  ],
};

export const PAYMENTS = [
  { id: 'PAY-2026-089', type: 'Property Tax', amount: 3200, date: '2026-07-28', status: 'success' as const, citizen: 'Harpreet Singh' },
  { id: 'PAY-2026-088', type: 'Water Bill', amount: 480, date: '2026-07-26', status: 'success' as const, citizen: 'Manjit Kaur' },
  { id: 'PAY-2026-087', type: 'Certificate Fee', amount: 50, date: '2026-07-24', status: 'success' as const, citizen: 'Gurpreet Singh' },
  { id: 'PAY-2026-086', type: 'Property Tax', amount: 1850, date: '2026-07-22', status: 'success' as const, citizen: 'Sukhdev Kaur' },
  { id: 'PAY-2026-085', type: 'Donation', amount: 1100, date: '2026-07-20', status: 'success' as const, citizen: 'Baljinder Singh' },
  { id: 'PAY-2026-084', type: 'Application Fee', amount: 20, date: '2026-07-18', status: 'pending' as const, citizen: 'Rajinder Pal' },
];

export const ACTIVITY_FEED = [
  { id: 'ac1', user: 'Harpreet Singh', action: 'applied for Income Certificate', time: '2 min ago', icon: 'file-text' },
  { id: 'ac2', user: 'Dept. Officer', action: 'approved CMP-2026-0418', time: '14 min ago', icon: 'check-circle' },
  { id: 'ac3', user: 'Manjit Kaur', action: 'paid Property Tax ₹3,200', time: '1 hr ago', icon: 'wallet' },
  { id: 'ac4', user: 'Secretary', action: 'published Gram Sabha notice', time: '2 hr ago', icon: 'megaphone' },
  { id: 'ac5', user: 'Gurpreet Singh', action: 'submitted a 5-star rating', time: '3 hr ago', icon: 'star' },
  { id: 'ac6', user: 'Accountant', action: 'recorded vendor payment ₹2.4L', time: '5 hr ago', icon: 'receipt' },
];

export const AGRICULTURE = {
  weather: { temp: 31, humidity: 68, wind: 12, condition: 'Partly Cloudy', rainfall: '8mm', forecast: [{ day: 'Tue', temp: 32, icon: 'sun' }, { day: 'Wed', temp: 30, icon: 'cloud-rain' }, { day: 'Thu', temp: 29, icon: 'cloud-rain' }, { day: 'Fri', temp: 31, icon: 'cloud-sun' }, { day: 'Sat', temp: 33, icon: 'sun' }] },
  crops: [
    { name: 'Paddy (Basmati)', season: 'Kharif', area: '320 ha', stage: 'Transplanting', icon: 'wheat' },
    { name: 'Maize', season: 'Kharif', area: '180 ha', stage: 'Sowing', icon: 'sprout' },
    { name: 'Wheat', season: 'Rabi', area: '410 ha', stage: 'Harvested', icon: 'wheat' },
    { name: 'Sugarcane', season: 'Annual', area: '95 ha', stage: 'Growth', icon: 'sprout' },
  ],
  marketPrices: [
    { crop: 'Wheat', price: '₹2,275/quintal', trend: 'up' as const },
    { crop: 'Basmati', price: '₹4,650/quintal', trend: 'up' as const },
    { crop: 'Maize', price: '₹1,965/quintal', trend: 'down' as const },
    { crop: 'Sugarcane', price: '₹380/quintal', trend: 'up' as const },
    { crop: 'Potato', price: '₹1,200/quintal', trend: 'down' as const },
  ],
  subsidies: [
    { name: 'PM Kisan Samman', amount: '₹6,000/yr', eligibility: 'All farmers with cultivable land' },
    { name: 'Sub-Mission on Seeds', amount: '50% subsidy', eligibility: 'Certified seed purchase' },
    { name: 'Soil Health Card', amount: 'Free testing', eligibility: 'All farmers' },
    { name: 'Crop Insurance (PMFBY)', amount: '2% premium', eligibility: 'Loanee & non-loanee farmers' },
  ],
};

export const HEALTH = {
  camps: [
    { id: 'hc1', date: '2026-08-12', title: 'Multi-specialty Health Camp', location: 'PHC Sundarpur', services: 'General, Eye, Dental, BP, Diabetes' },
    { id: 'hc2', date: '2026-08-25', title: 'Vaccination Camp (MR)', location: 'Anganwadi Centre', services: 'Measles-Rubella for 9-15 months' },
    { id: 'hc3', date: '2026-09-05', title: 'Antenatal Check-up Camp', location: 'PHC Sundarpur', services: 'ANC for expecting mothers' },
  ],
  doctors: [
    { name: 'Dr. Simran Kaur', specialization: 'General Physician', availability: 'Mon-Sat, 9 AM - 2 PM', contact: '01826-22050' },
    { name: 'Dr. Harbhajan Singh', specialization: 'Visiting Pediatrician', availability: 'Tue & Thu, 11 AM - 1 PM', contact: '01826-22050' },
  ],
  bloodBanks: [
    { name: 'Civil Hospital Phagwara', distance: '8 km', contact: '01826-22200' },
    { name: 'Tagore Hospital Jalandhar', distance: '22 km', contact: '0181-24500' },
  ],
};

export const EDUCATION = {
  schools: [
    { name: 'Govt Primary School Sundarpur', students: 142, teachers: 5, medium: 'Punjabi/Hindi', classes: '1-5' },
    { name: 'Govt Senior Secondary School', students: 385, teachers: 18, medium: 'Punjabi/Hindi/English', classes: '6-12' },
    { name: 'Anganwadi Centre', students: 48, teachers: 2, medium: 'Punjabi', classes: '3-6 yrs' },
  ],
  stats: { totalStudents: 575, totalTeachers: 25, literacyRate: 78.5, dropoutRate: 2.1, girlEnrollment: 48 },
  scholarships: [
    { name: 'Pre-Matric SC Scholarship', amount: '₹1,500/yr', eligible: 'SC students class 1-8' },
    { name: 'Post-Matric SC Scholarship', amount: '₹3,500/yr', eligible: 'SC students class 9-12' },
    { name: 'Merit Scholarship', amount: '₹5,000/yr', eligible: 'Top 3 students per class' },
  ],
};

export const EMPLOYMENT = {
  jobs: [
    { title: 'MNREGA Labour (Road Project)', type: 'Government', wage: '₹371/day', duration: '60 days', openings: 45 },
    { title: 'Data Entry Operator (Panchayat)', type: 'Contract', wage: '₹12,000/mo', duration: '11 months', openings: 1 },
    { title: 'Anganwadi Helper', type: 'Government', wage: '₹4,500/mo', duration: 'Permanent', openings: 2 },
    { title: 'Sweeper (School)', type: 'Contract', wage: '₹8,000/mo', duration: '11 months', openings: 1 },
  ],
  shgs: [
    { name: 'Sundarpur Mahila SHG', members: 14, activity: 'Pickles & Papad', contact: '98765-43010' },
    { name: 'Green Farmers Group', members: 11, activity: 'Organic Vegetables', contact: '98765-43011' },
    { name: 'Youth Skill Club', members: 18, activity: 'Tailoring & Repair', contact: '98765-43012' },
  ],
};
