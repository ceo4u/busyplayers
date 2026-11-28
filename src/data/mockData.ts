import { CrestStyle } from '../components/BrandAssets';

export interface AthleteProfile {
  id: string;
  name: string;
  listName: string;
  gradYear: string;
  city: string;
  state: string;
  country: string;
  positions: string;
  heightWeight: string;
  sport: string;
  level: string;
  avatar: string;
  hasVideo: boolean;
  hasVerifiedStats: boolean;
  gpa: string;
  bio: string;
}

export interface TeamProfile {
  id: string;
  name: string;
  level: string;
  city: string;
  state: string;
  country: string;
  conference: string;
  sport: string;
  crest: CrestStyle;
  coachCount: number;
  rosterSize: number;
}

export interface CoachProfile {
  id: string;
  name: string;
  role: string;
  team: string;
  level: string;
  city: string;
  state: string;
  country: string;
  sport: string;
  avatar: string;
  yearsAtProgram: number;
}

export interface RecruitingNeedItem {
  id: string;
  title: string;
  schoolSport: string;
  level: string;
  location: string;
  state: string;
  sport: string;
  gradClass: string;
  position: string;
  quote: string;
  postedAgo: string;
  crest: CrestStyle;
  coachAvatar: string;
  coachName: string;
}

export interface CommitmentItem {
  id: string;
  athleteName: string;
  postedAgo: string;
  gradYear: string;
  athleteLocation: string;
  athleteState: string;
  sport: string;
  athleteAvatar: string | null;
  schoolName: string;
  level: string;
  schoolLocation: string;
  schoolState: string;
  conference: string;
  crest: CrestStyle;
}

export interface JobOpeningItem {
  id: string;
  title: string;
  organization: string;
  level: string;
  location: string;
  state: string;
  sport: string;
  postedAgo: string;
  employmentType: string;
  crest: CrestStyle;
}

export interface TransferPortalItem {
  id: string;
  athleteName: string;
  postedAgo: string;
  eligibility: string;
  previousSchool: string;
  previousLevel: string;
  sport: string;
  positions: string;
  heightWeight: string;
  state: string;
  avatar: string;
}

export interface CampEventItem {
  id: string;
  title: string;
  host: string;
  level: string;
  dateRange: string;
  location: string;
  state: string;
  sport: string;
  price: string;
  crest: CrestStyle;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  organization: string;
  avatar: string | null;
}

