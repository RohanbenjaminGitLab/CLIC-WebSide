/**
 * Single Source of Truth for CLIC Campus Official Google Maps Location & Contact Details
 * Official Coordinates: 7.2157778, 81.8491944
 */

export const CAMPUS_COORDS = '7.2157778,81.8491944';

export const CAMPUS_LOCATION = {
  name: 'CLIC Campus',
  addressLine1: '1st Floor, Pradesa Saba Market Complex,',
  addressLine2: 'Sagama Road, Akkaraipattu, Sri Lanka',
  fullAddress: '1st Floor, Pradesa Saba Market Complex, Sagama Road, Akkaraipattu, Sri Lanka',
  phone: '+94 77 763 5657',
  phoneHref: 'tel:+94777635657',
  email: 'cliccampusinfo@gmail.com',
  emailHref: 'mailto:cliccampusinfo@gmail.com',
  openingHours: 'Monday – Sunday: 08:30 AM – 05:30 PM',
  openingHoursNote: 'Open 7 days a week for admissions inquiries',
  coordinates: {
    lat: 7.2157778,
    lng: 81.8491944,
    label: CAMPUS_COORDS
  },
  googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${CAMPUS_COORDS}`,
  googleMapsDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${CAMPUS_COORDS}`,
  googleMapsEmbedUrl: `https://maps.google.com/maps?q=${CAMPUS_COORDS}&t=&z=17&ie=UTF8&iwloc=&output=embed`
};
