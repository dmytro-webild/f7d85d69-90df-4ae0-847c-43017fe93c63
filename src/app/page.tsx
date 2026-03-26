"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactFaq from '@/components/sections/contact/ContactFaq';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { Facebook, Instagram } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="compact"
        sizing="medium"
        background="aurora"
        cardStyle="soft-shadow"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="solid"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Diensten",
          id: "services",
        },
        {
          name: "Waarom wij",
          id: "why-us",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      button={{
        text: "Maak afspraak",
        href: "#contact",
      }}
      brandName="Kapsalon Babylon"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "plain",
      }}
      title="Strak geknipt. Perfecte fade. Altijd verzorgd."
      description="Dé barber van Drachten waar vakmanschap en gastvrijheid samenkomen."
      buttons={[
        {
          text: "Maak afspraak",
          href: "#contact",
        },
        {
          text: "Loop direct binnen",
          href: "#contact",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/brutal-athletic-male-vogue-model-dressed-white-shirt-grey-background_613910-9882.jpg",
          alt: "Marcel",
        },
        {
          src: "http://img.b2bpic.net/free-photo/business-man-standing-office-by-window_1303-26998.jpg",
          alt: "Mark",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-female-with-pinkish-hair-posing_344912-846.jpg",
          alt: "Tim",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-handsome-man-beige-turtleneck-with-skeptic-smile_141793-54688.jpg",
          alt: "Hiddo",
        },
      ]}
      avatarText="⭐⭐⭐⭐⭐ “Altijd strak resultaat en top service” – klanten uit Drachten"
      imageSrc="http://img.b2bpic.net/free-photo/young-man-barber-shop-after-getting-haircut_23-2149186527.jpg"
      imageAlt="Barber cutting hair in a modern barbershop"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Marcel",
          handle: "@MarcelD",
          testimonial: "Altijd een strak kapsel. Je merkt dat ze echt verstand hebben van het vak.",
          imageSrc: "http://img.b2bpic.net/free-photo/brutal-athletic-male-vogue-model-dressed-white-shirt-grey-background_613910-9882.jpg?_wi=1",
          imageAlt: "Customer Marcel",
        },
        {
          id: "2",
          name: "Mark",
          handle: "@MarkS",
          testimonial: "Ze nemen de tijd en zorgen dat je er perfect uitziet. Mijn vaste kapper.",
          imageSrc: "http://img.b2bpic.net/free-photo/business-man-standing-office-by-window_1303-26998.jpg?_wi=1",
          imageAlt: "Customer Mark",
        },
        {
          id: "3",
          name: "Tim",
          handle: "@TimV",
          testimonial: "Vriendelijke gasten en altijd een goed resultaat. Aanrader.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-female-with-pinkish-hair-posing_344912-846.jpg",
          imageAlt: "Customer Tim",
        },
        {
          id: "4",
          name: "Hiddo",
          handle: "@HiddoL",
          testimonial: "Baard weer perfect strak. Tot in detail verzorgd.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-handsome-man-beige-turtleneck-with-skeptic-smile_141793-54688.jpg",
          imageAlt: "Customer Hiddo",
        },
        {
          id: "5",
          name: "Jan de Vries",
          handle: "@JanDeVries",
          testimonial: "Kom al jaren hier, de kwaliteit is altijd top en de sfeer is relaxed.",
          imageSrc: "http://img.b2bpic.net/free-photo/brutal-athletic-male-vogue-model-dressed-white-shirt-grey-background_613910-9882.jpg?_wi=2",
          imageAlt: "Customer Jan de Vries",
        },
        {
          id: "6",
          name: "Pim Bakker",
          handle: "@PimB",
          testimonial: "Mijn fade zit altijd perfect en de jongens zijn supervriendelijk.",
          imageSrc: "http://img.b2bpic.net/free-photo/business-man-standing-office-by-window_1303-26998.jpg?_wi=2",
          imageAlt: "Customer Pim Bakker",
        },
      ]}
      title="Klanten blijven terugkomen. Niet zonder reden."
      description="Meer dan alleen knippen — een ervaring."
    />
  </div>

  <div id="services" data-section="services">
      <ProductCardOne
      animationType="opacity"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Heren knippen",
          price: "Vanaf €XX",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-man-selfcare-products_23-2149313018.jpg",
          imageAlt: "Strakke coupe, perfect afgewerkt",
        },
        {
          id: "2",
          name: "Baard trimmen",
          price: "Vanaf €XX",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-man-selfcare-products_23-2149313012.jpg",
          imageAlt: "Contours, lijnen en verzorging",
        },
        {
          id: "3",
          name: "Fade specialist",
          price: "Vanaf €XX",
          imageSrc: "http://img.b2bpic.net/free-photo/hand-holding-grooming-machine-close-up_23-2149141751.jpg",
          imageAlt: "Skin fades & overgangen tot in detail",
        },
        {
          id: "4",
          name: "Kinderen knippen",
          price: "Transparante prijzen",
          imageSrc: "http://img.b2bpic.net/free-photo/young-professional-hairdresser-woman-apron-holding-scissors-surprised_141793-37638.jpg",
          imageAlt: "Snel, netjes en geduldig",
        },
      ]}
      title="Onze behandelingen"
      description="Duidelijke prijsvermelding zonder verrassingen."
    />
  </div>

  <div id="why-us" data-section="why-us">
      <FeatureCardNineteen
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: 1,
          tag: "Vakmanschap",
          title: "Altijd strak resultaat",
          subtitle: "Kwaliteit boven alles.",
          description: "Onze barbiers zijn gespecialiseerd in de nieuwste technieken en zorgen altijd voor een perfecte finish.",
        },
        {
          id: 2,
          tag: "Expertise",
          title: "Ervaren barbiers",
          subtitle: "Jarenlange ervaring.",
          description: "Ons team bestaat uit gepassioneerde professionals met jarenlange ervaring in het vak.",
        },
        {
          id: 3,
          tag: "Efficiëntie",
          title: "Geen haast, wel efficiënt",
          subtitle: "Uw tijd is kostbaar.",
          description: "Wij nemen de tijd voor u, maar werken efficiënt zodat u snel weer verder kunt.",
        },
        {
          id: 4,
          tag: "Comfort",
          title: "Relaxte sfeer + koffie",
          subtitle: "Even ontspannen.",
          description: "Geniet van een moment rust in onze comfortabele lounge met een verse kop koffie.",
        },
        {
          id: 5,
          tag: "Flexibiliteit",
          title: "Vaak direct plek",
          subtitle: "Walk-ins welkom.",
          description: "Geen afspraak? Geen probleem! Vaak is er direct plek, kom gerust binnen.",
        },
      ]}
      title="Waarom Babylon?"
    />
  </div>

  <div id="experience" data-section="experience">
      <MediaAbout
      useInvertedBackground={false}
      title="Meer dan een knipbeurt"
      description="Bij Babylon stap je niet zomaar een kapsalon binnen.\nJe komt voor rust, aandacht en vakmanschap.\nEven zitten. Even ontspannen.\nEn naar buiten met een look die klopt."
      imageSrc="http://img.b2bpic.net/free-photo/close-up-man-getting-his-hair-washed_23-2149220589.jpg"
      imageAlt="Interior view of Kapsalon Babylon, showing a relaxed lounge area and barber chairs."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactFaq
      animationType="slide-up"
      useInvertedBackground={false}
      faqs={[
        {
          id: "adres",
          title: "Ons adres",
          content: "Drachten (specifiek adres hier invullen)",
        },
        {
          id: "openingstijden",
          title: "Openingstijden",
          content: "Maandag – Zaterdag: (specifieke tijden invullen)\nZondag: gesloten",
        },
        {
          id: "contact",
          title: "Contact opnemen",
          content: "Telefoonnummer: (invullen)\nWhatsApp: (knop of nummer hier)\nE-mail: (invullen)",
        },
      ]}
      ctaTitle="Klaar voor een frisse look?"
      ctaDescription="Loop binnen of plan direct je afspraak."
      ctaButton={{
        text: "Maak afspraak",
        href: "#",
      }}
      ctaIcon={CalendarDays}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Kapsalon Babylon"
      copyrightText="© 2024 | Kapsalon Babylon"
      socialLinks={[
        {
          icon: Facebook,
          href: "https://facebook.com/kapsalonbabylon",
          ariaLabel: "Facebook",
        },
        {
          icon: Instagram,
          href: "https://instagram.com/kapsalonbabylon",
          ariaLabel: "Instagram",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