export const ATHLETES_CAROUSEL: AthleteProfile[] = [
  {
    id: 'ath-1',
    name: 'Adrian Fabian',
    listName: 'Fabian, Adrian',
    gradYear: '2027',
    city: 'Discovery Bay',
    state: 'California',
    country: 'United States',
    positions: 'RF',
    heightWeight: '6\' 1", 195',
    sport: 'Baseball',
    level: 'Amateur',
    avatar: '/images/athlete-1.jpg',
    hasVideo: true,
    hasVerifiedStats: true,
    gpa: '3.85',
    bio: 'Left-handed hitting corner outfielder with 91 mph arm strength from the outfield and strong gap-to-gap power.',
  },
  {
    id: 'ath-2',
    name: 'Curtis Cheung',
    listName: 'Cheung, Curtis',
    gradYear: '2027',
    city: 'Discovery Bay',
    state: 'California',
    country: 'United States',
    positions: '3B, LF, CF',
    heightWeight: '5\' 10", 160',
    sport: 'Baseball',
    level: 'Club',
    avatar: '/images/athlete-5.jpg',
    hasVideo: true,
    hasVerifiedStats: true,
    gpa: '3.92',
    bio: 'Versatile contact hitter and plus defender across third base and outfield with 6.72 sixty-yard dash.',
  },
  {
    id: 'ath-3',
    name: 'Jacob Flach',
    listName: 'Flach, Jacob',
    gradYear: '2027',
    city: 'Causeway Bay',
    state: 'Texas',
    country: 'United States',
    positions: 'RHP',
    heightWeight: '6\' 0", 180',
    sport: 'Baseball',
    level: 'Amateur',
    avatar: '/images/athlete-2.jpg',
    hasVideo: true,
    hasVerifiedStats: true,
    gpa: '3.74',
    bio: 'Right-handed starting pitcher sitting 85-88 mph with sharp slider spin rate and high strike percentage.',
  },
  {
    id: 'ath-4',
    name: 'Nick Deng',
    listName: 'Deng, Nick',
    gradYear: '2027',
    city: 'Austin',
    state: 'Texas',
    country: 'United States',
    positions: 'LHP, 1B, CF',
    heightWeight: '5\' 11", 160',
    sport: 'Baseball',
    level: 'Semi-Pro',
    avatar: '/images/athlete-8.jpg',
    hasVideo: true,
    hasVerifiedStats: false,
    gpa: '3.80',
    bio: 'Two-way lefty throwing mid-80s fastball with natural tailing action and disciplined plate approach.',
  },
  {
    id: 'ath-5',
    name: 'Alex Baker',
    listName: 'Baker, Alex',
    gradYear: '2027',
    city: 'San Diego',
    state: 'California',
    country: 'United States',
    positions: 'RHP, C, SS',
    heightWeight: '5\' 4", 120',
    sport: 'Baseball',
    level: 'Club',
    avatar: '/images/athlete-9.jpg',
    hasVideo: true,
    hasVerifiedStats: true,
    gpa: '3.90',
    bio: 'High-IQ middle infielder and catcher with quick transfer, 1.98 pop time, and high OBP.',
  },
  {
    id: 'ath-6',
    name: 'Siaochen Huang',
    listName: 'Huang, Siaochen',
    gradYear: '2027',
    city: 'Taoyuan',
    state: 'Washington',
    country: 'United States',
    positions: 'RHP, C, SS',
    heightWeight: '5\' 4", 120',
    sport: 'Baseball',
    level: 'International',
    avatar: '/images/athlete-10.jpg',
    hasVideo: true,
    hasVerifiedStats: true,
    gpa: '3.95',
    bio: 'Clean defensive actions at shortstop with consistent barrel contact to all fields.',
  },
  {
    id: 'ath-7',
    name: 'Laxmi Yadav',
    listName: 'Yadav, Laxmi',
    gradYear: '2025',
    city: 'Los Angeles',
    state: 'California',
    country: 'United States',
    positions: 'PG, SG',
    heightWeight: '5\' 3"',
    sport: 'Basketball (W)',
    level: 'Amateur',
    avatar: '/images/athlete-3.jpg',
    hasVideo: true,
    hasVerifiedStats: true,
    gpa: '3.88',
    bio: 'Floor-general point guard averaging 16.4 ppg and 6.2 apg with 41% three-point efficiency.',
  },
  {
    id: 'ath-8',
    name: 'Mahimnasinh Gohil',
    listName: 'Gohil, Mahimnasinh',
    gradYear: '2026',
    city: 'Miami',
    state: 'Florida',
    country: 'United States',
    positions: 'F, M',
    heightWeight: '5\' 5", 135 lbs',
    sport: 'Soccer (M)',
    level: 'Club',
    avatar: '/images/athlete-4.jpg',
    hasVideo: true,
    hasVerifiedStats: true,
    gpa: '3.78',
    bio: 'Dynamic attacking midfielder and wing forward with top sprint pace and creative 1v1 finishing.',
  },
  {
    id: 'ath-9',
    name: 'Sarath Maddirala',
    listName: 'Maddirala, Sarath',
    gradYear: '2029',
    city: 'Dallas',
    state: 'Texas',
    country: 'United States',
    positions: 'PG, SG',
    heightWeight: '5\' 8", 120 lbs',
    sport: 'Basketball (M)',
    level: 'Professional',
    avatar: '/images/athlete-6.jpg',
    hasVideo: true,
    hasVerifiedStats: false,
    gpa: '3.96',
    bio: 'Combo guard with deep shooting range, crisp ball-handling, and relentless on-ball defense.',
  },
  {
    id: 'ath-10',
    name: 'Claire Morales',
    listName: 'Morales, Claire',
    gradYear: '2027',
    city: 'Phoenix',
    state: 'Arizona',
    country: 'United States',
    positions: 'S, DS/L',
    heightWeight: '5\' 9"',
    sport: 'Volleyball (W)',
    level: 'Club',
    avatar: '/images/athlete-7.jpg',
    hasVideo: true,
    hasVerifiedStats: true,
    gpa: '4.00',
    bio: 'Varsity captain and 5-1 setter running a fast-tempo offense with 9.8 assists per set.',
  },
];

