export const categories = ['Diapers', 'Baby Wipes', 'Baby Bath', 'Baby Skincare', 'Gift Sets'];

export const products = [
  { id: 7, filterOption: 'Size 3', name: 'Soft Fit Baby Diapers', category: 'Diapers', price: 29.99, photo: 'baby-diapers', badge: 'Best seller', keywords: 'pamper pampers nappy nappies', description: 'Size 3 disposable diapers with stretchy side tabs and a soft waistband. Pack of 32.' },
  { id: 6, filterOption: '60 wipes', name: 'Everyday Baby Wipes', category: 'Baby Wipes', price: 6.99, photo: 'baby-wipes', description: 'Fragrance-free wipes for diaper changes and quick cleanups. Resealable pack of 60.' },
  { id: 2, filterOption: 'Shampoo + body wash', name: 'Baby Shampoo + Body Wash', category: 'Baby Bath', price: 12.99, photo: 'baby-wash', description: 'A two-in-one wash for baby’s hair and body in a 250 mL pump bottle.' },
  { id: 5, filterOption: 'Cream', name: 'Baby Diaper Cream', category: 'Baby Skincare', price: 15.99, photo: 'diaper-cream', description: 'A rich cream for the diaper area in a 75 mL squeeze tube.' },
  { id: 3, filterOption: 'Lotion', name: 'Baby Face + Body Lotion', category: 'Baby Skincare', price: 11.99, photo: 'baby-lotion', description: 'A lightweight lotion for baby’s face and body after bath time. 200 mL.' },
  { id: 4, filterOption: 'Bubble bath', name: 'Baby Bubble Bath', category: 'Baby Bath', price: 12.99, photo: 'baby-bubble-bath', description: 'A 250 mL bottle of baby bubble bath for the evening bath routine.' },
  { id: 1, filterOption: 'Cream', name: 'Baby Moisturizing Cream', category: 'Baby Skincare', price: 19.99, photo: 'baby-moisturizer', description: 'A thick, fragrance-free moisturizer for dry patches. 100 mL.' },
  { id: 8, filterOption: 'Bath essentials', name: 'Baby Bath Essentials Gift Set', category: 'Gift Sets', price: 39.99, photo: 'baby-gift-set', description: 'Baby wash, body lotion and a soft washcloth in a gift box.' },
  { id: 9, filterOption: 'Size 4', name: 'Overnight Baby Diapers', category: 'Diapers', price: 32.99, photo: 'overnight-diapers', keywords: 'pamper pampers', description: 'Size 4 overnight diapers. Pack of 28.' },
  { id: 10, filterOption: 'Newborn', name: 'Newborn Baby Diapers', category: 'Diapers', price: 24.99, photo: 'newborn-diapers', keywords: 'pamper pampers', description: 'Newborn-size disposable diapers. Pack of 30.' },
  { id: 11, filterOption: '2T–3T', name: 'Toddler Training Pants', category: 'Diapers', price: 27.99, photo: 'training-pants', keywords: 'pamper pampers pull ups', description: 'Pull-on training pants in size 2T–3T. Pack of 24.' },
  { id: 12, filterOption: '56 wipes', name: 'Water Baby Wipes', category: 'Baby Wipes', price: 7.99, photo: 'water-wipes', description: 'Water-based wipes in a resealable pack of 56.' },
  { id: 13, filterOption: '20 wipes', name: 'Travel Baby Wipes', category: 'Baby Wipes', price: 3.99, photo: 'travel-wipes', description: 'A compact pack of 20 wipes for the diaper bag.' },
  { id: 14, filterOption: '30 wipes', name: 'Baby Face + Hand Wipes', category: 'Baby Wipes', price: 5.99, photo: 'face-hand-wipes', description: 'Wipes for little hands and faces. Pack of 30.' },
  { id: 15, filterOption: 'Foaming wash', name: 'Foaming Baby Wash', category: 'Baby Bath', price: 13.99, photo: 'foaming-wash', description: 'Foaming body wash in a 200 mL pump bottle.' },
  { id: 16, filterOption: 'Shampoo', name: 'Baby Shampoo', category: 'Baby Bath', price: 10.99, photo: 'baby-shampoo', description: 'A 200 mL baby shampoo in a flip-top bottle.' },
  { id: 17, newArrival: true, filterOption: 'Balm stick', name: 'Baby Balm Stick', category: 'Baby Skincare', price: 9.99, photo: 'baby-balm-stick', description: 'A twist-up baby balm stick. 20 g.' },
  { id: 18, newArrival: true, filterOption: 'Newborn', name: 'Newborn Essentials Gift Set', category: 'Gift Sets', price: 34.99, photo: 'newborn-gift-set', description: 'A gift box with newborn diapers and wipes.' },
  { id: 19, newArrival: true, filterOption: 'Bedtime', name: 'Bedtime Bath Gift Set', category: 'Gift Sets', price: 36.99, photo: 'bedtime-gift-set', description: 'A boxed set with bubble bath and baby lotion.' },
  { id: 20, newArrival: true, filterOption: 'Travel', name: 'On-the-Go Baby Care Gift Set', category: 'Gift Sets', price: 22.99, photo: 'travel-gift-set', description: 'Travel wipes and baby wash in a reusable pouch.' },
].map(({ photo, ...product }) => {
  const images = [1, 2, 3].map(number => `/images/catalog/${photo}-${number}.jpg`);
  return { ...product, image: images[0], images };
});

export const money = n => `$${n.toFixed(2)}`;


