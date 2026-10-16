'use client';

// Real PDF generation for certificates (IBM SkillsBuild style).
// Renders the certificate off-screen at full size, captures it with html2canvas,
// and produces a landscape A4 PDF that downloads reliably on mobile and desktop.

import html2canvas from 'html2canvas-pro';
import { jsPDF } from 'jspdf';
import React from 'react';
import { createRoot, Root } from 'react-dom/client';

/**
 * Downloads a certificate as a real PDF file.
 * Works on mobile (saves to Downloads) and desktop.
 */
export async function downloadCertificatePdf(
  certNode: React.ReactNode,
  filename: string
): Promise<void> {
  // 1. Mount an off-screen, unscaled copy of the certificate
  const holder = document.createElement('div');
  holder.style.position = 'fixed';
  holder.style.left = '-12000px';
  holder.style.top = '0';
  holder.style.width = '1129px'; // 1100 + padding
  holder.style.background = '#ffffff';
  holder.style.zIndex = '-1';
  document.body.appendChild(holder);

  let root: Root | null = null;
  try {
    root = createRoot(holder);
    await new Promise<void>((resolve) => {
      root!.render(
        <div style={{ width: 1100, padding: 0, background: '#faf9f5' }} data-pdf-capture>
          {certNode}
        </div>
      );
      // Wait two frames for images/layout to settle
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
    });

    // Extra settle time for QR code + images
    await new Promise((r) => setTimeout(r, 600));

    const captureTarget = holder.querySelector('[data-pdf-capture]') as HTMLElement;
    if (!captureTarget) throw new Error('Capture target not found');

    // 2. Capture at full resolution
    const canvas = await html2canvas(captureTarget, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#faf9f5',
      logging: false,
    });

    // 3. Build landscape A4 PDF
    const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    const pageW = pdf.internal.pageSize.getWidth(); // 297mm
    const pageH = pdf.internal.pageSize.getHeight(); // 210mm

    const imgW = pageW;
    const imgH = (canvas.height / canvas.width) * pageW;

    // Center vertically if shorter than the page
    const y = imgH < pageH ? (pageH - imgH) / 2 : 0;

    pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', 0, y, imgW, Math.min(imgH, pageH), undefined, 'FAST');
    pdf.save(filename);
  } finally {
    // 4. Cleanup
    if (root) {
      setTimeout(() => {
        try { root?.unmount(); } catch { /* noop */ }
        holder.remove();
      }, 100);
    } else {
      holder.remove();
    }
  }
}
