"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterSimple from '@/components/sections/footer/FooterSimple';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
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

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="L'Histoire d'Yvonne"
      description="Un restaurant ancré dans le terroir breton, où simplicité rime avec convivialité. Notre mission est de vous offrir un moment de partage authentique autour d'une table généreuse."
      metrics={[
        {
          value: "4.8",
          title: "Note Google",
        },
        {
          value: "100%",
          title: "Fait Maison",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/bartender-working-club_23-2150497619.jpg?_wi=3"
      mediaAnimation="blur-reveal"
      metricsAnimation="slide-up"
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
