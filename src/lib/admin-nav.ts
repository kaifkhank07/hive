export interface AdminNavItem {
  href: string;
  label: string;
  icon: string;
  section?: string;
  badge?: string;
  mobile?: boolean;
}

export const adminNav: AdminNavItem[] = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "grid", section: "Home", mobile: true },
  { href: "/admin/cities", label: "Cities", icon: "building", section: "Master Management", mobile: true },
  { href: "/admin/localities", label: "Localities", icon: "pin", mobile: true },
  { href: "/admin/institutes", label: "Institutes", icon: "school", mobile: true },
  { href: "/admin/occupancies", label: "Occupancies", icon: "bed", mobile: true },
  { href: "/admin/amenities", label: "Amenities", icon: "flow", mobile: true },
  { href: "/admin/services", label: "Services", icon: "cog", mobile: true },
  // { href: "/admin/rooms", label: "Rooms", icon: "door", mobile: true },
  { href: "/admin/rent-frequencies", label: "Rent Frequencies", icon: "clock", mobile: true },
  { href: "/admin/hostels", label: "Hostels", icon: "home", section: "Residence Management", mobile: true },
  { href: "/admin/booked-visits", label: "Booked Visits", icon: "calendar", section: "Leads & Visits", mobile: true },
  { href: "/admin/enquiries", label: "Enquiries", icon: "mail", mobile: true },
  { href: "/admin/career-vacancies", label: "Career Vacancies", icon: "star", section: "Careers", mobile: true },
  { href: "/admin/career-leads", label: "Career Leads", icon: "users", mobile: true },
  { href: "/admin/blogs", label: "Blogs", icon: "fileText", section: "Content", mobile: true },
];
