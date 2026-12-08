type Rating = {
  score: number;
  count: number;
  source: string;
  publisher: string;
  checked: string;
  snapshot?: string;
  map?: string;
  closed?: boolean;
};

const localGoogleTravel = 'https://www.google.com.my/travel/hotels/entity/CgoImZv-ipSNl6sGEAE?rp=OAHCAhwiGg0AAGBBEhMI2PX55oT_jAMVjQ2HAx1iSzJb&ts=CAEaBAoCGgAqBAoAGgA';
const coastGoogleTravel = 'https://www.google.com.my/travel/hotels/entity/CgoItJH-uOyXp619EAE';
const jeraiGoogleTravel = 'https://www.google.com.my/travel/hotels/entity/CgoIvqKrwIP2lMdcEAE?ts=CAEaBAoCGgAqBAoAGgA';
const inlandGoogleTravel = 'https://www.google.com/travel/hotels/entity/ChkIg-vGwvmt-_JTGg0vZy8xMWd4cm5sZGxyEAE?gsas=1';
const date = '2026-12-08';
const google = (score: number, count: number, source: string, map?: string): Rating =>
  ({ score, count, source, publisher: 'Google Travel', checked: date, map });

export const nearbyRatings: Partial<Record<string, Rating>> = {
  'sungai-batu': google(4.5, 361, localGoogleTravel),
  'jubli-perak-park': {
    score: 4.0, count: 1496, publisher: 'Wanderlog', checked: date,
    source: 'https://wanderlog.com/place/details/356910/taman-jubli-perak',
    map: 'https://www.google.com/maps/place/@5.647298,100.486574,17z/data=!4m10!3m9!1s0x304b29ccc4681eeb:0xa417ab74b2165d73!5m2!4m1!1i2!8m2!3d5.647298!4d100.486574!9m1!1b1'
  },
  'the-carnival': {
    score: 3.7, count: 972, publisher: 'Wanderlog', checked: date, closed: true,
    source: 'https://wanderlog.com/place/details/356903/the-carnivall-waterpark',
    map: 'https://www.google.com/maps/place/@5.6615,100.52456,17z/data=!4m10!3m9!1s0x304b298937b9db85:0x3c5c1a14ec4cb4f7!5m2!4m1!1i2!8m2!3d5.6615!4d100.52456!9m1!1b1'
  },
  'bujang-valley-museum': google(4.4, 1311, localGoogleTravel,
    'https://www.google.com/maps/search/?api=1&query=Bujang+Valley+Archaeological+Museum+Merbok&query_place_id=ChIJE1pyfy4AQRARWLndnLy_qds'),
  'sungai-petani-clock-tower': google(4.4, 1912, localGoogleTravel),
  'semeling-jetty': google(4.1, 208, localGoogleTravel),
  'tupah-forest': {
    score: 4.0, count: 623, publisher: 'Top-Rated.online', checked: date,
    source: 'https://www.top-rated.online/countries/Malaysia/cities/Kampong%2BBendang%2BDalam/@tourist_attraction/top-rated'
  },
  'tsunami-gallery': {
    score: 4.2, count: 239, publisher: 'Top-Rated.online', checked: date, snapshot: '2026-10-29',
    source: 'https://www.top-rated.online/cities/Kampong+Haji+Kudong/place/p/2706653/Galeri+Tsunami'
  },
  'segantang-garam': {
    score: 3.5, count: 262, publisher: 'DusunTua', checked: date,
    source: 'https://dusuntua.com/review-chalet-terapung-segantang-garam-325.html'
  },
  'tanjung-jaga': google(3.7, 35, 'https://www.google.com.sg/travel/hotels/entity/ChoI3fHus6mzwdn5ARoNL2cvMTFoNjR4enJ3NhAE'),
  'titi-hayun': google(4.0, 1079, inlandGoogleTravel),
  'seri-perigi': google(4.3, 797, coastGoogleTravel),
  'puteri-mandi': google(4.5, 37, coastGoogleTravel),
  'pantai-murni': google(4.0, 1185, 'https://www.google.com/travel/hotels/entity/ChoI0anl8OuL29meARoNL2cvMTF0NW44emJmMBAB?ap=MAA&rp=SAI&ts=CAESABpTCjUSMTIlMHgzMDRkOGRmNzQ3NDI0ZGIxOjB4OWVkNzJjODgwNzU3ZTgwMjoIVGhhaWxhbmQaABIaEhQKBwjlDxAGGAoSBwjlDxAGGAsYATICEAAqCQoFOgNVU0QaAA'),
  'pulau-songsong': google(4.1, 55, 'https://www.google.com.my/travel/hotels/entity/CgoIt4PBj8f-prBgEAE?rp=OAHCAhwiGg0AAGBBEhMI2PX55oT_jAMVjQ2HAx1iSzJb&ts=CAEaBAoCGgAqBAoAGgA'),
  'gunung-jerai': google(4.5, 731, localGoogleTravel),
  'ladang-nipah': {
    score: 4.3, count: 649, publisher: 'Restaurant Guru', checked: date,
    source: 'https://restaurantguru.com/Ladang-Nipah-Ismail-Che-Kaq-Yan'
  },
  'batu-kapal': google(3.8, 11, inlandGoogleTravel,
    'https://www.google.com/maps/search/?api=1&query=Batu+Kapal,+Gunung+Jerai+Yan&query_place_id=ChIJ3b2ph3wlSzARwo4aGN2nvxM'),
  'skyview-jerai': google(4.2, 10, jeraiGoogleTravel),
  'pusat-mempelam': {
    score: 4.4, count: 55, publisher: 'MyEnvironment', checked: date,
    source: 'https://myenvironment.my/kota-sarang-semut/pusat-mempelam-kedah/'
  },
  'bukit-h': google(4.4, 790, localGoogleTravel)
};
