import { useState } from 'react';
import { ConnectJiraModal } from './components/ConnectJiraModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { SampleReport } from './components/SampleReport';

export default function App() {
  const [isConnectModalOpen, setIsConnectModalOpen] = useState(false);

  function handleOpenConnectModal() {
    setIsConnectModalOpen(true);
  }

  function handleCloseConnectModal() {
    setIsConnectModalOpen(false);
  }

  function handleExploreSampleReport() {
    const sampleSection = document.getElementById('sample-report');
    if (sampleSection) {
      sampleSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header onConnectJiraClick={handleOpenConnectModal} />

      <main>
        <Hero
          onConnectJiraClick={handleOpenConnectModal}
          onExploreSampleClick={handleExploreSampleReport}
        />
        <HowItWorks />
        <SampleReport />
      </main>

      <Footer />

      <ConnectJiraModal
        isOpen={isConnectModalOpen}
        onClose={handleCloseConnectModal}
        onExploreSampleClick={handleExploreSampleReport}
      />
    </div>
  );
}
