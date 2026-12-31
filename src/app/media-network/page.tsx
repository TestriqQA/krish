import type { Metadata } from "next";
import { Header } from "@/components/c2/Header";
import { MediaNetworkPage } from "@/components/c2/mediaPages";
import { Footer } from "@/components/c2/sections";

export const metadata: Metadata = {
  title: "Media network",
  description: "Advertising on MSRTC, Central Railway, Western Railway, N.M.M.T. and Nagpur Metro, all booked through one team.",
};

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <MediaNetworkPage />
      </main>
      <Footer />
    </>
  );
}
