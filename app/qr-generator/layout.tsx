import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function QrGeneratorLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="page">
            <Navbar />
            {children}
            <Footer />
        </div>
    );
}
