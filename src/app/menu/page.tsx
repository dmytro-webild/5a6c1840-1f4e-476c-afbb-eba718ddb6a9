"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterSimple from '@/components/sections/footer/FooterSimple';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';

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

  <div id="menu-grid" data-section="menu-grid">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Traditionnel Breizh",
          price: "14€",
          variant: "Plat",
          imageSrc: "http://img.b2bpic.net/free-photo/fried-meat-with-potatoes-served-with-onions-tomatoes-greens_141793-1300.jpg?_wi=4",
        },
        {
          id: "p2",
          name: "Pizza Yvonne",
          price: "12€",
          variant: "Pizza",
          imageSrc: "http://img.b2bpic.net/free-photo/fried-meat-with-potatoes-served-with-onions-tomatoes-greens_141793-1300.jpg?_wi=5",
        },
        {
          id: "p3",
          name: "Far Breton Maison",
          price: "6€",
          variant: "Dessert",
          imageSrc: "http://img.b2bpic.net/free-photo/fried-meat-with-potatoes-served-with-onions-tomatoes-greens_141793-1300.jpg?_wi=6",
        },
        {
          id: "p4",
          name: "Entrée du Marché",
          price: "8€",
          variant: "Entrée",
          imageSrc: "http://img.b2bpic.net/free-photo/fried-meat-with-potatoes-served-with-onions-tomatoes-greens_141793-1300.jpg?_wi=7",
        },
        {
          id: "p5",
          name: "Plat du Jour",
          price: "15€",
          variant: "Plat",
          imageSrc: "http://img.b2bpic.net/free-photo/fried-meat-with-potatoes-served-with-onions-tomatoes-greens_141793-1300.jpg?_wi=8",
        },
        {
          id: "p6",
          name: "Café Gourmand",
          price: "7€",
          variant: "Dessert",
          imageSrc: "http://img.b2bpic.net/free-photo/fried-meat-with-potatoes-served-with-onions-tomatoes-greens_141793-1300.jpg?_wi=9",
        },
      ]}
      title="Notre Menu"
      description="Découvrez nos spécialités entre cuisine traditionnelle et pizzas généreuses."
    />
  </div>

  <div id="product" data-section="product">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      title="Nos Pizza Artisanales"
      description="Pâte pétrie sur place chaque matin."
      products={[
        {
          id: "pz1",
          name: "La Bretonne",
          brand: "Spécialité",
          price: "13€",
          rating: 5,
          reviewCount: "42",
          imageSrc: "http://img.b2bpic.net/free-photo/fried-meat-with-potatoes-served-with-onions-tomatoes-greens_141793-1300.jpg?_wi=10",
        },
        {
          id: "pz2",
          name: "La Forestière",
          brand: "Classique",
          price: "12€",
          rating: 4,
          reviewCount: "25",
          imageSrc: "http://img.b2bpic.net/free-photo/fried-meat-with-potatoes-served-with-onions-tomatoes-greens_141793-1300.jpg?_wi=11",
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
