export type BugStatus = 'Open' | 'In Progress' | 'Resolved';

export type BugPriority = 'Critical' | 'High' | 'Medium';

export type StatusFilter = 'All' | BugStatus;

export interface BugTicket {
  id: string;
  title: string;
  priority: BugPriority;
  status: BugStatus;
  component: string;
  reportedDate: string;
  summary: string;
}

export const SAMPLE_BUGS: BugTicket[] = [
  {
    id: 'BUG-101',
    title: 'Login fails with valid credentials',
    priority: 'High',
    status: 'Open',
    component: 'Authentication',
    reportedDate: 'Nov 25',
    summary: 'Users with verified email addresses receive an invalid session error after submitting the sign-in form.',
  },
  {
    id: 'BUG-102',
    title: 'Payment page freezes',
    priority: 'Critical',
    status: 'In Progress',
    component: 'Checkout & Billing',
    reportedDate: 'Nov 26',
    summary: 'Submitting card details on mobile Safari causes the checkout button to stay disabled indefinitely.',
  },
  {
    id: 'BUG-103',
    title: 'Profile image does not load',
    priority: 'Medium',
    status: 'Resolved',
    component: 'User Settings',
    reportedDate: 'Nov 24',
    summary: 'Newly uploaded team avatars returned a 404 path until the account page was manually refreshed.',
  },
];

export const STATUS_FILTERS: StatusFilter[] = ['All', 'Open', 'In Progress', 'Resolved'];


export const DATA_SOURCE = 'Demo';