export const TEAMS_CAROUSEL: TeamProfile[] = [
  {
    id: 'team-1',
    name: 'Singapore American School',
    level: 'High School',
    city: 'Singapore',
    state: 'California',
    country: 'International',
    conference: 'IASAS',
    sport: 'Volleyball (W)',
    crest: { bg: '#FFFFFF', accent: '#B91C1C', text: '#1E3A8A', monogram: 'SAS', shape: 'rounded' },
    coachCount: 8,
    rosterSize: 22,
  },
  {
    id: 'team-2',
    name: 'Kubasaki High School',
    level: 'High School',
    city: 'Nakagami District',
    state: 'Hawaii',
    country: 'United States',
    conference: 'Far East',
    sport: 'Volleyball (W)',
    crest: { bg: '#15803D', accent: '#14532D', text: '#FFFFFF', monogram: 'KHS', shape: 'circle' },
    coachCount: 5,
    rosterSize: 18,
  },
  {
    id: 'team-3',
    name: 'SHAPE American High School',
    level: 'High School',
    city: 'Mons',
    state: 'Virginia',
    country: 'International',
    conference: 'DoDEA Europe',
    sport: 'Volleyball (W)',
    crest: { bg: '#F0FDF4', accent: '#166534', text: '#166534', monogram: 'SHP', shape: 'circle' },
    coachCount: 4,
    rosterSize: 16,
  },
  {
    id: 'team-4',
    name: 'Lakenheath High School',
    level: 'High School',
    city: 'Lakenheath',
    state: 'New York',
    country: 'International',
    conference: 'DoDEA Europe',
    sport: 'Volleyball (W)',
    crest: { bg: '#FFFFFF', accent: '#991B1B', text: '#1E293B', monogram: 'LHS', shape: 'shield' },
    coachCount: 6,
    rosterSize: 19,
  },
  {
    id: 'team-5',
    name: 'Kadena High School',
    level: 'High School',
    city: 'Kadena',
    state: 'California',
    country: 'International',
    conference: 'Far East',
    sport: 'Volleyball (W)',
    crest: { bg: '#FACC15', accent: '#111827', text: '#111827', monogram: 'KAD', shape: 'circle' },
    coachCount: 6,
    rosterSize: 20,
  },
  {
    id: 'team-6',
    name: 'Dordt University',
    level: 'NAIA',
    city: 'Sioux Center',
    state: 'Iowa',
    country: 'United States',
    conference: 'GPAC',
    sport: 'Baseball',
    crest: { bg: '#111827', accent: '#FACC15', text: '#FFFFFF', monogram: 'DU', shape: 'shield' },
    coachCount: 7,
    rosterSize: 42,
  },
  {
    id: 'team-7',
    name: 'Cruz Player Development',
    level: 'Club/Travel',
    city: 'Orlando',
    state: 'Florida',
    country: 'United States',
    conference: 'Independent',
    sport: 'Baseball',
    crest: { bg: '#0F172A', accent: '#38BDF8', text: '#FFFFFF', monogram: 'CPD', shape: 'rounded' },
    coachCount: 9,
    rosterSize: 34,
  },
  {
    id: 'team-8',
    name: 'Regis University',
    level: 'NCAA D2',
    city: 'Denver',
    state: 'Colorado',
    country: 'United States',
    conference: 'RMAC',
    sport: 'Soccer (W)',
    crest: { bg: '#1E3A8A', accent: '#FBBF24', text: '#FFFFFF', monogram: 'RU', shape: 'shield' },
    coachCount: 5,
    rosterSize: 29,
  },
];

