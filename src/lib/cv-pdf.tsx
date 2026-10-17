'use client';

// Real PDF generation for CVs — same proven approach as certificates.
// Captures the live CV preview off-screen at full size and produces an A4 PDF
// that downloads reliably on mobile and desktop.

import html2canvas from 'html2canvas-pro';
import { jsPDF } from 'jspdf';
import React from 'react';
import { createRoot, Root } from 'react-dom/client';

/**
 * Downloads the CV preview node as a real PDF file.
 * Pass a render function that returns the CV document node at full width.
 */
export async function downloadCvPdf(
  renderNode: () => React.ReactNode,
  filename: string
): Promise<void> {
  const holder = document.createElement('div');
  holder.style.position = 'fixed';
  holder.style.left = '-12000px';
  holder.style.top = '0';
  holder.style.width = '820px';
  holder.style.background = '#ffffff';
  holder.style.zIndex = '-1';
  document.body.appendChild(holder);

  let root: Root | null = null;
  try {
    root = createRoot(holder);
    await new Promise<void>((resolve) => {
      root!.render(
        <div style={{ width: 794, padding: 0, background: '#ffffff' }} data-pdf-capture>
          {renderNode()}
        </div>
      );
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
    });

    // Settle time for fonts and images
    await new Promise((r) => setTimeout(r, 600));

    const captureTarget = holder.querySelector('[data-pdf-capture]') as HTMLElement;
    if (!captureTarget) throw new Error('Capture target not found');

    const canvas = await html2canvas(captureTarget, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      logging: false,
    });

    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const pageW = pdf.internal.pageSize.getWidth(); // 210mm
    const pageH = pdf.internal.pageSize.getHeight(); // 297mm

    const imgW = pageW;
    const imgH = (canvas.height / canvas.width) * pageW;

    // Multi-page support for long CVs
    let remainingHeight = imgH;
    let position = 0;
    const imgData = canvas.toDataURL('image/jpeg', 0.95);

    if (imgH <= pageH) {
      pdf.addImage(imgData, 'JPEG', 0, 0, imgW, imgH, undefined, 'FAST');
    } else {
      while (remainingHeight > 0) {
        if (position > 0) pdf.addPage();
        pdf.addImage(imgData, 'JPEG', 0, -position, imgW, imgH, undefined, 'FAST');
        remainingHeight -= pageH;
        position += pageH;
      }
    }

    pdf.save(filename);
  } finally {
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
