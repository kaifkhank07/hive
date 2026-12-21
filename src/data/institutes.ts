export type InstituteCity = "Mumbai" | "Ahmedabad" | "Noida";

export interface InstituteItem {
  name: string;
  city: InstituteCity;
  nearbyText: string;
  image: string;
  href: string;
}

export interface CityGroup {
  city: InstituteCity;
  eyebrow: string;
  ctaLabel: string;
  href: string;
  institutes: InstituteItem[];
}

export const instituteCityGroups: CityGroup[] = [
  {
    city: "Mumbai",
    eyebrow: "15 Institutes",
    ctaLabel: "14 hostels in Mumbai",
    href: "/hostels",
    institutes: [
      {
        name: "St. Xavier's College",
        city: "Mumbai",
        nearbyText: "Mumbai · 14+ hostels nearby",
        image: "/Images/hostel-01.jpg",
        href: "/hostels",
      },
      {
        name: "HR College of Commerce",
        city: "Mumbai",
        nearbyText: "Mumbai · 14+ hostels nearby",
        image: "/Images/hostel-02.jpg",
        href: "/hostels",
      },
      {
        name: "Raheja School of Architecture",
        city: "Mumbai",
        nearbyText: "Mumbai · 14+ hostels nearby",
        image: "/Images/hostel-03.jpg",
        href: "/hostels",
      },
      {
        name: "Jai Hind College",
        city: "Mumbai",
        nearbyText: "Mumbai · 14+ hostels nearby",
        image: "/Images/hostel-04.jpg",
        href: "/hostels",
      },
      {
        name: "Government Law College",
        city: "Mumbai",
        nearbyText: "Mumbai · 14+ hostels nearby",
        image: "/Images/hostel-05.jpg",
        href: "/hostels",
      },
      {
        name: "Sydenham College",
        city: "Mumbai",
        nearbyText: "Mumbai · 14+ hostels nearby",
        image: "/Images/hostel-06.jpg",
        href: "/hostels",
      },
      {
        name: "Wilson College",
        city: "Mumbai",
        nearbyText: "Mumbai · 14+ hostels nearby",
        image: "/Images/hostel-07.jpg",
        href: "/hostels",
      },
      {
        name: "Sophia College",
        city: "Mumbai",
        nearbyText: "Mumbai · 14+ hostels nearby",
        image: "/Images/hostel-08.jpg",
        href: "/hostels",
      },
      {
        name: "Mukesh Patel College of Engineering",
        city: "Mumbai",
        nearbyText: "Mumbai · 14+ hostels nearby",
        image: "/Images/image-01.jpg",
        href: "/hostels",
      },
      {
        name: "NM College",
        city: "Mumbai",
        nearbyText: "Mumbai · 14+ hostels nearby",
        image: "/Images/image-02.jpg",
        href: "/hostels",
      },
      {
        name: "UPG College",
        city: "Mumbai",
        nearbyText: "Mumbai · 14+ hostels nearby",
        image: "/Images/image-08.png",
        href: "/hostels",
      },
      {
        name: "Mithibai College",
        city: "Mumbai",
        nearbyText: "Mumbai · 14+ hostels nearby",
        image: "/Images/image-09.png",
        href: "/hostels",
      },
      {
        name: "KC College",
        city: "Mumbai",
        nearbyText: "Mumbai · 14+ hostels nearby",
        image: "/Images/image-10.jpg",
        href: "/hostels",
      },
      {
        name: "ISME",
        city: "Mumbai",
        nearbyText: "Mumbai · 14+ hostels nearby",
        image: "/Images/image-11.jpg",
        href: "/hostels",
      },
      {
        name: "IED",
        city: "Mumbai",
        nearbyText: "Mumbai · 14+ hostels nearby",
        image: "/Images/image-13.jpg",
        href: "/hostels",
      },
    ],
  },
  {
    city: "Ahmedabad",
    eyebrow: "8 Institutes",
    ctaLabel: "3 hostels in Ahmedabad",
    href: "/hostels",
    institutes: [
      {
        name: "GLS College",
        city: "Ahmedabad",
        nearbyText: "Ahmedabad · 3 hostels nearby",
        image: "/Images/hostel-06.jpg",
        href: "/hostels",
      },
      {
        name: "Silver Oak College of Engineering and Technology",
        city: "Ahmedabad",
        nearbyText: "Ahmedabad · 3 hostels nearby",
        image: "/Images/image-03.png",
        href: "/hostels",
      },
      {
        name: "St. Xavier's College, Ahmedabad",
        city: "Ahmedabad",
        nearbyText: "Ahmedabad · 3 hostels nearby",
        image: "/Images/image-05.png",
        href: "/hostels",
      },
      {
        name: "CEPT University",
        city: "Ahmedabad",
        nearbyText: "Ahmedabad · 3 hostels nearby",
        image: "/Images/image-06.png",
        href: "/hostels",
      },
      {
        name: "Ahmedabad University",
        city: "Ahmedabad",
        nearbyText: "Ahmedabad · 3 hostels nearby",
        image: "/Images/image-07.png",
        href: "/hostels",
      },
      {
        name: "Gujarat University",
        city: "Ahmedabad",
        nearbyText: "Ahmedabad · 3 hostels nearby",
        image: "/Images/hostel-07.jpg",
        href: "/hostels",
      },
      {
        name: "HL College of Commerce",
        city: "Ahmedabad",
        nearbyText: "Ahmedabad · 3 hostels nearby",
        image: "/Images/image-14.jpg",
        href: "/hostels",
      },
      {
        name: "SMPIC",
        city: "Ahmedabad",
        nearbyText: "Ahmedabad · 3 hostels nearby",
        image: "/Images/hostel-03.jpg",
        href: "/hostels",
      },
    ],
  },
  {
    city: "Noida",
    eyebrow: "1 Institute",
    ctaLabel: "1 hostel in Noida",
    href: "/hostels",
    institutes: [
      {
        name: "Amity University",
        city: "Noida",
        nearbyText: "Noida · 2 hostels nearby",
        image: "/Images/image-12.jpg",
        href: "/hostels",
      },
    ],
  },
];
