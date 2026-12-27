// Mostly sample catalog. Replace with Shopify data through src/lib/shop.ts.

export type Graphic =
  | 'drip' | 'train' | 'token' | 'doors' | 'ticket' | 'moon' | 'map' | 'straps';

export interface Money { amount: string; currencyCode: string }
export interface Variant { id: string; title: string; availableForSale: boolean }
export interface Collection { handle: string; title: string; description: string; color: string }
export interface Product {
  id: string;
  handle: string;
  title: string;
  description: string;
  collection: string;
  price: Money;
  variants: Variant[];
  /** Shirt drawing: a built-in graphic, or an image in public/ whose background matches the shirt. */
  art: { graphic?: Graphic; image?: string; shirt: string; backdrop: string; shirtName: string };
}

export const collections: Collection[] = [
  { handle: 'drip-line', title: 'Drip Line', description: 'Route colors that refuse to stay on the map.', color: '#f4511e' },
  { handle: 'express-line', title: 'Express Line', description: 'Trains, doors and straps from the daily ride.', color: '#0d7f80' },
  { handle: 'night-line', title: 'Night Line', description: 'For the last train and whatever came before it.', color: '#7a3b8f' },
];

const sizes = ['S', 'M', 'L', 'XL', '2XL'];

function tee(
  handle: string, title: string, collection: string, amount: string,
  description: string, art: Product['art'],
): Product {
  return {
    id: `sample-${handle}`, handle, title, collection, description, art,
    price: { amount, currencyCode: 'USD' },
    variants: sizes.map((size) => ({ id: `sample-${handle}-${size}`, title: size, availableForSale: true })),
  };
}

export const products: Product[] = [
  tee('searching-for-something', 'Searching for Something', 'night-line', '32.00',
    'Everybody is searching for something. Two wide-eyed riders and one lost little train, caught in a dripping magnifying glass.',
    { image: 'designs/searching-for-something.webp', shirt: '#15122a', backdrop: '#2ba8a0', shirtName: 'Dark navy' }),
  tee('end-of-the-line', 'End of the Line', 'drip-line', '32.00',
    'Four route stripes run straight across the chest, then give up and melt.',
    { graphic: 'drip', shirt: '#2a1a33', backdrop: '#ffb81c', shirtName: 'Plum black' }),
  tee('front-car', 'Front Car', 'express-line', '32.00',
    'The view from the platform edge as your train finally pulls in.',
    { graphic: 'train', shirt: '#f4511e', backdrop: '#ffd9c2', shirtName: 'Livery orange' }),
  tee('one-fare', 'One Fare', 'drip-line', '30.00',
    'A brass token, back when a ride had some weight to it.',
    { graphic: 'token', shirt: '#0d7f80', backdrop: '#f7a8c4', shirtName: 'Tile teal' }),
  tee('last-train', 'Last Train', 'night-line', '34.00',
    'A low moon, a dark tunnel and one lit carriage heading home.',
    { graphic: 'moon', shirt: '#3b2352', backdrop: '#c9a6dc', shirtName: 'Midnight purple' }),
  tee('all-stops', 'All Stops', 'drip-line', '32.00',
    'An imaginary network with too many transfers. Every one is worth it.',
    { graphic: 'map', shirt: '#fff6e6', backdrop: '#0d7f80', shirtName: 'Platform white' }),
  tee('stand-clear', 'Stand Clear', 'express-line', '32.00',
    'Closing doors, wide open attitude.',
    { graphic: 'doors', shirt: '#ffb81c', backdrop: '#f4511e', shirtName: 'Signal yellow' }),
  tee('paper-transfer', 'Paper Transfer', 'night-line', '30.00',
    'Punched, creased and still good for one more connection.',
    { graphic: 'ticket', shirt: '#2a1a33', backdrop: '#f7a8c4', shirtName: 'Plum black' }),
  tee('hang-on', 'Hang On', 'express-line', '32.00',
    'Three straps mid-corner. Hold tight.',
    { graphic: 'straps', shirt: '#f7a8c4', backdrop: '#7a3b8f', shirtName: 'Seat pink' }),
];
