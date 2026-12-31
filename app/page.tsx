import type { Metadata } from "next";
import { LandingPage } from "@/components/landing/landing-page";

export const metadata: Metadata = {
  title: "MediCore | Hospital Management System — Built for Mumbai Port Authority",
  description:
    "MediCore unified hospital management and patient services platform, designed and configured for Mumbai Port Authority Hospital.",
};

export default function HomePage() {
  return <LandingPage />;
}