export const COACHES_CAROUSEL: CoachProfile[] = [
  {
    id: 'coach-1',
    name: 'Ashraf Mugerwa',
    role: 'Head Coach',
    team: 'Community Bridge Academy',
    level: 'Grassroots',
    city: 'Austin',
    state: 'Texas',
    country: 'United States',
    sport: 'Softball',
    avatar: '/images/coach-1.jpg',
    yearsAtProgram: 6,
  },
  {
    id: 'coach-2',
    name: 'Rigo Vasquez',
    role: 'Volunteer Coach',
    team: 'Aviano High School',
    level: 'Club / School',
    city: 'San Antonio',
    state: 'Texas',
    country: 'United States',
    sport: 'Softball',
    avatar: '/images/coach-3.jpg',
    yearsAtProgram: 4,
  },
  {
    id: 'coach-3',
    name: 'Kelli Weinreich',
    role: 'Coach',
    team: 'Stuttgart High School',
    level: 'Club / School',
    city: 'Madison',
    state: 'Wisconsin',
    country: 'United States',
    sport: 'Softball',
    avatar: '/images/coach-2.jpg',
    yearsAtProgram: 8,
  },
  {
    id: 'coach-4',
    name: 'Debra Sandidge',
    role: 'Assistant Coach',
    team: 'SHAPE American High School',
    level: 'International',
    city: 'Virginia Beach',
    state: 'Virginia',
    country: 'United States',
    sport: 'Softball',
    avatar: '/images/coach-4.jpg',
    yearsAtProgram: 5,
  },
  {
    id: 'coach-5',
    name: 'Alexander Kazmier',
    role: 'Recruitment Coordinator',
    team: 'Diamond Elite Fastpitch',
    level: 'Regional / State',
    city: 'Columbus',
    state: 'Ohio',
    country: 'United States',
    sport: 'Softball',
    avatar: '/images/coach-5.jpg',
    yearsAtProgram: 7,
  },
  {
    id: 'coach-6',
    name: 'Mitchell Garcia',
    role: 'Head Coach',
    team: 'Mission Angels BSB',
    level: 'High Performance',
    city: 'San Jose',
    state: 'California',
    country: 'United States',
    sport: 'Baseball',
    avatar: '/images/coach-6.jpg',
    yearsAtProgram: 11,
  },
  {
    id: 'coach-7',
    name: 'Steven Wingler',
    role: 'Program Director',
    team: 'Southern Indiana Shock MBB',
    level: 'High Performance',
    city: 'Bloomington',
    state: 'Indiana',
    country: 'United States',
    sport: 'Basketball (M)',
    avatar: '/images/coach-7.jpg',
    yearsAtProgram: 9,
  },
  {
    id: 'coach-8',
    name: 'Jerry Perry',
    role: 'Head Football Coach',
    team: 'Garrard County High School',
    level: 'Club / School',
    city: 'Lancaster',
    state: 'Kentucky',
    country: 'United States',
    sport: 'Football',
    avatar: '/images/coach-8.jpg',
    yearsAtProgram: 14,
  },
];

