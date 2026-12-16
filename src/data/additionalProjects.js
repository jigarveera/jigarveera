import logo5 from '../assets/projects/proj5/logo.png'
import screen5 from '../assets/projects/proj5/screen.png'
import logo6 from '../assets/projects/proj6/logo.webp'
import screen6 from '../assets/projects/proj6/screen.png'
import logo7 from '../assets/projects/proj7/logo.png'
import screen7 from '../assets/projects/proj7/screen.png'
import logo8 from '../assets/projects/proj8/logo.jpg'
import screen8 from '../assets/projects/proj8/screen.png'
import logo9 from '../assets/projects/proj9/logo.jpg'
import screen9 from '../assets/projects/proj9/screen.png'

function webProject({ title, slug, category, sector, liveUrl, excerpt, challenge, approach, features, outcome, caption, logo, screen }) {
  return {
    title, slug, sector, liveUrl, excerpt, challenge, approach,
    clientLabel: title, type: 'web', typeLabel: category, year: 2026,
    status: 'live', published: true, featured: false, indexable: true,
    seoTitle: `${title} | ${category} case study`, keywords: [title, category, sector],
    role: ['Frontend development'], services: [category, 'Responsive design'],
    technologies: ['React'], duration: category,
    constraints: [], decisions: [], deliverables: features,
    outcomes: [{ label: 'Experience', kind: 'deliverable', value: outcome }],
    media: [
      { type: 'image', src: logo, className: 'portfolio-logo', alt: `${title} logo`, caption: title },
      { type: 'image', src: screen, className: 'portfolio-screen', alt: caption, caption },
    ],
  }
}

export const additionalProjects = [
  webProject({
    title: 'Blabber All Day', slug: 'blabber-all-day', category: 'Digital menu', sector: 'Restaurants',
    liveUrl: 'https://blabber-all-day.vercel.app/menu', logo: logo5, screen: screen5,
    excerpt: 'Diners choose Juhu, Borivali or Thane, then search the menu or browse dishes by category.',
    challenge: 'How do you make a menu of over 470 dishes easy to browse on a phone?',
    approach: 'Start with three illustrated outlet choices. Keep search and filters together above the dish cards so diners can jump straight to a favourite.',
    features: ['Outlet selection', 'Menu search and filters', 'Dish photography'],
    outcome: 'Diners can narrow the menu to one outlet and category before comparing dishes.',
    caption: 'The mobile menu with outlet cards, featured dishes and category filters.',
  }),
  webProject({
    title: 'Tabby Tiger', slug: 'tabby-tiger', category: 'Catering website', sector: 'Events',
    liveUrl: 'https://tabby-tiger.vercel.app/', logo: logo6, screen: screen6,
    excerpt: 'A catering portfolio that pairs close-up food photography with a direct invitation to plan an event.',
    challenge: 'Hosts need a feel for the food before they start an enquiry.',
    approach: 'Pair the rotating food showcase with a prominent event enquiry button. Give visitors separate routes to explore services and past work.',
    features: ['Food showcase', 'Event gallery', 'Planning enquiries'],
    outcome: 'Hosts can start an enquiry directly from the food showcase.',
    caption: 'The catering homepage pairs a sushi photograph with the event planning button.',
  }),
  webProject({
    title: 'Nasi Fashion House', slug: 'nasi-fashion-house', category: 'E-commerce', sector: 'Fashion',
    liveUrl: 'https://nasifashionhouse-client.vercel.app/', logo: logo7, screen: screen7,
    excerpt: 'A fashion storefront where shoppers can explore collections, save looks and add favourites to their cart.',
    challenge: 'Shoppers may arrive with a specific outfit in mind or simply want inspiration.',
    approach: 'Place search beside the wishlist and cart. Follow the seasonal feature with category shortcuts and product cards that show prices and colour options.',
    features: ['Category browsing', 'Wishlist and cart', 'Product cards'],
    outcome: 'Shoppers can save an item for later or add it to the cart from the collection grid.',
    caption: 'The dress collection, category shortcuts and trending styles.',
  }),
  webProject({
    title: 'Lazy Suzy Bengaluru', slug: 'lazy-suzy-bengaluru', category: 'Café website', sector: 'Hospitality',
    liveUrl: 'https://lazy-suzy-bengaluru.vercel.app/', logo: logo8, screen: screen8,
    excerpt: 'A Bengaluru deli, café and pâtisserie introduces its signature dishes and gives visitors a choice between browsing the menu and finding the café.',
    challenge: 'The first screen needs to answer both what to order and where to go.',
    approach: 'Lead with the Salisbury lamb burger against a bright yellow circle. Put menu and location links together next to the welcome message.',
    features: ['Signature dish feature', 'Menu navigation', 'Visitor information'],
    outcome: 'Guests can check the menu or find the café from the first screen.',
    caption: 'The signature lamb burger anchors the café homepage.',
  }),
  webProject({
    title: 'Kaapi House', slug: 'kaapi-house', category: 'Restaurant website', sector: 'Hospitality',
    liveUrl: 'https://kaapi-house.vercel.app/', logo: logo9, screen: screen9,
    excerpt: 'A neighbourhood restaurant in Nagavara, Bengaluru, brings its storefront, menu and directions together online.',
    challenge: 'How can a first-time visitor recognise the restaurant and find it easily?',
    approach: 'Show the illuminated storefront alongside the restaurant story. Keep directions in the header so visitors can open them from any section.',
    features: ['Restaurant story', 'Menu discovery', 'Directions'],
    outcome: 'Visitors can match the street view to the storefront photograph and open directions from the header.',
    caption: 'The Nagavara storefront at night alongside the story of Kaapi House.',
  }),
]
