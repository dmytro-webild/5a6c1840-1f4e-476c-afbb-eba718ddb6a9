"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="medium"
        sizing="medium"
        background="floatingGradient"
        cardStyle="solid"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Accueil",
          id: "/",
        },
        {
          name: "Menu",
          id: "/menu",
        },
        {
          name: "Avis",
          id: "/avis",
        },
        {
          name: "À propos",
          id: "/propos",
        },
        {
          name: "Contact",
          id: "/contact",
        },
      ]}
      brandName="La Table d’Yvonne"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Réservations"
      title="Réservez votre table"
      description="19 Rue de la Creusée, 22150 Saint-Carreuc. Appelez-nous au 02 96 68 33 82."
      buttons={[
        {
          text: "Appeler maintenant",
          href: "tel:0296683382",
        },
        {
          text: "Itinéraire",
          href: "https://maps.google.com",
        },
      ]}
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      title="Questions fréquentes"
      description="Besoin d'un renseignement pour votre réservation ?"
      faqs={[
        {
          id: "q1",
          title: "Acceptez-vous les animaux ?",
          content: "Oui, nos amis à quatre pattes sont les bienvenus.",
        },
        {
          id: "q2",
          title: "Parking disponible ?",
          content: "Un parking gratuit est accessible juste en face.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/fried-meat-with-potatoes-served-with-onions-tomatoes-greens_141793-1300.jpg?_wi=13"
      mediaAnimation="slide-up"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Navigation",
          items: [
            {
              label: "Accueil",
              href: "/",
            },
            {
              label: "Menu",
              href: "/menu",
            },
            {
              label: "Contact",
              href: "/contact",
            },
          ],
        },
        {
          title: "Pratique",
          items: [
            {
              label: "19 Rue de la Creusée",
              href: "#",
            },
            {
              label: "22150 Saint-Carreuc",
              href: "#",
            },
          ],
        },
        {
          title: "Horaires",
          items: [
            {
              label: "Ouvert tous les jours",
              href: "#",
            },
            {
              label: "Fermeture 21h",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 La Table d’Yvonne"
      bottomRightText="Tous droits réservés"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
