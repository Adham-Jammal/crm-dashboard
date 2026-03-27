export interface NavItem {
  label: string;
  href?: string;
  iconPath: string;
  isExpandable?: boolean;
}

export interface NavSection {
  title?: string;
  items: NavItem[];
}

export const navSections: NavSection[] = [
  {
    items: [{ label: 'Dashboard', href: '/dashboard', iconPath: '/icons/dashboard.svg' }],
  },
  {
    title: 'CRM',
    items: [
      { label: 'Inbox', href: '/inbox', iconPath: '/icons/inbox.svg' },
      { label: 'Leads', href: '/leads', iconPath: '/icons/leads.svg' },
      { label: 'Deals', href: '/deals', iconPath: '/icons/deals.svg' },
      { label: 'Contacts', href: '/contacts', iconPath: '/icons/contacts.svg' },
      { label: 'Tasks', href: '/tasks', iconPath: '/icons/tasks.svg' },
      { label: 'Calendar', href: '/calendar', iconPath: '/icons/calendar.svg' },
    ],
  },
  {
    title: 'Workspace',
    items: [
      { label: 'Properties', iconPath: '/icons/properties.svg', isExpandable: true },
      { label: 'Marketing', iconPath: '/icons/marketing.svg', isExpandable: true },
      { label: 'Reports', iconPath: '/icons/reports.svg', isExpandable: true },
    ],
  },
];

export const bottomItems: NavItem[] = [
  { label: 'Team', href: '/team', iconPath: '/icons/team.svg' },
  { label: 'Settings', href: '/settings', iconPath: '/icons/settings.svg' },
];

