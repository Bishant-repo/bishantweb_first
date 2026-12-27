import { SITE_CONFIG } from '../data/portfolioData';

export interface CvCheckResult {
  available: boolean;
}

/**
 * Verifies that /assets/documents/Bishant-Prasad-Bidari-CV.pdf is present and is a real PDF
 * (preventing SPA fallback HTML from being downloaded as a broken .pdf file before upload).
 */
export async function handleCvDownload(): Promise<CvCheckResult> {
  try {
    const res = await fetch(SITE_CONFIG.cvPath, { method: 'HEAD' });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.toLowerCase().includes('pdf')) {
      const link = document.createElement('a');
      link.href = SITE_CONFIG.cvPath;
      link.download = SITE_CONFIG.cvFilename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return { available: true };
    }
    return { available: false };
  } catch {
    return { available: false };
  }
}
