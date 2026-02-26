const allImages = [
  require('../../assets/img-1.png'),
  require('../../assets/img-2.png'),
  require('../../assets/img-3.png'),
  require('../../assets/img-4.png'),
  require('../../assets/img-5.png'),
  require('../../assets/img-6.png'),
  require('../../assets/img-7.png'),
  require('../../assets/img-8.png'),
  require('../../assets/img-9.png'),
  require('../../assets/img-10.png'),
  require('../../assets/img-11.png'),
  require('../../assets/img-12.png'),
];

export const PRODUCTS = Array.from({ length: 12 }).map((_, i) => ({
  id: `it${i}`,
  name: `Item ${i + 1}`,
  price: `₹${(150 + i * 15).toFixed(2)}`,
  category: 'Sports',
  images: [
    allImages[i % 12],
    allImages[(i + 1) % 12],
    allImages[(i + 2) % 12],
  ],
}));