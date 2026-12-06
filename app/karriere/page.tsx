import type { Metadata } from "next";
import { Karriere } from "@/components/Karriere";

export const metadata: Metadata = {
  title: "Karriere – Axeon Studio",
  description:
    "Offene Stellen, Initiativbewerbung und Diplomarbeiten für HTL-Schüler bei Axeon Studio in Dornbirn.",
};

export default function KarrierePage() {
  return <Karriere />;
}
