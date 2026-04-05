"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardThree from '@/components/sections/blog/BlogCardThree';
import FeatureCardTwentySeven from '@/components/sections/feature/FeatureCardTwentySeven';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';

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

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{
        variant: "plain",
      }}
      logoText="La Table d’Yvonne"
      description="Cuisine généreuse et accueil chaleureux au cœur de la Bretagne."
      buttons={[
        {
          text: "Voir le menu",
          href: "/menu",
        },
        {
          text: "Réserver",
          href: "/contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/fried-meat-with-potatoes-served-with-onions-tomatoes-greens_141793-1300.jpg?_wi=1"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="why-us" data-section="why-us">
      <FeatureCardTwentySeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Cuisine Maison",
          descriptions: [
            "Des produits frais et de saison pour des plats savoureux.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/fried-meat-with-potatoes-served-with-onions-tomatoes-greens_141793-1300.jpg?_wi=2",
          imageAlt: "restaurant bistrot chic convivial",
        },
        {
          id: "f2",
          title: "Prix Accessibles",
          descriptions: [
            "Une carte pensée pour tous les budgets entre 10 et 20€.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/bartender-working-club_23-2150497619.jpg?_wi=1",
          imageAlt: "portrait patronne restaurant accueillant",
        },
        {
          id: "f3",
          title: "Ambiance Conviviale",
          descriptions: [
            "Un accueil chaleureux dans une atmosphère familiale.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-man-fashionable-clothes-posing_23-2148931631.jpg",
          imageAlt: "portrait client heureux restaurant",
        },
      ]}
      title="Pourquoi venir ?"
      description="Une cuisine de cœur, authentique et accessible."
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      title="Ils parlent de nous"
      description="Reconnus localement pour notre passion du terroir."
      names={[
        "Le Petit Futé",
        "Guide Michelin",
        "TripAdvisor",
        "Ouest-France",
        "Sortir à Saint-Brieuc",
      ]}
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Formules du moment"
      description="Des menus gourmands adaptés à chaque moment de la journée."
      plans={[
        {
          id: "p1",
          badge: "Express",
          price: "12€",
          subtitle: "Menu midi rapide",
          features: [
            "Entrée du jour",
            "Plat du jour",
            "Café inclus",
          ],
          buttons: [
            {
              text: "Choisir",
              href: "/contact",
            },
          ],
        },
        {
          id: "p2",
          badge: "Tradition",
          price: "22€",
          subtitle: "Menu complet",
          features: [
            "Entrée + Plat + Dessert",
            "Produits de saison",
            "Fait maison",
          ],
          buttons: [
            {
              text: "Choisir",
              href: "/contact",
            },
          ],
        },
      ]}
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Dernières actualités"
      description="Suivez la vie de votre bistrot breton préféré."
      blogs={[
        {
          id: "b1",
          category: "Recettes",
          title: "Les secrets de notre Far Breton",
          excerpt: "Découvrez l'histoire de cette recette familiale...",
          imageSrc: "http://img.b2bpic.net/free-photo/fried-meat-with-potatoes-served-with-onions-tomatoes-greens_141793-1300.jpg?_wi=3",
          authorName: "Yvonne",
          authorAvatar: "http://img.b2bpic.net/free-photo/bartender-working-club_23-2150497619.jpg",
          date: "15 janv. 2024",
        },
        {
          id: "b2",
          category: "Vie locale",
          title: "Bienvenue à Saint-Carreuc",
          excerpt: "Une escale gourmande sur votre route de vacances.",
          imageSrc: "http://img.b2bpic.net/free-photo/bartender-working-club_23-2150497619.jpg?_wi=2",
          authorName: "Yvonne",
          authorAvatar: "http://img.b2bpic.net/free-photo/bartender-working-club_23-2150497619.jpg",
          date: "05 janv. 2024",
        },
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
