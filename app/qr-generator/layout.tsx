import QRNavbar from '../../components/QRNavbar';
import QRFooter from '../../components/QRFooter';

export default function QrGeneratorLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="page">
            <QRNavbar />
            {children}
            <QRFooter />
        </div>
    );
}
