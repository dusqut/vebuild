'use client';

import Navbar from '../../../../components/Navbar';
import Footer from '../../../../components/Footer';

export default function ConsultationUnavailableFR() {
  return (
    <div className="consultation-page">
      <Navbar />
      <section className="consultation-hero">
        <div className="container mx-auto px-6 text-center py-24">
          <h1 className="text-4xl font-bold mb-6 text-purple-200">Service de Consultation Indisponible</h1>
          <p className="text-lg text-gray-200 mb-8">
            Nous sommes désolés, le service de consultation n'est pas disponible en langue française.
          </p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