export const RECRUITING_NEEDS_DATA: RecruitingNeedItem[] = [
  {
    id: 'need-1',
    title: 'P needed for 2027',
    schoolSport: 'Dordt University Baseball',
    level: 'NAIA',
    location: 'Sioux Center, IA',
    state: 'Iowa',
    sport: 'Baseball',
    gradClass: '2027',
    position: 'P',
    quote: '"Looking for pitchers in the 2027 class who sit at least 80+ mph. Need..."',
    postedAgo: '4 hours ago',
    crest: { bg: '#111827', accent: '#FACC15', text: '#FFFFFF', monogram: 'DU', shape: 'shield' },
    coachAvatar: '/images/coach-1.jpg',
    coachName: 'Coach Nathan P.',
  },
  {
    id: 'need-2',
    title: 'C needed for 2027',
    schoolSport: 'Oakwood University Baseball',
    level: 'NAIA',
    location: 'Huntsville, AL',
    state: 'Alabama',
    sport: 'Baseball',
    gradClass: '2027',
    position: 'C',
    quote: '"Oakwood Baseball is looking for transfer student athletes and 2027..."',
    postedAgo: '7 hours ago',
    crest: { bg: '#1E3A8A', accent: '#FACC15', text: '#FACC15', monogram: 'OU', shape: 'circle' },
    coachAvatar: '/images/coach-3.jpg',
    coachName: 'Coach Marcus W.',
  },
  {
    id: 'need-3',
    title: 'Recruiting 2028s',
    schoolSport: "Wartburg College Women's Soccer",
    level: 'NCAA D3',
    location: 'Waverly, IA',
    state: 'Iowa',
    sport: 'Soccer (W)',
    gradClass: '2028',
    position: 'M',
    quote: '"Actively evaluating central midfielders and outside backs with club ECNL/GA experience."',
    postedAgo: '1 day ago',
    crest: { bg: '#EA580C', accent: '#111827', text: '#FFFFFF', monogram: 'WC', shape: 'circle' },
    coachAvatar: '/images/coach-2.jpg',
    coachName: 'Coach Lauren T.',
  },
  {
    id: 'need-4',
    title: 'PG & Wing needed for 2027',
    schoolSport: "Regis University Women's Basketball",
    level: 'NCAA D2',
    location: 'Denver, CO',
    state: 'Colorado',
    sport: 'Basketball (W)',
    gradClass: '2027',
    position: 'PG',
    quote: '"Seeking perimeter shooters and high-motor point guards for our 2027 recruiting class."',
    postedAgo: '1 day ago',
    crest: { bg: '#1E3A8A', accent: '#FBBF24', text: '#FFFFFF', monogram: 'RU', shape: 'shield' },
    coachAvatar: '/images/coach-2.jpg',
    coachName: 'Coach Sarah K.',
  },
  {
    id: 'need-5',
    title: 'OH & MB needed for 2027',
    schoolSport: "Campbellsville University Volleyball",
    level: 'NAIA',
    location: 'Campbellsville, KY',
    state: 'Kentucky',
    sport: 'Volleyball (W)',
    gradClass: '2027',
    position: 'OH',
    quote: '"Evaluating physical six-rotation pin hitters and high-reach middles for fall visits."',
    postedAgo: '2 days ago',
    crest: { bg: '#7F1D1D', accent: '#111827', text: '#FFFFFF', monogram: 'CU', shape: 'rounded' },
    coachAvatar: '/images/coach-1.jpg',
    coachName: 'Coach Derek H.',
  },
];

export const COMMITMENTS_DATA: CommitmentItem[] = [
  {
    id: 'com-1',
    athleteName: 'Landen Christensen',
    postedAgo: '33 minutes ago',
    gradYear: '2027',
    athleteLocation: 'Shiner, TX',
    athleteState: 'Texas',
    sport: 'Baseball',
    athleteAvatar: '/images/athlete-1.jpg',
    schoolName: 'University of Arkansas - Rich Mountain',
    level: 'Junior College',
    schoolLocation: 'Mena, AR',
    schoolState: 'Arkansas',
    conference: 'NJCAA Region 2',
    crest: { bg: '#7F1D1D', accent: '#111827', text: '#FFFFFF', monogram: 'UARM', shape: 'shield' },
  },
  {
    id: 'com-2',
    athleteName: 'Alyssa Benito',
    postedAgo: 'an hour ago',
    gradYear: '2027',
    athleteLocation: 'Waipahu, HI',
    athleteState: 'Hawaii',
    sport: 'Soccer (W)',
    athleteAvatar: null,
    schoolName: 'Regis University',
    level: 'NCAA D2',
    schoolLocation: 'Denver, CO',
    schoolState: 'Colorado',
    conference: 'RMAC',
    crest: { bg: '#1E3A8A', accent: '#FBBF24', text: '#FFFFFF', monogram: 'RU', shape: 'shield' },
  },
  {
    id: 'com-3',
    athleteName: 'Dalton Head',
    postedAgo: 'an hour ago',
    gradYear: '2027',
    athleteLocation: 'Goodlettsville, TN',
    athleteState: 'Tennessee',
    sport: 'Baseball',
    athleteAvatar: '/images/athlete-2.jpg',
    schoolName: 'Campbellsville University',
    level: 'NAIA',
    schoolLocation: 'Campbellsville, KY',
    schoolState: 'Kentucky',
    conference: 'Mid-South Conference',
    crest: { bg: '#111827', accent: '#DC2626', text: '#FFFFFF', monogram: 'CU', shape: 'rounded' },
  },
  {
    id: 'com-4',
    athleteName: 'Jackson Onell',
    postedAgo: '2 hours ago',
    gradYear: '2027',
    athleteLocation: 'Mayer, MN',
    athleteState: 'Minnesota',
    sport: 'Baseball',
    athleteAvatar: '/images/athlete-5.jpg',
    schoolName: 'Wabash Valley College',
    level: 'Junior College',
    schoolLocation: 'Mount Carmel, IL',
    schoolState: 'Illinois',
    conference: 'NJCAA Region 24',
    crest: { bg: '#991B1B', accent: '#FFFFFF', text: '#FFFFFF', monogram: 'WVC', shape: 'rounded' },
  },
  {
    id: 'com-5',
    athleteName: 'Maya Lin',
    postedAgo: '4 hours ago',
    gradYear: '2026',
    athleteLocation: 'Irvine, CA',
    athleteState: 'California',
    sport: 'Volleyball (W)',
    athleteAvatar: '/images/athlete-7.jpg',
    schoolName: 'Dordt University',
    level: 'NAIA',
    schoolLocation: 'Sioux Center, IA',
    schoolState: 'Iowa',
    conference: 'GPAC',
    crest: { bg: '#111827', accent: '#FACC15', text: '#FFFFFF', monogram: 'DU', shape: 'shield' },
  },
];

