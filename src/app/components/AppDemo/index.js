'use client';
import styles from './AppDemo.module.css';
import { Download, FileText, Smartphone } from 'lucide-react';

function AppDemo() {
  const handleDownloadAPK = () => {
    const link = document.createElement('a');
    link.href = '/FreshFusion-App.apk';
    link.download = 'FreshFusion-App.apk';
    link.click();
  };

  const handleDownloadManual = () => {
    const link = document.createElement('a');
    link.href = '/Manual-Usuario-FreshFusion.pdf';
    link.download = 'Manual-Usuario-FreshFusion.pdf';
    link.click();
  };

  return (
    <section className={styles.wrapper}>
      <h2 className={styles.title}>NUESTRA APP</h2>
      <div className={styles.content}>
        <div className={styles.appInfo}>
          <h3 className={styles.subtitle}>
            Descarga FreshFusion® y Lleva tu Alimentación al Siguiente Nivel
          </h3>
          <p className={styles.description}>
            Nuestra aplicación móvil te permite acceder a todos nuestros kits de comida saludable de manera fácil y práctica. Diseñada especialmente para personas con necesidades nutricionales específicas, la app de FreshFusion® te acompaña en tu journey hacia una alimentación más saludable.
          </p>
          <p className={styles.description}>
            Con una interfaz intuitiva y funcionalidades diseñadas pensando en ti, podrás navegar entre nuestros diferentes kits, obtener información nutricional detallada y realizar pedidos desde la comodidad de tu celular.
          </p>

          <div className={styles.features}>
            <div className={styles.feature}>
              <Smartphone className={styles.featureIcon} />
              <div>
                <h4 className={styles.featureTitle}>Interfaz Intuitiva</h4>
                <p className={styles.featureText}>Navega fácilmente entre nuestros kits especializados</p>
              </div>
            </div>
            <div className={styles.feature}>
              <FileText className={styles.featureIcon} />
              <div>
                <h4 className={styles.featureTitle}>Información Nutricional</h4>
                <p className={styles.featureText}>Accede a datos detallados de cada alimento</p>
              </div>
            </div>
          </div>

          <div className={styles.downloadSection}>
            <button 
              className={styles.downloadButton}
              onClick={handleDownloadAPK}
            >
              <Download size={20} />
              Descargar APK
            </button>
            <button 
              className={styles.manualButton}
              onClick={handleDownloadManual}
            >
              <FileText size={20} />
              Manual de Usuario
            </button>
          </div>
        </div>
        
        <div className={styles.videoContainer}>
          <div className={styles.videoWrapper}>
            <iframe
              className={styles.video}
              src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
              title="FreshFusion App Demo"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <p className={styles.videoCaption}>
            Demo: Cómo funciona la app FreshFusion®
          </p>
        </div>
      </div>
    </section>
  );
}

export default AppDemo;