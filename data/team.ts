export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  alt: string;
}

export const team: TeamMember[] = [
  {
    id: "michael-richardson",
    name: "Michael Richardson",
    role: "Head of Acquisitions",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=900&q=80",
    alt: "Portrait of Michael Richardson",
  },
  {
    id: "sarah-thompson",
    name: "Sarah Thompson",
    role: "Founder & CEO",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=900&q=80",
    alt: "Portrait of Sarah Thompson",
  },
];