export const COACHING_JOBS_DATA: JobOpeningItem[] = [
  {
    id: 'job-1',
    title: 'Assistant Baseball Coach / Recruiting Coordinator',
    organization: 'Southeast Athletic University',
    level: 'NCAA D1',
    location: 'Charlotte, NC',
    state: 'North Carolina',
    sport: 'Baseball',
    postedAgo: 'Today',
    employmentType: 'Full-Time',
    crest: { bg: '#4C1D95', accent: '#C4B5FD', text: '#FFFFFF', monogram: 'SE', shape: 'shield' },
  },
  {
    id: 'job-2',
    title: 'Varsity Softball Pitching Coach',
    organization: 'Bay Area Premier Club',
    level: 'Club/Travel',
    location: 'San Jose, CA',
    state: 'California',
    sport: 'Softball',
    postedAgo: 'Yesterday',
    employmentType: 'Part-Time',
    crest: { bg: '#1E293B', accent: '#94A3B8', text: '#FFFFFF', monogram: 'BAP', shape: 'rounded' },
  },
  {
    id: 'job-3',
    title: 'Graduate Assistant — Women’s Basketball',
    organization: 'Regis University',
    level: 'NCAA D2',
    location: 'Denver, CO',
    state: 'Colorado',
    sport: 'Basketball (W)',
    postedAgo: '2 days ago',
    employmentType: 'Graduate Assistant',
    crest: { bg: '#1E3A8A', accent: '#FBBF24', text: '#FFFFFF', monogram: 'RU', shape: 'shield' },
  },
  {
    id: 'job-4',
    title: 'Head Men’s Soccer Coach',
    organization: 'Oakwood University',
    level: 'NAIA',
    location: 'Huntsville, AL',
    state: 'Alabama',
    sport: 'Soccer (M)',
    postedAgo: '3 days ago',
    employmentType: 'Full-Time',
    crest: { bg: '#1E3A8A', accent: '#FACC15', text: '#FACC15', monogram: 'OU', shape: 'circle' },
  },
];

