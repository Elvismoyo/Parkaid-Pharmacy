export const PHARMACY_INFO = {
  name: 'Parkaid Pharmacy',
  tagline: 'Your Neighborhood Independent Pharmacy in Brooklyn',
  address: '517 Park Avenue, Brooklyn, NY 11205',
  mapsUrl: 'https://maps.google.com/?q=517+Park+Avenue+Brooklyn+NY+11205',
  phoneDisplay: '(718) 875-1505',
  phoneHref: 'tel:+17188751505',
  faxDisplay: '(718) 875-1507',
  email: 'Parkaidpharmacy@gmail.com',
  hours: [
    { day: 'Monday', time: '10:00 AM – 7:00 PM' },
    { day: 'Tuesday', time: '10:00 AM – 7:00 PM' },
    { day: 'Wednesday', time: '10:00 AM – 7:00 PM' },
    { day: 'Thursday', time: '10:00 AM – 7:00 PM' },
    { day: 'Friday', time: '10:00 AM – 2:00 PM' },
    { day: 'Saturday', time: 'Closed' },
    { day: 'Sunday', time: '11:00 AM – 5:00 PM' },
  ],
}

export const deliveryPath = '/contact?subject=OTC%20Delivery%20Order'
export const barcodeRule = 'Printed barcoded labels only.'
export const dropOffSubject = 'UPS / FedEx / PUDO Drop-off'
export const SERVICES_DATA = [
  {
    id: 'prescriptions',
    title: 'Prescriptions & refills',
    summary: 'Fill, refill, or transfer a prescription. We accept most major insurance plans.',
    details:
      'Call us to check on a refill or to move a prescription to Parkaid. Our team can contact your prescriber about a new order or prior authorization.',
    note: 'Have your insurance card handy when you call so we can check your plan.',
    action: 'Call about a prescription',
    href: PHARMACY_INFO.phoneHref,
  },
  {
    id: 'otc-delivery',
    title: 'Free local delivery',
    summary: 'Request delivery of over-the-counter medicines and everyday essentials.',
    details:
      'Send a list of the items and quantities you need, or call the pharmacy. Our team can confirm which items are in stock, the price, and whether your address is in our free local delivery area.',
    note: 'The online form is for over-the-counter orders. Please call us about prescriptions.',
    action: 'Request delivery',
    href: deliveryPath,
  },
  {
    id: 'wellness',
    title: 'Kosher vitamins & remedies',
    summary:
      'Ask us about kosher options for adults and children, including vitamins and supplements.',
    details:
      'Looking for a particular brand or kosher marking? We can check the packaging with you. You can also ask about Kosher Meds products, HPA, and MR creams.',
    note: 'Call ahead so we can check the exact product and formulation you need.',
    action: 'Ask about a product',
    href: '/contact?subject=Kosher%20Vitamins%20%2F%20Meds%20Inquiry',
  },
  {
    id: 'iv-supplies',
    title: 'IV & medical supplies',
    summary: 'Check availability of IV fluids, catheters, and supplies for home infusion.',
    details:
      'Patients and caregivers can call us to ask about medical equipment and supplies. If your care team gave you a specific product name, size, or item number, have it ready when you call.',
    note: 'We can confirm availability and any prescription requirements before you visit.',
    action: 'Call to check stock',
    href: PHARMACY_INFO.phoneHref,
  },
  {
    id: 'pharmacist',
    title: 'Pharmacist consultations',
    summary:
      'Talk to a pharmacist about how to take your medication, side effects, or interactions.',
    details:
      'Talk to us by phone or at the counter about a new medicine, a change in instructions, or a question about combining products. We can review the instructions and answer questions about your medicines together.',
    note: 'For medication questions, speak directly with our pharmacist by phone or in person.',
    action: 'Call the pharmacy',
    href: PHARMACY_INFO.phoneHref,
  },
  {
    id: 'access-points',
    title: 'Package pickup & drop-off',
    summary: 'Drop off UPS, FedEx, and PUDO parcels or pick up a UPS package sent here.',
    details:
      'Drop off prepaid, labeled UPS, FedEx Ground, FedEx Express, and PUDO packages. We also hold UPS shipments routed here for pickup.',
    note: 'Seal your package and attach your printed shipping label before coming in.',
    action: 'Ask about a package',
    href: '/contact?subject=' + encodeURIComponent(dropOffSubject),
  },
] as const
export type ServiceItem = (typeof SERVICES_DATA)[number]
