import QRNavbar from '../../components/QRNavbar';
import Footer from '../../components/Footer';

export default function QrGeneratorLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="page">
            <QRNavbar />
            {children}
            <Footer />
        </div>
    );
}
