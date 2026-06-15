export function JsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'InsuranceAgency',
    '@id': 'https://drafterinsurance.com/#organization',
    name: "Contractor's Choice Agency",
    alternateName: 'DrafterInsurance.com',
    url: 'https://drafterinsurance.com',
    telephone: '+18449675247',
    email: 'josh@contractorschoiceagency.com',
    foundingDate: '2005',
    founder: {
      '@type': 'Person',
      name: 'Josh Cotner',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: '12220 E Riggs Road Suite #105',
      addressLocality: 'Chandler',
      addressRegion: 'AZ',
      postalCode: '85249',
      addressCountry: 'US',
    },
    areaServed: 'US',
    serviceType: 'Insurance',
    description:
      'Specialized insurance for drafting professionals. Professional liability, E&O, general liability and more.',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