export const TRANSFER_PORTAL_DATA: TransferPortalItem[] = [
  {
    id: 'tp-1',
    athleteName: 'Chloe D.',
    postedAgo: 'Today',
    eligibility: '2 Years Remaining',
    previousSchool: 'Midwest State College',
    previousLevel: 'NCAA D2',
    sport: 'Softball',
    positions: 'SS, 2B',
    heightWeight: '5\' 6"',
    state: 'Ohio',
    avatar: '/images/athlete-3.jpg',
  },
  {
    id: 'tp-2',
    athleteName: 'Aryanna P.',
    postedAgo: 'Yesterday',
    eligibility: '3 Years Remaining',
    previousSchool: 'Pacific Coast CC',
    previousLevel: 'Junior College',
    sport: 'Volleyball (W)',
    positions: 'OH, DS',
    heightWeight: '5\' 10"',
    state: 'California',
    avatar: '/images/athlete-7.jpg',
  },
  {
    id: 'tp-3',
    athleteName: 'Marcus Vance',
    postedAgo: '2 days ago',
    eligibility: '2 Years Remaining',
    previousSchool: 'Wabash Valley College',
    previousLevel: 'Junior College',
    sport: 'Baseball',
    positions: 'RHP',
    heightWeight: '6\' 2", 205',
    state: 'Illinois',
    avatar: '/images/athlete-2.jpg',
  },
  {
    id: 'tp-4',
    athleteName: 'Devon Brooks',
    postedAgo: '3 days ago',
    eligibility: '1 Year Remaining',
    previousSchool: 'Great Lakes Tech',
    previousLevel: 'NAIA',
    sport: 'Basketball (M)',
    positions: 'SG, SF',
    heightWeight: '6\' 4", 195',
    state: 'Michigan',
    avatar: '/images/athlete-6.jpg',
  },
];

export const CAMPS_EVENTS_DATA: CampEventItem[] = [
  {
    id: 'evt-1',
    title: 'Winter Prospect ID Camp',
    host: 'Wartburg College',
    level: 'NCAA D3',
    dateRange: 'Nov 1 - Dec 6',
    location: 'Waverly, IA',
    state: 'Iowa',
    sport: 'Baseball',
    price: '$145',
    crest: { bg: '#EA580C', accent: '#111827', text: '#FFFFFF', monogram: 'W', shape: 'circle' },
  },
  {
    id: 'evt-2',
    title: 'NAIA Champions Showcase Clinic',
    host: 'Dordt University',
    level: 'NAIA',
    dateRange: 'Nov 3 - Dec 1',
    location: 'Sioux Center, IA',
    state: 'Iowa',
    sport: 'Volleyball (W)',
    price: '$95',
    crest: { bg: '#111827', accent: '#FACC15', text: '#FFFFFF', monogram: 'DU', shape: 'shield' },
  },
  {
    id: 'evt-3',
    title: 'Mile High Elite Soccer ID Day',
    host: 'Regis University',
    level: 'NCAA D2',
    dateRange: 'Dec 12 - Dec 14',
    location: 'Denver, CO',
    state: 'Colorado',
    sport: 'Soccer (W)',
    price: '$125',
    crest: { bg: '#1E3A8A', accent: '#FBBF24', text: '#FFFFFF', monogram: 'RU', shape: 'shield' },
  },
  {
    id: 'evt-4',
    title: 'SoCal High-Academic Baseball Combine',
    host: 'Mission Angels BSB',
    level: 'Club/Travel',
    dateRange: 'Jan 10 - Jan 11',
    location: 'Irvine, CA',
    state: 'California',
    sport: 'Baseball',
    price: '$175',
    crest: { bg: '#0F172A', accent: '#38BDF8', text: '#FFFFFF', monogram: 'MA', shape: 'rounded' },
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'test-1',
    quote:
      'After signing up with Busy Players and letting players upload all their videos and stats the results were incredible. We began receiving emails and info request from coaches all over the country.',
    author: 'Coach Mitchell Garcia',
    organization: 'Mission Angels BSB',
    avatar: '/images/coach-3.jpg',
  },
  {
    id: 'test-2',
    quote:
      'Through our partnership with Busy Players we have had the opportunity in the past 3 years to place 90% of our players at the college level. With our 2017 class, we helped 7 of 11 players go on to play in college and beyond.',
    author: 'Coach Steven Wingler',
    organization: 'Southern Indiana Shock MBB',
    avatar: '/images/coach-1.jpg',
  },
  {
    id: 'test-3',
    quote:
      "We didn't know there were so many junior colleges out there until we started using Busy Players. Now a lot of the kids we have that didn't have the grades for university have a chance to play at the next level.",
    author: 'Coach Jerry Perry',
    organization: 'Garrard County High School FB',
    avatar: '/images/coach-3.jpg',
  },
  {
    id: 'test-4',
    quote:
      "Busy Players has paved new avenues for me to connect with high school and college coaches I never would've been able to reach.",
    author: 'College Baseball Coach',
    organization: '',
    avatar: null,
  },
];
