import "@fontsource-variable/dm-sans";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export const metadata = {
    title: {
        default: "Hanna Kelemen",
        template: "%s | Hanna Kelemen",
    },
    description: "Hanna Kelemen, Hungarian actress and singer. Biography, photography, performances and interviews.",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>
                <Header />
                <main id="main-content" className="site-main" tabIndex={-1}>
                    {children}
                </main>
                <Footer year={new Date().getUTCFullYear()} />
            </body>
        </html>
    );
}
