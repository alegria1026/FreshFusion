'use client';
import styles from './AppDemo.module.css';
import { Download, Smartphone } from 'lucide-react';

function AppDemo() {
  const handleDownloadAPK = () => {
    const link = document.createElement('a');
    link.href = '/FreshFusion-App.apk';
    link.download = 'FreshFusion-App.apk';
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
          <div className={styles.features}>
            <div className={styles.feature}>
              <Smartphone className={styles.featureIcon} />
              <div>
                <h4 className={styles.featureTitle}>Escáner Inteligente</h4>
                <p className={styles.featureText}>Escanea cualquier aliemnto y obtén información al instante</p>
              </div>
            </div>
            <div className={styles.feature}>

              <div>
                <h4 className={styles.featureTitle}>Recomendaciones Personalizadas</h4>
                <p className={styles.featureText}>Recibe consejos de acuerdo al alimento</p>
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
          </div>
        </div>
        <div className={styles.videoContainer}>
          <div className={styles.videoWrapper}>
            <iframe
              className={styles.video}
              src="https://www.youtube.com/embed/rChpZejmaU0"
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