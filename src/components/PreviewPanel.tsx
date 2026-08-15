import { Show } from 'solid-js';

interface PreviewPanelProps {
  signatureHTML: string;
  error: string | null;
  isLoading: boolean;
}

export function PreviewPanel(props: PreviewPanelProps) {
  return (
    <main class="main-area">
      <header class="main-area-header">
        <h2>Vista Previa</h2>
        <p>Los cambios se reflejan automáticamente mientras editas tu información</p>
      </header>

      <section class={`preview-container ${!props.signatureHTML ? 'empty' : ''} ${props.isLoading ? 'loading' : ''}`}>
        <Show when={props.isLoading} fallback={
          <Show when={props.signatureHTML} fallback={
            <div class="preview-placeholder">
              <Show when={props.error}>
                <p class="inline-error" role="alert">{props.error}</p>
              </Show>
              <div class="preview-placeholder-icon">✉️</div>
              <p>Ingresa tu <strong>Nombre</strong> y <strong>Cargo</strong> para visualizar tu firma</p>
            </div>
          }>
            <div class="preview-signature-wrapper">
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
