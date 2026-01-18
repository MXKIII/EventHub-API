import "dotenv/config";
import { prisma } from "./client.js";


const daysFromNow = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d;
};

const events = [
  {
    id: "evt-001",
    title: "Festival d'Hiver",
    description: "Animations, stands et concerts pour lancer la saison.",
    postalcode: "75001",
    address: "10 Rue de Rivoli, Paris",
    capacity: 600,
    ticket: 450,
    price: 15,
    category: ["festival", "musique", "food"],
    createdBy: "cityHall",
    startDate: daysFromNow(14),
  },
  {
    id: "evt-002",
    title: "Conférence Tech & IA",
    description: "Talks, démos et networking autour de l'IA et du cloud.",
    postalcode: "75002",
    address: "30 Rue Montorgueil, Paris",
    capacity: 300,
    ticket: 220,
    price: 0,
    category: ["conference", "startup", "networking"],
    createdBy: "eventhub",
    startDate: daysFromNow(21),
  },
  {
    id: "evt-003",
    title: "Atelier Cuisine Locale",
    description: "Atelier pratique, dégustation et recettes faciles à refaire.",
    postalcode: "75005",
    address: "15 Rue Mouffetard, Paris",
    capacity: 30,
    ticket: 28,
    price: 35,
    category: ["workshop", "food"],
    createdBy: "asso_food",
    startDate: daysFromNow(10),
  },
  {
    id: "evt-004",
    title: "Soirée Jazz Live",
    description: "Concert live, ambiance lounge, restauration sur place.",
    postalcode: "75010",
    address: "5 Rue du Faubourg Saint-Denis, Paris",
    capacity: 120,
    ticket: 110,
    price: 22,
    category: ["musique", "festival"],
    createdBy: "asso_music",
    startDate: daysFromNow(7),
  },
  {
    id: "evt-005",
    title: "Projection Cinéma Plein Air",
    description: "Projection en extérieur, plaid conseillé. Popcorn disponible.",
    postalcode: "75016",
    address: "50 Avenue Victor Hugo, Paris",
    capacity: 500,
    ticket: 500,
    price: 0,
    category: ["cinema", "art"],
    createdBy: "cityHall",
    startDate: daysFromNow(30),
  },
  {
    id: "evt-006",
    title: "Tournoi eSport",
    description: "Compétition en équipes, lots et retransmission sur écran géant.",
    postalcode: "75011",
    address: "20 Rue de la République, Paris",
    capacity: 200,
    ticket: 160,
    price: 10,
    category: ["gaming", "networking"],
    createdBy: "campusBDE",
    startDate: daysFromNow(18),
  },
  {
    id: "evt-007",
    title: "Exposition Art Moderne",
    description: "Vernissage, visites guidées et rencontres d'artistes.",
    postalcode: "75003",
    address: "12 Rue des Archives, Paris",
    capacity: 250,
    ticket: 200,
    price: 12.5,
    category: ["art", "theatre"],
    createdBy: "gallery_paris",
    startDate: daysFromNow(25),
  },
  {
    id: "evt-008",
    title: "Workshop TypeScript",
    description: "Bases, types avancés et bonnes pratiques avec exercices.",
    postalcode: "75009",
    address: "8 Boulevard Haussmann, Paris",
    capacity: 60,
    ticket: 55,
    price: 49.9,
    category: ["workshop", "conference"],
    createdBy: "eventhub",
    startDate: daysFromNow(12),
  },
];

async function main() {
  for (const e of events) {
    await prisma.event.upsert({
      where: { id: e.id },
      update: {
        title: e.title,
        description: e.description,
        postalcode: e.postalcode,
        address: e.address,
        capacity: e.capacity,
        ticket: e.ticket,
        price: e.price,
        category: e.category,
        createdBy: e.createdBy,
        startDate: e.startDate,
      },
      create: { ...e },
    });
    console.log(`Event "${e.title}" ajouté`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

