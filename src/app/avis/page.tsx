"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterSimple from '@/components/sections/footer/FooterSimple';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';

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

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Julie M.",
          date: "12 oct. 2023",
          title: "Excellent rapport qualité/prix",
          quote: "Un accueil irréprochable et des plats si généreux ! Une adresse incontournable.",
          tag: "4.8/5",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-man-fashionable-clothes-posing_23-2148931631.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-waitress-standing-with-disposable-coffee-cup_107420-12311.jpg",
          imageAlt: "femme souriante restaurant",
        },
        {
          id: "t2",
          name: "Marc L.",
          date: "05 nov. 2023",
          title: "Cuisine familiale",
          quote: "On se sent comme à la maison. La patronne est toujours attentionnée.",
          tag: "5/5",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-waitress-standing-with-disposable-coffee-cup_107420-12311.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/young-couple-enjoying-spending-good-time-together-while-having-date-restaurant_58466-16045.jpg",
          imageAlt: "couple heureux restaurant",
        },
        {
          id: "t3",
          name: "Sophie P.",
          date: "20 nov. 2023",
          title: "À découvrir absolument",
          quote: "Les pizzas sont délicieuses et le service est rapide. Idéal pour une pause déjeuner.",
          tag: "4.5/5",
          avatarSrc: "http://img.b2bpic.net/free-photo/young-couple-enjoying-spending-good-time-together-while-having-date-restaurant_58466-16045.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/candid-indoor-shot-cute-homosexual-couple-holding-hands-looking-camera-with-happy-smiles_273609-9025.jpg",
          imageAlt: "jeune femme souriante bistrot",
        },
        {
          id: "t4",
          name: "Thomas R.",
          date: "01 déc. 2023",
          title: "Très gourmand",
          quote: "Le far breton est à tomber par terre, un vrai goût d'enfance.",
          tag: "5/5",
          avatarSrc: "http://img.b2bpic.net/free-photo/candid-indoor-shot-cute-homosexual-couple-holding-hands-looking-camera-with-happy-smiles_273609-9025.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-man-suit-looking-camera_23-2148112202.jpg",
          imageAlt: "homme mûr satisfait restaurant",
        },
        {
          id: "t5",
          name: "Claire B.",
          date: "10 déc. 2023",
          title: "Service parfait",
          quote: "Une équipe souriante, une ambiance conviviale, tout y est !",
          tag: "4.8/5",
          avatarSrc: "http://img.b2bpic.net/free-photo/smiling-man-suit-looking-camera_23-2148112202.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/fried-meat-with-potatoes-served-with-onions-tomatoes-greens_141793-1300.jpg?_wi=12",
          imageAlt: "restaurant bistrot chic convivial",
        },
      ]}
      title="Ce que nos clients disent"
      description="Des retours chaleureux qui nous touchent chaque jour."
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      title="Une réputation solide"
      description="Des années de confiance et de bons repas partagés."
      names={[
        "Facebook",
        "Instagram",
        "Google Maps",
        "Yelp",
        "PagesJaunes",
      ]}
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
