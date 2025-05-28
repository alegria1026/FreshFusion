import Menu from "../components/Menu"
import Footer from "../components/Footer";
import PodcastPlayer from "../components/PodcastPlayer";
import WhatsAppFloat from "../components/WhatsAppFloat";

export default function us() {
    return (
        <div>
            <Menu />
            <WhatsAppFloat />
            <PodcastPlayer />
            <Footer />
        </div>
    );
}