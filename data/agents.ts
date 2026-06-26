import { Agent } from "@/types";

// Mock agent roster. Swap for a CMS (e.g. Sanity/Contentful) or staff directory
// API once one exists — shape is intentionally flat so the swap is a drop-in.
export const agents: Agent[] = [
  {
    id: "mara-lindqvist",
    name: "Mara Lindqvist",
    title: "Founder & Principal Broker",
    specialty: "Waterfront & legacy homes",
    phone: "(206) 555-0142",
    email: "mara@birchwoodandbay.com",
    photo: "https://i.pravatar.cc/400?img=47",
    bio: "Mara started Birchwood & Bay after a decade brokering waterfront estates across the Sound. She still takes the calls personally.",
  },
  {
    id: "devon-okafor",
    name: "Devon Okafor",
    title: "Senior Agent",
    specialty: "Waterfront specialist",
    phone: "(206) 555-0187",
    email: "devon@birchwoodandbay.com",
    photo: "https://i.pravatar.cc/400?img=12",
    bio: "Devon grew up sailing the Sound and knows which lots flood, which decks catch the sunset, and which docks hold a real boat.",
  },
  {
    id: "priya-castellano",
    name: "Priya Castellano",
    title: "Agent",
    specialty: "First-time buyers",
    phone: "(206) 555-0119",
    email: "priya@birchwoodandbay.com",
    photo: "https://i.pravatar.cc/400?img=32",
    bio: "Priya spends as much time explaining inspection reports as she does showing houses — first offers go in with confidence, not guesswork.",
  },
  {
    id: "theo-marsh",
    name: "Theo Marsh",
    title: "Agent",
    specialty: "New construction",
    phone: "(206) 555-0163",
    email: "theo@birchwoodandbay.com",
    photo: "https://i.pravatar.cc/400?img=51",
    bio: "Theo tracks every permit filed north of the cut, often before the sign goes up — ask him what's breaking ground this quarter.",
  },
];

export function getAgentById(id: string): Agent | undefined {
  return agents.find((agent) => agent.id === id);
}
