export const categories = ['All', 'Oils', 'Herbs', 'Supplements', 'Skincare', 'Teas']

// Images matched to product title/category (Unsplash). Size 600 for consistency.
const u = (id, w = 600) => `https://images.unsplash.com/photo-${id}?w=${w}&q=85`

export const products = [
  { id: '1', name: 'Ashwagandha Premium', price: 899, category: 'Herbs', image: u('1597318181409-cf64d0b5d8a2'), description: 'Stress relief and vitality. Traditional adaptogen for mind and body balance.', rating: 4.8 },
  { id: '2', name: 'Triphala Digestive Blend', price: 649, category: 'Herbs', image: u('1558618666-fcd25c85cd64'), description: 'Gentle digestive support with amla, bibhitaki, and haritaki.', rating: 4.7 },
  { id: '3', name: 'Sesame Abhyanga Oil', price: 599, category: 'Oils', image: u('1608571423902-eed4a5ad8108'), description: 'Warm, nourishing oil for self-massage and joint care.', rating: 4.9 },
  { id: '4', name: 'Brahmi Mind Plus', price: 749, category: 'Supplements', image: u('1550572017-edd951aa6c2e'), description: 'Supports focus, memory, and calm with pure Brahmi extract.', rating: 4.6 },
  { id: '5', name: 'Turmeric Golden Milk Mix', price: 449, category: 'Teas', image: u('1571934812998-2d5d6a3d019e'), description: 'Anti-inflammatory golden milk with turmeric and spices.', rating: 4.8 },
  { id: '6', name: 'Kumkumadi Face Serum', price: 1299, category: 'Skincare', image: u('1556228720-195a672e8a03'), description: 'Brightening serum with saffron and rare herbs.', rating: 4.9 },
  { id: '7', name: 'Neem & Tulsi Soap', price: 199, category: 'Skincare', image: u('1584305579012-2d657ee25c19'), description: 'Antimicrobial, natural soap for clear skin.', rating: 4.5 },
  { id: '8', name: 'Moringa Supergreens', price: 549, category: 'Supplements', image: u('1512621776951-a57141f2eefd'), description: 'Nutrient-dense moringa powder for daily wellness.', rating: 4.7 },
  { id: '9', name: 'Coconut Hair Oil', price: 399, category: 'Oils', image: u('1584597150753-8d4364b2f0a2'), description: 'Nourishing hair oil with bhringraj and amla.', rating: 4.8 },
  { id: '10', name: 'Tulsi Green Tea', price: 349, category: 'Teas', image: u('1564890369478-c89ca6d9cde9'), description: 'Holy basil tea for immunity and calm.', rating: 4.6 },
]

export function isImageUrl(value) {
  if (typeof value !== 'string') return false
  return value.startsWith('http') || value.startsWith('/')
}
