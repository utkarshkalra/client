import Layout from "../components/Layout";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Features from "../components/Features";
import DownloadSection from "../components/DownloadSection";

export default function Home() {
  return (
    <Layout>
      <main>
        <Hero />
        <Stats />
        <Features />
        <DownloadSection />
      </main>
    </Layout>
  );
}
