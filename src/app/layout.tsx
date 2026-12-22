import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import CandidateFloatButton from "@/components/ui/CandidateFloatButton";
import TopBar from "@/components/layout/TopBar";
import HydrationFlag from "@/components/layout/HydrationFlag";
import { CLIENT } from "@/lib/client-data";

const GA_MEASUREMENT_ID = "G-6B167Z5VEY";

// ─── Tipografía ────────────────────────────────────────────────────────────
const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  weight: "variable",       // variable font — activa opsz y wdth
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

// ─── Metadata ─────────────────────────────────────────────────────────────
const siteUrl = "https://exilus.pe";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Exilus | Cirugía Bariátrica Trujillo — Dr. Augusto Salazar",
    template: "%s | Exilus Cirugía Bariátrica",
  },
  description:
    "Cirugía bariátrica laparoscópica en Trujillo. Dr. Augusto Salazar — FACS, +16 años, Director HRDT. Agenda tu evaluación.",
  keywords: [
    "cirugía bariátrica trujillo",
    "manga gástrica trujillo",
    "bypass gástrico trujillo",
    "cirugía laparoscópica trujillo",
    "obesidad tratamiento trujillo",
    "dr augusto salazar trujillo",
    "exilus cirugía bariátrica",
    "cirujano bariatra norte peru",
    "cirugía bariátrica la libertad",
  ],
  robots: { index: true, follow: true },
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: siteUrl,
    siteName: CLIENT.fullName,
    title: "Exilus — Cirugía Bariátrica en Trujillo | Dr. Augusto Salazar",
    description:
      "16 años de experiencia. Pionero en cirugía bariátrica en el norte del Perú. Manga gástrica, bypass y más — con acompañamiento integral.",
    images: [
      {
        url: "/images/doctor-terno.jpg",
        width: 1200,
        height: 630,
        alt: "Dr. Víctor Augusto Salazar Tantaleán — Cirujano Bariatra, Trujillo Perú",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Exilus — Cirugía Bariátrica en Trujillo",
    description:
      "16 años de experiencia en cirugía abdominal. Pionero bariátrico en el norte del Perú.",
    images: ["/images/doctor-terno.jpg"],
  },
};

// ─── JSON-LD Schema ────────────────────────────────────────────────────────
const medicalSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MedicalBusiness",
      "@id": `${siteUrl}/#organization`,
      name: CLIENT.fullName,
      url: siteUrl,
      // Imagen real existente (también usada como OG image)
      image: `${siteUrl}/images/doctor-terno.jpg`,
      telephone: CLIENT.phone,
      email: CLIENT.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Calle Las Hortensias 455, Of. 205, Urb. California",
        addressLocality: "Trujillo",
        addressRegion: "La Libertad",
        addressCountry: "PE",
        postalCode: "13009",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "-8.129908",
        longitude: "-79.0404835",
      },
      // Horarios reales tomados de la tarjeta de contacto (src/app/contacto/ContactForm.tsx):
      // "Lun - Vie: 9:00am - 7:00pm" · "Sábados: 9:00am - 1:00pm"
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "19:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "09:00",
          closes: "13:00",
        },
      ],
      medicalSpecialty: [
        "http://schema.org/BariatricSurgery",
        "http://schema.org/SurgicalProcedure",
      ],
      description:
        "Centro especializado en cirugía bariátrica y laparoscópica avanzada en Trujillo, Perú. Pioneros en el norte del país.",
      areaServed: {
        "@type": "City",
        name: "Trujillo",
        containedInPlace: {
          "@type": "State",
          name: "La Libertad",
          containedInPlace: { "@type": "Country", name: "Perú" },
        },
      },
      sameAs: [
        CLIENT.social.instagram,
        CLIENT.social.facebook,
        CLIENT.social.tiktok,
      ],
    },
    {
      "@type": ["Physician", "Person"],
      "@id": `${siteUrl}/#physician`,
      name: CLIENT.doctor,
      jobTitle: "Cirujano Bariatra y Laparoscopista",
      description:
        "Cirujano Bariatra y Laparoscopista con más de 16 años de experiencia en cirugía abdominal y 10 años en cirugía bariátrica. Director del Hospital Regional Docente de Trujillo y Director Médico de Exilus. Pionero en cirugía bariátrica en el norte del Perú.",
      worksFor: [
        { "@id": `${siteUrl}/#organization` },
        {
          "@type": "Hospital",
          name: "Hospital Regional Docente de Trujillo",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Trujillo",
            addressCountry: "PE",
          },
        },
      ],
      medicalSpecialty: "http://schema.org/BariatricSurgery",
      hasCredential: [
        { "@type": "EducationalOccupationalCredential", name: "Cirujano Bariatra y Laparoscopista" },
      ],
      // Membresías internacionales — sigla y nombre tal como figuran en AuthorityDeep
      memberOf: [
        {
          "@type": "Organization",
          name: "Fellow of the American College of Surgeons (FACS)",
        },
        {
          "@type": "Organization",
          name: "American Society for Metabolic & Bariatric Surgery (ASMBS)",
        },
        {
          "@type": "Organization",
          name: "International Federation for the Surgery of Obesity (IFSO)",
        },
        {
          "@type": "Organization",
          name: "Society of American Gastrointestinal and Endoscopic Surgeons (SAGES)",
        },
        {
          "@type": "Organization",
          name: "Advanced Trauma Life Support — American College of Surgeons (ATLS)",
        },
        {
          "@type": "Organization",
          name: "Asociación Peruana de Cirugía Bariátrica y Enfermedades Metabólicas (APCBEM)",
        },
      ],
      knowsAbout: [
        "Cirugía bariátrica",
        "Manga gástrica",
        "Bypass gástrico",
        "Cirugía laparoscópica",
        "Cirugía digestiva",
        "Manejo de obesidad",
      ],
      // Perfiles profesionales verificados (URLs reales confirmadas).
      sameAs: [
        "https://www.doctoralia.pe/victor-augusto-salazar-tantalean/cirujano-general/trujillo",
        "https://www.linkedin.com/in/dr-victor-augusto-salazar-tantalean-3a066aa0",
      ],
      // TODO: agregar credenciales colegiadas cuando el cliente las confirme:
      //   - CMP (Colegio Médico del Perú): N° pendiente confirmar
      //   - RNE (Registro Nacional de Especialista): N° pendiente confirmar
      //   - alumniOf / alma mater (universidad de pregrado y especialidad): pendiente confirmar
    },
    // FAQPage de la home vive en src/app/page.tsx (no acá): el layout se renderiza
    // en TODAS las rutas y las service pages emiten su propio FAQPage — dos FAQPage
    // en una misma URL violan las guidelines de rich results de Google.
  ],
};

// ─── Root Layout ───────────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-PE" className={`${fraunces.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(medicalSchema) }}
        />
      </head>
      <body className="font-sans bg-cream text-warm-text antialiased">
        {/* Sin JS, los reveals de framer-motion (SSR con opacity:0) se muestran igual. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <HydrationFlag />
        <TopBar />
        {children}
        <CandidateFloatButton />
        <WhatsAppButton phoneNumber={CLIENT.phone} />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
