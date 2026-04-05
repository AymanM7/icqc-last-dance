export interface PrayerTime {
  name: string;
  adhan: string;
  iqamah?: string;
}

export interface EventItem {
  title: string;
  description?: string;
  date: string;
  time: string;
  day?: string;
  registerUrl?: string;
}

export interface Announcement {
  title: string;
  date?: string;
  body: string;
}

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
  active?: boolean;
  children?: NavItem[];
}

export interface IqamahEntry {
  name: string;
  time: string;
  target: Date;
}
