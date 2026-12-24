import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Loader2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { PDFDocumentProxy } from 'pdfjs-dist';
import type { TranslationDict } from '../lib/i18n';
import { triggerBlobDownload } from '../lib/utils';

interface PdfReaderModalProps {
  open: boolean;
  title: string;
  fileName: string;
  blob: Blob | null;
  missingFile?: boolean;
  onClose: () => void;
  t: TranslationDict;
}

export const PdfReaderModal: React.FC<PdfReaderModalProps> = ({
  open,
  title,
  fileName,
  blob,
  missingFile = false,
  onClose,
  t,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const loadingTaskRef = useRef<{ destroy: () => Promise<void> } | null>(null);
  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [pageNum, setPageNum] = useState(1);
  const [numPages, setNumPages] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) {
      if (loadingTaskRef.current) {
        void loadingTaskRef.current.destroy();
        loadingTaskRef.current = null;
      }
      setPdfDoc(null);
      setPageNum(1);
      setNumPages(0);
      setZoom(1);
      setError('');
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !blob || missingFile) return;
    let cancelled = false;
    let activeTask: { destroy: () => Promise<void> } | null = null;

    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const pdfjs = await import('pdfjs-dist');
        pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
        const data = new Uint8Array(await blob.arrayBuffer());
        const task = pdfjs.getDocument({ data });
        activeTask = task;
        loadingTaskRef.current = task;
        const loadedDoc = await task.promise;
        if (cancelled) {
          void task.destroy();
          return;
        }
        setPdfDoc(loadedDoc);
        setNumPages(loadedDoc.numPages);
        setPageNum(1);
      } catch {
        if (!cancelled) setError(t.library.pdfError);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void load();
    return () => {
      cancelled = true;
      if (activeTask) {
        void activeTask.destroy();
        if (loadingTaskRef.current === activeTask) {
          loadingTaskRef.current = null;
        }
      }
    };
  }, [open, blob, missingFile, t.library.pdfError]);

  useEffect(() => {
    if (!open || !pdfDoc || !canvasRef.current || !containerRef.current) return;
    let cancelled = false;
    let renderTask: { cancel: () => void; promise: Promise<void> } | null = null;

    const renderPage = async () => {
      try {
        const page = await pdfDoc.getPage(pageNum);
        if (cancelled || !canvasRef.current || !containerRef.current) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const availWidth = Math.max(280, containerRef.current.clientWidth - 24);
        const fitScale = Math.min(1.6, availWidth / baseViewport.width);
        const scale = fitScale * zoom;
        const viewport = page.getViewport({ scale });

        const canvas = canvasRef.current;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, viewport.width, viewport.height);

        renderTask = page.render({
          canvasContext: ctx,
          canvas,
          viewport,
        });
        await renderTask.promise;
      } catch (err) {
        const name = err instanceof Error ? err.name : '';
        if (!cancelled && name !== 'RenderingCancelledException') {
          setError(t.library.pdfError);
        }
      }
    };

    void renderPage();
    return () => {
      cancelled = true;
      if (renderTask) renderTask.cancel();
    };
  }, [open, pdfDoc, pageNum, zoom, t.library.pdfError]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#0A1411] text-[#EDF4F0] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      {/* Top Reader Toolbar */}
      <div className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-[#1E352D] bg-[#11201B] px-3 sm:px-5">
        <div className="min-w-0">
          <h2 className="truncate font-display text-sm font-semibold sm:text-base">{title}</h2>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          {blob && (
            <button
              type="button"
              onClick={() => triggerBlobDownload(blob, fileName || 'document.pdf')}
              aria-label={t.common.download}
              className="flex h-10 w-10 items-center justify-center rounded-xl text-[#A9C0B6] transition-colors hover:bg-[#182C25] hover:text-white cursor-pointer"
            >
              <Download className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-[#A9C0B6] transition-colors hover:bg-[#182C25] hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Canvas Viewport */}
      <div
        ref={containerRef}
        className="flex flex-1 items-start justify-center overflow-auto bg-[#0D1A16] p-3 sm:p-6"
      >
        {missingFile ? (
          <div className="my-auto max-w-sm rounded-2xl border border-[#223B32] bg-[#11201B] p-6 text-center text-sm text-[#A9C0B6]">
            {t.library.missingPdfFile}
          </div>
        ) : loading ? (
          <div className="my-auto flex flex-col items-center gap-3 text-sm text-[#A9C0B6]">
            <Loader2 className="h-7 w-7 animate-spin text-[#34D399]" />
            <span>{t.library.pdfLoading}</span>
          </div>
        ) : error ? (
          <div className="my-auto max-w-sm rounded-2xl border border-[#223B32] bg-[#11201B] p-6 text-center text-sm text-[#FB7185]">
            {error}
          </div>
        ) : (
          <canvas
            ref={canvasRef}
            className="rounded-lg bg-white shadow-2xl"
          />
        )}
      </div>

      {/* Bottom Pagination & Zoom Bar */}
      {numPages > 0 && !error && !missingFile && (
        <div
          className="flex h-14 shrink-0 items-center justify-between gap-3 border-t border-[#1E352D] bg-[#11201B] px-3 pb-safe sm:justify-center sm:gap-8 sm:px-5"
          dir="ltr"
        >
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={pageNum <= 1}
              onClick={() => setPageNum((p) => Math.max(1, p - 1))}
              aria-label={t.library.prevPage}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#182C25] text-white transition-colors hover:bg-[#223B32] disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="min-w-[88px] text-center text-xs font-semibold tabular-nums text-[#EDF4F0]">
              {t.library.pageOf} {pageNum} / {numPages}
            </span>
            <button
              type="button"
              disabled={pageNum >= numPages}
              onClick={() => setPageNum((p) => Math.min(numPages, p + 1))}
              aria-label={t.library.nextPage}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#182C25] text-white transition-colors hover:bg-[#223B32] disabled:opacity-40 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={zoom <= 0.6}
              onClick={() => setZoom((z) => Math.max(0.6, Math.round((z - 0.2) * 10) / 10))}
              aria-label={t.library.zoomOut}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#182C25] text-white transition-colors hover:bg-[#223B32] disabled:opacity-40 cursor-pointer"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="min-w-[46px] text-center text-xs font-semibold tabular-nums text-[#A9C0B6]">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              disabled={zoom >= 2.2}
              onClick={() => setZoom((z) => Math.min(2.2, Math.round((z + 0.2) * 10) / 10))}
              aria-label={t.library.zoomIn}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#182C25] text-white transition-colors hover:bg-[#223B32] disabled:opacity-40 cursor-pointer"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
