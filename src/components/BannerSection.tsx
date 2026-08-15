import { Show, createEffect, createSignal, onCleanup } from 'solid-js';
import { FormData } from '../types';

interface BannerSectionProps {
  formData: FormData;
  onChange: (field: keyof FormData, value: string | boolean | number) => void;
  onBannerChange: (bannerImage: string | null) => void;
  errors?: Record<string, string>;
}

const CROP_WIDTH = 450;
const CROP_HEIGHT = 90;
const MAX_FILE_SIZE = 2 * 1024 * 1024;
const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];

export function BannerSection(props: BannerSectionProps) {
  const [source, setSource] = createSignal<string | null>(null);
  const [naturalWidth, setNaturalWidth] = createSignal(0);
  const [naturalHeight, setNaturalHeight] = createSignal(0);
  const [zoom, setZoom] = createSignal(1);
  const [positionX, setPositionX] = createSignal(0);
  const [positionY, setPositionY] = createSignal(0);
  const [cropError, setCropError] = createSignal<string | null>(null);
  let dragStart: { x: number; y: number; positionX: number; positionY: number } | null = null;
  let cropImage: HTMLImageElement | undefined;
  let pendingPointer: { x: number; y: number } | null = null;
  let dragFrame: number | null = null;

  const baseScale = () => Math.max(
    CROP_WIDTH / naturalWidth(),
    CROP_HEIGHT / naturalHeight()
  );

  const imageStyle = () => {
    const scale = baseScale() * zoom();
    const width = naturalWidth() * scale;
    const height = naturalHeight() * scale;
    const overflowX = Math.max(0, width - CROP_WIDTH) / 2;
    const overflowY = Math.max(0, height - CROP_HEIGHT) / 2;
    const left = (CROP_WIDTH - width) / 2 + (positionX() / 100) * overflowX;
    const top = (CROP_HEIGHT - height) / 2 + (positionY() / 100) * overflowY;

    return `width:${width}px;height:${height}px;left:${left}px;top:${top}px;`;
  };

  const resetCropper = () => {
    setSource(null);
    setNaturalWidth(0);
    setNaturalHeight(0);
    setZoom(1);
    setPositionX(0);
    setPositionY(0);
    setCropError(null);
  };

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    if (!ALLOWED_TYPES.includes(file.type)) {
      setCropError('Usa una imagen PNG, JPG o WebP.');
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setCropError('La imagen no puede superar 2 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        setNaturalWidth(image.naturalWidth);
        setNaturalHeight(image.naturalHeight);
        setSource(reader.result as string);
        setZoom(1);
        setPositionX(0);
        setPositionY(0);
        setCropError(null);
      };
      image.onerror = () => setCropError('No se pudo leer la imagen.');
      image.src = reader.result as string;
    };
    reader.onerror = () => setCropError('No se pudo cargar la imagen.');
    reader.readAsDataURL(file);
  };

  const applyCrop = () => {
    const imageSource = source();
    if (!imageSource || !naturalWidth() || !naturalHeight()) return;

    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = CROP_WIDTH;
      canvas.height = CROP_HEIGHT;
      const context = canvas.getContext('2d');
      if (!context) return;

      const scale = baseScale() * zoom();
      const width = naturalWidth() * scale;
      const height = naturalHeight() * scale;
      const overflowX = Math.max(0, width - CROP_WIDTH) / 2;
      const overflowY = Math.max(0, height - CROP_HEIGHT) / 2;
      const left = (CROP_WIDTH - width) / 2 + (positionX() / 100) * overflowX;
      const top = (CROP_HEIGHT - height) / 2 + (positionY() / 100) * overflowY;

      context.drawImage(image, left, top, width, height);
      props.onBannerChange(canvas.toDataURL('image/png'));
      resetCropper();
    };
    image.src = imageSource;
  };

  const clampPosition = (value: number) => Math.max(-100, Math.min(100, value));

  const getDraggedPosition = (point: { x: number; y: number }) => {
    if (!dragStart) return null;
    const scale = baseScale() * zoom();
    const overflowX = Math.max(0, naturalWidth() * scale - CROP_WIDTH) / 2;
    const overflowY = Math.max(0, naturalHeight() * scale - CROP_HEIGHT) / 2;
    const deltaX = overflowX ? ((point.x - dragStart.x) / overflowX) * 100 : 0;
    const deltaY = overflowY ? ((point.y - dragStart.y) / overflowY) * 100 : 0;

    return {
      x: clampPosition(dragStart.positionX + deltaX),
      y: clampPosition(dragStart.positionY + deltaY),
    };
  };

  const updateImagePosition = (x: number, y: number) => {
    if (!cropImage) return;
    const scale = baseScale() * zoom();
    const width = naturalWidth() * scale;
    const height = naturalHeight() * scale;
    const overflowX = Math.max(0, width - CROP_WIDTH) / 2;
    const overflowY = Math.max(0, height - CROP_HEIGHT) / 2;
    cropImage.style.left = `${(CROP_WIDTH - width) / 2 + (x / 100) * overflowX}px`;
    cropImage.style.top = `${(CROP_HEIGHT - height) / 2 + (y / 100) * overflowY}px`;
  };

  const handlePointerDown = (event: PointerEvent) => {
    const target = event.currentTarget as HTMLImageElement;
    event.preventDefault();
    target.setPointerCapture(event.pointerId);
    dragStart = {
      x: event.clientX,
      y: event.clientY,
      positionX: positionX(),
      positionY: positionY(),
    };
  };

  const handlePointerMove = (event: PointerEvent) => {
    if (!dragStart) return;
    event.preventDefault();
    pendingPointer = { x: event.clientX, y: event.clientY };
    if (dragFrame !== null) return;
    dragFrame = requestAnimationFrame(() => {
      const position = pendingPointer && getDraggedPosition(pendingPointer);
      if (position) updateImagePosition(position.x, position.y);
      dragFrame = null;
    });
  };

  const handlePointerUp = (event: PointerEvent) => {
    const target = event.currentTarget as HTMLImageElement;
    event.preventDefault();
    const position = getDraggedPosition({ x: event.clientX, y: event.clientY });
    if (dragFrame !== null) cancelAnimationFrame(dragFrame);
    if (target.hasPointerCapture(event.pointerId)) target.releasePointerCapture(event.pointerId);
    if (position) {
      setPositionX(position.x);
      setPositionY(position.y);
    }
    pendingPointer = null;
    dragFrame = null;
    dragStart = null;
  };

  createEffect(() => {
    if (!source()) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') resetCropper();
    };
    document.addEventListener('keydown', handleKeyDown);
    onCleanup(() => document.removeEventListener('keydown', handleKeyDown));
  });

  return (
    <div class="form-section">
      <h3>Banner Institucional</h3>
      <p class="section-hint">Usa el banner corporativo o selecciona una imagen. La aplicación la recortará automáticamente al formato de firma 5:1.</p>
      <div class="banner-custom-actions">
        <label class="banner-upload-button" for="banner-upload">Seleccionar imagen</label>
        <input
          type="file"
          id="banner-upload"
          class="visually-hidden"
          accept="image/png,image/jpeg,image/webp"
          onChange={(event) => handleFile(event.currentTarget.files?.[0])}
        />
        <Show when={props.formData.bannerImage}>
          <button type="button" class="banner-reset-button" onClick={() => props.onBannerChange(null)}>
            Restaurar corporativo
          </button>
        </Show>
        <button
          type="button"
          class="banner-reset-button"
          onClick={() => {
            props.onChange('bannerLink', 'https://kutt.to/Catalogos_Cip');
            if (!props.formData.bannerAlt) props.onChange('bannerAlt', 'Catálogos CIPSA');
          }}
        >
          Usar catálogo CIPSA
        </button>
      </div>
      <Show when={cropError()}>
        <p class="inline-error" role="alert">{cropError()}</p>
      </Show>
      <div class="form-row data-fields">
        <label class="label-10" for="banner-link">Link Banner:</label>
        <input
          type="url"
          id="banner-link"
          class={`input-35 ${props.errors?.bannerLink ? 'error' : ''}`}
          placeholder="https://kutt.to/Catalogos_Cip"
          title="URL que se abrirá al hacer clic en el banner"
          aria-describedby={props.errors?.bannerLink ? 'error-bannerLink' : undefined}
          value={props.formData.bannerLink}
          onInput={(event) => props.onChange('bannerLink', event.currentTarget.value)}
        />
        <label class="label-10" for="banner-alt">Texto Alt Banner:</label>
        <input
          type="text"
          id="banner-alt"
          class="input-35"
          placeholder="Catálogos CIPSA"
          title="Texto alternativo para accesibilidad (describe el banner)"
          value={props.formData.bannerAlt}
          onInput={(event) => props.onChange('bannerAlt', event.currentTarget.value)}
        />
      </div>
      <Show when={props.errors?.bannerLink}>
        <span id="error-bannerLink" class="inline-error" role="alert">{props.errors?.bannerLink}</span>
      </Show>

      <Show when={source()}>
        <div class="crop-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="banner-crop-title">
          <div class="crop-modal-content">
            <h4 id="banner-crop-title">Ajustar banner</h4>
            <p class="section-hint">Arrastra la imagen y ajusta el zoom dentro del formato de firma.</p>
            <div class="banner-crop-frame" aria-label="Vista previa del recorte 5 a 1">
              <img
                src={source()!}
                alt="Vista previa del banner"
                style={imageStyle()}
                ref={cropImage}
                draggable="false"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
              />
            </div>
            <label class="crop-control" for="banner-zoom">Zoom</label>
            <input id="banner-zoom" type="range" min="1" max="3" step="0.01" value={zoom()} onInput={(event) => setZoom(Number(event.currentTarget.value))} />
            <div class="crop-actions">
              <button type="button" class="button-40" onClick={applyCrop}>Aplicar recorte</button>
              <button type="button" class="button-40 secondary" onClick={resetCropper}>Cancelar</button>
            </div>
          </div>
        </div>
      </Show>
    </div>
  );
}
