import { Show } from 'solid-js';

interface PreviewPanelProps {
  signatureHTML: string;
  error: string | null;
  isLoading: boolean;
  zoom: number;
  onZoomChange: (z: number) => void;
}

export function PreviewPanel(props: PreviewPanelProps) {
  return (
    <main class="main-area">
      <header class="main-area-header">
        <h2>Vista Previa</h2>
        <p>Los cambios se reflejan automáticamente mientras editas tu información</p>
      </header>

      <div class="preview-zoom" role="group" aria-label="Zoom de vista previa">
        {[1, 0.75, 0.5].map((z) => (
          <button type="button" class={`zoom-btn ${props.zoom === z ? 'active' : ''}`} onClick={() => props.onZoomChange(z)}>
            {Math.round(z * 100)}%
          </button>
        ))}
      </div>

      <section class={`preview-container ${!props.signatureHTML ? 'empty' : ''} ${props.isLoading ? 'loading' : ''}`} aria-label="Vista previa de la firma">
        <Show when={props.isLoading} fallback={
          <Show when={props.signatureHTML} fallback={
            <div class="preview-placeholder">
              <Show when={props.error}>
                <p class="inline-error" role="alert">{props.error}</p>
              </Show>
              <div class="preview-placeholder-icon" aria-hidden="true"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 7 10-7"/></svg></div>
              <p class="placeholder-title">Tu firma aparecerá aquí</p>
              <p class="placeholder-sub">Completa <strong>Nombre</strong> y <strong>Cargo</strong> para generar la vista previa en tiempo real.</p>
            </div>
          }>
            <div class="preview-signature-wrapper" style={`transform: scale(${props.zoom}); transform-origin: top center; transition: transform 0.2s ease;`}>
              <div class="signature-container" innerHTML={props.signatureHTML} />
            </div>
          </Show>
        }>
            <div class="spinner" role="status" aria-live="polite" aria-label="Cargando recursos..."></div>
        </Show>
      </section>
    </main>
  );
}


