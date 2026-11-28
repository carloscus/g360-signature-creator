import { createSignal } from 'solid-js';
import { AppConfig } from '../types';
const DEFAULT_CONFIG: AppConfig = { bannerImage: 'images/baner_lineas.svg', defaultLineColor: '#003366', base64Images: {}, baseSvgCache: {} };
import { getFileAsBase64, svgToPngBase64 } from '../utils/signatureGenerator';

export function useImages(setSidebarLogo: (v: string) => void) {
  const [iconCache, setIconCache] = createSignal<Record<string, string>>({});
  const [config, setConfig] = createSignal<AppConfig>(DEFAULT_CONFIG);
  const [isLoading, setIsLoading] = createSignal<boolean>(true);

  const loadStaticImages = async () => {
    const images: Record<string, string> = {};
    const svgCache: Record<string, string> = {};
    const iconBaseNames = [
      'ubicacion', 'facebook', 'instagram', 'youtube', 'tiktok', 'linkedin',
      'whatsapp', 'telegram', 'phone_icon', 'mobile_icon', 'email_icon'
    ];

    try {
      const iconResults = await Promise.allSettled(
        iconBaseNames.map(async (icon) => {
          const response = await fetch(`images/${icon}.svg`);
          if (!response.ok) throw new Error(`Icon not found: ${icon}.svg`);
          const svgText = await response.text();
          const originalPng = await svgToPngBase64(svgText, 20, 20);
          return { icon, svgText, originalPng };
        })
      );

      iconResults.forEach((result) => {
        if (result.status === 'fulfilled') {
          svgCache[result.value.icon] = result.value.svgText;
          images[result.value.icon] = result.value.originalPng;
        }
      });

      const bannerBase64 = await getFileAsBase64(config().bannerImage);
      if (bannerBase64) images.bannerImage = bannerBase64;

      try {
        const ecoResp = await fetch('images/eco.svg');
        if (ecoResp.ok) {
          const ecoSvg = await ecoResp.text();
          const ecoPng = await svgToPngBase64(ecoSvg, 32, 32);
          if (ecoPng) images.eco = ecoPng;
        }
      } catch (e) {
        console.warn('No se pudo cargar eco badge:', e);
      }

      try {
        const logoSvgResp = await fetch('images/logo1.svg');
        if (logoSvgResp.ok) {
          let logoSvgText = await logoSvgResp.text();
          if (!/width=/.test(logoSvgText)) {
            logoSvgText = logoSvgText.replace(/<svg/, '<svg width="48" height="48"');
          }
          const encoded = encodeURIComponent(logoSvgText)
            .replace(/'/g, '%27')
            .replace(/"/g, '%22');
          setSidebarLogo(`data:image/svg+xml,${encoded}`);
        }
      } catch (e) {
        console.warn('No se pudo cargar logo sidebar:', e);
      }

      setConfig((prev) => ({
        ...prev,
        base64Images: images,
        baseSvgCache: svgCache,
      }));
    } catch (err) {
      console.error('Error loading images:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return { iconCache, setIconCache, config, setConfig, isLoading, setIsLoading, loadStaticImages };
}

