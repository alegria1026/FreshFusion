import Menu from "../components/Menu"
import Footer from "../components/Footer";
import WhatsAppFloat from "../components/WhatsAppFloat";
import AppDemo from "../components/AppDemo";

export default function app() {
    return (
        <div>
            <Menu />
            <WhatsAppFloat />
            <AppDemo />
            <Footer />
        </div>
    );
}