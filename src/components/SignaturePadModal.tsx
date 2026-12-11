import { useEffect, useRef, useState } from 'react';

type Point = { x: number; y: number };

function trimSignatureCanvas(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d');
  if (!context) return canvas.toDataURL('image/png');

  const { width, height } = canvas;
  const pixels = context.getImageData(0, 0, width, height).data;
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (pixels[(y * width + x) * 4 + 3] > 8) {
        minX = Math.min(minX, x);
        minY = Math.min(minY, y);
        maxX = Math.max(maxX, x);
        maxY = Math.max(maxY, y);
      }
    }
  }

  if (maxX < minX || maxY < minY) return canvas.toDataURL('image/png');

  const padding = 16;
  minX = Math.max(0, minX - padding);
  minY = Math.max(0, minY - padding);
  maxX = Math.min(width - 1, maxX + padding);
  maxY = Math.min(height - 1, maxY + padding);

  const trimmed = document.createElement('canvas');
  trimmed.width = maxX - minX + 1;
  trimmed.height = maxY - minY + 1;
  trimmed.getContext('2d')?.drawImage(
    canvas,
    minX,
    minY,
    trimmed.width,
    trimmed.height,
    0,
    0,
    trimmed.width,
    trimmed.height,
  );
  return trimmed.toDataURL('image/png');
}

export default function SignaturePadModal({
  initialImage,
  onSave,
  onClose,
}: {
  initialImage: string;
  onSave: (value: string) => void;
  onClose: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef<Point | null>(null);
  const [hasInk, setHasInk] = useState(Boolean(initialImage));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.lineWidth = 3.2;
    context.strokeStyle = '#111827';

    if (initialImage) {
      const image = new Image();
      image.onload = () => {
        context.clearRect(0, 0, canvas.width, canvas.height);
        const scale = Math.min(canvas.width / image.width, canvas.height / image.height);
        const width = image.width * scale;
        const height = image.height * scale;
        context.drawImage(image, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
      };
      image.src = initialImage;
    }
  }, [initialImage]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);

  const pointFromEvent = (event: React.PointerEvent<HTMLCanvasElement>): Point => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const drawTo = (point: Point) => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    const lastPoint = lastPointRef.current;
    if (!context || !lastPoint) return;
    context.beginPath();
    context.moveTo(lastPoint.x, lastPoint.y);
    context.lineTo(point.x, point.y);
    context.stroke();
    lastPointRef.current = point;
    setHasInk(true);
  };

  const clear = () => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (canvas && context) context.clearRect(0, 0, canvas.width, canvas.height);
    setHasInk(false);
  };

  return (
    <div className="signature-modal-backdrop no-print" role="presentation" onClick={onClose}>
      <div
        className="signature-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="signature-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="signature-modal-header">
          <div>
            <h2 id="signature-modal-title">Tandatangan Digital</h2>
            <p>Lukis tandatangan menggunakan tetikus atau skrin sentuh.</p>
          </div>
          <button type="button" className="modal-close-button" aria-label="Tutup" onClick={onClose}>
            ×
          </button>
        </div>
        <canvas
          ref={canvasRef}
          width={760}
          height={260}
          className="signature-canvas"
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            drawingRef.current = true;
            lastPointRef.current = pointFromEvent(event);
          }}
          onPointerMove={(event) => {
            if (drawingRef.current) drawTo(pointFromEvent(event));
          }}
          onPointerUp={() => {
            drawingRef.current = false;
            lastPointRef.current = null;
          }}
          onPointerCancel={() => {
            drawingRef.current = false;
            lastPointRef.current = null;
          }}
        />
        <div className="signature-modal-actions">
          <button type="button" className="secondary-button" onClick={clear}>
            Padam
          </button>
          <button
            type="button"
            className="secondary-button"
            onClick={() => {
              onSave('');
              onClose();
            }}
          >
            Buang Tandatangan
          </button>
          <button
            type="button"
            onClick={() => {
              const canvas = canvasRef.current;
              onSave(canvas && hasInk ? trimSignatureCanvas(canvas) : '');
              onClose();
            }}
          >
            Simpan Tandatangan
          </button>
        </div>
      </div>
    </div>
  );
}
