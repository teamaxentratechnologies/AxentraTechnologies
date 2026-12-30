import luxuryInteriorImg from '../assets/images/demos/luxury-interior-design.webp';
import realEstateImg from '../assets/images/demos/real-estate.webp';
import beautyAestheticImg from '../assets/images/demos/beauty-aesthetic-studio.webp';
import maharashtrianBridalImg from '../assets/images/demos/maharashtrian-bridal-makeup.webp';
import bridalWebsiteImg from '../assets/images/demos/bridal-website.webp';
import rooftopCafeImg from '../assets/images/demos/rooftop-cafe.webp';
import premiumPgImg from '../assets/images/demos/premium-pg-living.webp';
import gymImg from '../assets/images/demos/gym.webp';
import hairStudioImg from '../assets/images/demos/hair-studio.webp';
import nailArtistImg from '../assets/images/demos/nail-artist.webp';
import mehendiArtistImg from '../assets/images/demos/mehendi-artist.webp';
import weddingInvitationImg from '../assets/images/demos/wedding-invitation.webp';

export type DemoCategoryGroup =
  | 'Interior & Property'
  | 'Beauty & Wellness'
  | 'Bridal & Events'
  | 'Hospitality & Fitness';

export interface DemoProjectItem {
  id: string;
  name: string;
  category: string;
  filterGroup: DemoCategoryGroup;
  url: string;
  previewImage: string;
  alt: string;
  accentGradient: string;
}

export const DEMO_FILTER_GROUPS: Array<'All' | DemoCategoryGroup> = [
  'All',
  'Interior & Property',
  'Beauty & Wellness',
  'Bridal & Events',
  'Hospitality & Fitness',
];

export const DEMO_PROJECTS: DemoProjectItem[] = [
  {
    id: 'luxury-interior-design',
    name: 'Luxury Interior Design',
    category: 'Interior & Architecture',
    filterGroup: 'Interior & Property',
    url: 'https://demoluxuryinteriordesign.vercel.app/',
    previewImage: luxuryInteriorImg,
    alt: 'Live screenshot of the Luxury Interior Design demo website showcasing warm architectural interiors',
    accentGradient: 'from-stone-200 to-amber-100',
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    category: 'Real Estate & Property',
    filterGroup: 'Interior & Property',
    url: 'https://realestatelandingpages.vercel.app/',
    previewImage: realEstateImg,
    alt: 'Live screenshot of the Real Estate demo website featuring a contemporary architectural villa',
    accentGradient: 'from-slate-200 to-blue-100',
  },
  {
    id: 'beauty-aesthetic-studio',
    name: 'Beauty Aesthetic Studio',
    category: 'Beauty & Wellness',
    filterGroup: 'Beauty & Wellness',
    url: 'https://beauty-aesthetic-studio.vercel.app/',
    previewImage: beautyAestheticImg,
    alt: 'Live screenshot of the Beauty Aesthetic Studio demo website with editorial skincare design',
    accentGradient: 'from-stone-100 to-rose-100',
  },
  {
    id: 'maharashtrian-bridal-makeup',
    name: 'Maharashtrian Bridal Makeup',
    category: 'Bridal & Makeup',
    filterGroup: 'Bridal & Events',
    url: 'https://demomaharashtrianbridalmakeup.vercel.app/',
    previewImage: maharashtrianBridalImg,
    alt: 'Live screenshot of the Maharashtrian Bridal Makeup demo website celebrating traditional bridal artistry',
    accentGradient: 'from-amber-100 to-rose-200',
  },
  {
    id: 'bridal-website',
    name: 'Bridal Website',
    category: 'Bridal & Makeup',
    filterGroup: 'Bridal & Events',
    url: 'https://bridalwebdemo.vercel.app/',
    previewImage: bridalWebsiteImg,
    alt: 'Live screenshot of the Bridal Website demo showcasing luxury Indian bridal makeup artistry',
    accentGradient: 'from-rose-100 to-amber-100',
  },
  {
    id: 'rooftop-cafe',
    name: 'Rooftop Café',
    category: 'Hospitality & Dining',
    filterGroup: 'Hospitality & Fitness',
    url: 'https://demorooftopcafe.vercel.app/',
    previewImage: rooftopCafeImg,
    alt: 'Live screenshot of the Rooftop Café demo website with evening skyline dining ambience',
    accentGradient: 'from-slate-300 to-amber-100',
  },
  {
    id: 'premium-pg-living',
    name: 'Premium PG Living',
    category: 'Co-Living & Accommodation',
    filterGroup: 'Interior & Property',
    url: 'https://demopremiumpgliving.vercel.app/',
    previewImage: premiumPgImg,
    alt: 'Live screenshot of the Premium PG Living demo website featuring modern room accommodations',
    accentGradient: 'from-stone-200 to-emerald-100',
  },
  {
    id: 'gym',
    name: 'Gym',
    category: 'Fitness & Lifestyle',
    filterGroup: 'Hospitality & Fitness',
    url: 'https://gymlandingpages.vercel.app/',
    previewImage: gymImg,
    alt: 'Live screenshot of the Gym demo website with bold high-contrast fitness branding',
    accentGradient: 'from-zinc-300 to-lime-100',
  },
  {
    id: 'hair-studio',
    name: 'Hair Studio',
    category: 'Beauty & Wellness',
    filterGroup: 'Beauty & Wellness',
    url: 'https://demohairstudio.vercel.app/',
    previewImage: hairStudioImg,
    alt: 'Live screenshot of the Hair Studio demo website showcasing luxury hair styling services',
    accentGradient: 'from-stone-200 to-neutral-300',
  },
  {
    id: 'nail-artist',
    name: 'Nail Artist',
    category: 'Beauty & Wellness',
    filterGroup: 'Beauty & Wellness',
    url: 'https://demonailartist.vercel.app/',
    previewImage: nailArtistImg,
    alt: 'Live screenshot of the Nail Artist demo website with editorial manicure photography',
    accentGradient: 'from-stone-100 to-orange-100',
  },
  {
    id: 'mehendi-artist',
    name: 'Mehendi Artist',
    category: 'Bridal & Makeup',
    filterGroup: 'Bridal & Events',
    url: 'https://demomehendiartist.vercel.app/',
    previewImage: mehendiArtistImg,
    alt: 'Live screenshot of the Mehendi Artist demo website displaying intricate bridal henna artistry',
    accentGradient: 'from-emerald-100 to-amber-100',
  },
  {
    id: 'wedding-invitation',
    name: 'Wedding Invitation',
    category: 'Events & Invitations',
    filterGroup: 'Bridal & Events',
    url: 'https://demoweddinginvitationcard.vercel.app/',
    previewImage: weddingInvitationImg,
    alt: 'Live screenshot of the Wedding Invitation demo website presenting an interactive royal envelope',
    accentGradient: 'from-rose-100 to-amber-100',
  },
];
