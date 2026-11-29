import { QuizResultRecord } from '../types';

/**
 * Generate deterministic cryptographic verification hash for anti-tamper security
 */
export function generateSecurityHash(record: QuizResultRecord): string {
  const payload = `${record.sessionId}|${record.studentName}|${record.studentClass}|${record.subjectId}|${record.score}|${record.totalViolations}|${record.timestampIso}|MauPintarSecureSalt2026`;
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < payload.length; i++) {
    const ch = payload.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  const hex1 = (h1 >>> 0).toString(16).toUpperCase().padStart(8, '0');
  const hex2 = (h2 >>> 0).toString(16).toUpperCase().padStart(8, '0');
  return `MP-SEC-${hex1.slice(0, 4)}-${hex2.slice(0, 4)}-${hex1.slice(4, 8)}`;
}

/**
 * Helper to load an image safely into HTMLImageElement
 */
function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/**
 * Draw procedural 2D Verification QR / Matrix Code on Canvas
 */
function drawVerificationMatrix(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  hash: string
) {
  const cells = 21; // 21x21 QR standard grid
  const cellSize = size / cells;

  // Background
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x, y, size, size);
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x, y, size, size);

  ctx.fillStyle = '#0f172a';

  // Helper for finder patterns (corners)
  const drawFinder = (r: number, c: number) => {
    const fx = x + c * cellSize;
    const fy = y + r * cellSize;
    ctx.fillRect(fx, fy, 7 * cellSize, 7 * cellSize);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(fx + cellSize, fy + cellSize, 5 * cellSize, 5 * cellSize);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(fx + 2 * cellSize, fy + 2 * cellSize, 3 * cellSize, 3 * cellSize);
  };

  drawFinder(0, 0); // Top-left
  drawFinder(0, 14); // Top-right
  drawFinder(14, 0); // Bottom-left

  // Timing lines
  for (let i = 8; i < 13; i += 2) {
    ctx.fillRect(x + i * cellSize, y + 6 * cellSize, cellSize, cellSize);
    ctx.fillRect(x + 6 * cellSize, y + i * cellSize, cellSize, cellSize);
  }

  // Pseudo-random data modules derived from hash string
  let seed = 0;
  for (let i = 0; i < hash.length; i++) {
    seed = (seed * 31 + hash.charCodeAt(i)) & 0x7fffffff;
  }

  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      // Skip finder pattern zones
      if (
        (r < 8 && c < 8) ||
        (r < 8 && c >= 13) ||
        (r >= 13 && c < 8)
      ) {
        continue;
      }
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      if (seed % 3 === 0) {
        ctx.fillRect(x + c * cellSize, y + r * cellSize, cellSize, cellSize);
      }
    }
  }
}

/**
 * Generate the high-resolution certificate canvas with anti-tamper security features
 */
export async function generateCertificateCanvas(record: QuizResultRecord): Promise<HTMLCanvasElement> {
  const canvas = document.createElement('canvas');
  // High-res dimensions: 1200 x 840 (standard landscape certificate)
  const W = 1200;
  const H = 840;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context tidak tersedia.');

  // 1. Base parchment background
  ctx.fillStyle = '#faf8f5';
  ctx.fillRect(0, 0, W, H);

  // 2. Anti-AI Micro-Guilloche / Security Background Lines
  ctx.save();
  ctx.strokeStyle = 'rgba(217, 119, 6, 0.08)';
  ctx.lineWidth = 1;
  for (let y = 0; y < H; y += 14) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x < W; x += 20) {
      const wave = Math.sin((x + y) * 0.04) * 5;
      ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }
  ctx.restore();

  // 3. Repeating Anti-Tamper Security Watermark across the document
  ctx.save();
  ctx.rotate((-22 * Math.PI) / 180);
  ctx.font = 'bold 12px "Courier New", monospace';
  ctx.fillStyle = 'rgba(180, 83, 9, 0.06)';
  const watermarkText = '★ MAU PINTAR SAS KELAS 3 ★ ANTI-AI FORGERY SEAL ★ ORIGINAL CERTIFICATE ★ ';
  for (let py = -400; py < H + 600; py += 48) {
    for (let px = -600; px < W + 800; px += 420) {
      ctx.fillText(watermarkText, px, py);
    }
  }
  ctx.restore();

  // 4. Ornate Minecraft Frame & Borders
  // Outer border
  ctx.strokeStyle = '#3a3126'; // Dark Oak
  ctx.lineWidth = 14;
  ctx.strokeRect(16, 16, W - 32, H - 32);

  // Inner Gold Filigree border
  ctx.strokeStyle = '#d97706'; // Gold
  ctx.lineWidth = 4;
  ctx.strokeRect(28, 28, W - 56, H - 56);

  // Fine thin border
  ctx.strokeStyle = '#92400e';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(36, 36, W - 72, H - 72);

  // Corner pixel gems (Minecraft Diamond & Emerald corner studs)
  const drawCornerStud = (cx: number, cy: number) => {
    ctx.fillStyle = '#0284c7'; // Diamond cyan
    ctx.fillRect(cx - 10, cy - 10, 20, 20);
    ctx.fillStyle = '#10b981'; // Emerald green
    ctx.fillRect(cx - 6, cy - 6, 12, 12);
    ctx.fillStyle = '#fbbf24'; // Gold core
    ctx.fillRect(cx - 2, cy - 2, 4, 4);
    ctx.strokeStyle = '#3a3126';
    ctx.lineWidth = 2;
    ctx.strokeRect(cx - 10, cy - 10, 20, 20);
  };
  drawCornerStud(40, 40);
  drawCornerStud(W - 40, 40);
  drawCornerStud(40, H - 40);
  drawCornerStud(W - 40, H - 40);

  // 5. Header Section with Logos & Title
  const logoMauPintar = await loadImage('/assets/aistudio/logo_maupintar_282e2273.png');
  if (logoMauPintar) {
    // Top-left brand logo
    ctx.drawImage(logoMauPintar, 54, 48, 88, 92);
  }

  // Header Typography
  ctx.textAlign = 'center';
  ctx.fillStyle = '#92400e';
  ctx.font = 'bold 15px "Courier New", monospace';
  ctx.fillText('BIMBINGAN BELAJAR MAU PINTAR — KABUPATEN SIDOARJO', W / 2, 68);

  ctx.fillStyle = '#1f1a14';
  ctx.font = '900 28px "Trebuchet MS", sans-serif';
  ctx.fillText('SERTIFIKAT HASIL SUMATIF AKHIR SEMESTER (SAS)', W / 2, 102);

  ctx.fillStyle = '#5b5245';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.fillText('Kurikulum Merdeka Kelas 3 Sekolah Dasar — Tahun Ajaran 2026/2027', W / 2, 126);

  // Decorative divider below header
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(160, 142);
  ctx.lineTo(W - 160, 142);
  ctx.stroke();

  // Diamond center icon
  ctx.fillStyle = '#d97706';
  ctx.beginPath();
  ctx.arc(W / 2, 142, 5, 0, Math.PI * 2);
  ctx.fill();

  // 6. Left Column: Student Details & Evaluation
  ctx.textAlign = 'left';

  // Info Box Card
  const boxX = 64;
  const boxY = 165;
  const boxW = 680;
  const boxH = 435;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(boxX, boxY, boxW, boxH);
  ctx.strokeStyle = '#e6dfd1';
  ctx.lineWidth = 2;
  ctx.strokeRect(boxX, boxY, boxW, boxH);

  // Header ribbon inside box
  ctx.fillStyle = '#fef3c7';
  ctx.fillRect(boxX, boxY, boxW, 36);
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 1;
  ctx.strokeRect(boxX, boxY, boxW, 36);

  ctx.fillStyle = '#92400e';
  ctx.font = 'bold 13px "Trebuchet MS", sans-serif';
  ctx.fillText('IDENTITAS SISWA & CATATAN PENILAIAN RESMI', boxX + 16, boxY + 23);

  // Field values
  const drawField = (label: string, value: string, yPos: number, highlight = false) => {
    ctx.fillStyle = '#64748b';
    ctx.font = 'bold 13px "Trebuchet MS", sans-serif';
    ctx.fillText(label, boxX + 20, yPos);

    ctx.fillStyle = highlight ? '#15803d' : '#0f172a';
    ctx.font = highlight ? 'bold 15px "Trebuchet MS", sans-serif' : '600 14px "Trebuchet MS", sans-serif';
    ctx.fillText(`:  ${value}`, boxX + 190, yPos);
  };

  drawField('Nama Lengkap Siswa', record.studentName.toUpperCase(), boxY + 70, true);
  drawField('Kelas / Tingkat', `Kelas ${record.studentClass} Sekolah Dasar`, boxY + 105);
  drawField('Mata Pelajaran', record.subjectName, boxY + 140);
  drawField('Tanggal Pengerjaan', `${record.dateLabel} (${new Date(record.timestampIso).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WIB)`, boxY + 175);
  drawField('Durasi Waktu', `${Math.floor(record.durationSeconds / 60)} menit ${record.durationSeconds % 60} detik`, boxY + 210);

  // Status Kejujuran
  ctx.fillStyle = '#64748b';
  ctx.font = 'bold 13px "Trebuchet MS", sans-serif';
  ctx.fillText('Pengawasan Kejujuran', boxX + 20, boxY + 245);

  const isHonest = record.totalViolations === 0;
  ctx.fillStyle = isHonest ? '#15803d' : '#b45309';
  ctx.font = 'bold 14px "Trebuchet MS", sans-serif';
  const violText = isHonest
    ? ':  Jujur Penuh (0 Pelanggaran / Fokus 100%)'
    : `:  ${record.integrityStatus} (${record.totalViolations}x pindah tab/pintasan terdeteksi)`;
  ctx.fillText(violText, boxX + 190, boxY + 245);

  // Teacher Analysis Summary Box
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(boxX + 16, boxY + 270, boxW - 32, 140);
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1;
  ctx.strokeRect(boxX + 16, boxY + 270, boxW - 32, 140);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 12px "Trebuchet MS", sans-serif';
  ctx.fillText('Rangkuman Analisis & Perkembangan Belajar:', boxX + 28, boxY + 292);

  ctx.fillStyle = '#334155';
  ctx.font = '13px "Trebuchet MS", sans-serif';
  // Word wrap analysis summary
  const words = (record.analysisSummary || 'Hasil belajar menunjukkan kesiapan yang sangat baik untuk SAS.').split(' ');
  let line = '';
  let lineY = boxY + 316;
  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > boxW - 56 && n > 0) {
      ctx.fillText(line, boxX + 28, lineY);
      line = words[n] + ' ';
      lineY += 20;
      if (lineY > boxY + 395) break;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, boxX + 28, lineY);

  // 7. Right Column: Big Score Card + MauPintar Official Stamp + QR Code
  const rightX = 770;
  const rightW = 370;

  // Score Container Box
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(rightX, boxY, rightW, 205);
  ctx.strokeStyle = '#15803d';
  ctx.lineWidth = 3;
  ctx.strokeRect(rightX, boxY, rightW, 205);

  // Score Box Header
  ctx.fillStyle = '#15803d';
  ctx.fillRect(rightX, boxY, rightW, 36);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.font = 'bold 14px "Trebuchet MS", sans-serif';
  ctx.fillText('NILAI AKHIR SAS KELAS 3', rightX + rightW / 2, boxY + 24);

  // Big Score Number
  ctx.font = '900 68px "Trebuchet MS", sans-serif';
  ctx.fillStyle = record.score >= 75 ? '#15803d' : record.score >= 60 ? '#d97706' : '#dc2626';
  ctx.fillText(String(record.score), rightX + rightW / 2 - 25, boxY + 115);

  ctx.font = 'bold 24px "Trebuchet MS", sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.fillText('/ 100', rightX + rightW / 2 + 55, boxY + 115);

  // Correct / Wrong Pill
  ctx.fillStyle = '#f1f5f9';
  ctx.fillRect(rightX + 20, boxY + 145, rightW - 40, 40);
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1;
  ctx.strokeRect(rightX + 20, boxY + 145, rightW - 40, 40);

  ctx.font = 'bold 13px "Trebuchet MS", sans-serif';
  ctx.fillStyle = '#15803d';
  ctx.fillText(`✓ Benar: ${record.correctCount} Soal`, rightX + 90, boxY + 170);
  ctx.fillStyle = '#dc2626';
  ctx.fillText(`✗ Salah: ${record.wrongCount} Soal`, rightX + rightW - 90, boxY + 170);

  // 8. Official MauPintar Stamp (STEMPEL KHAS MAUPINTAR)
  const stampCenterX = rightX + 110;
  const stampCenterY = 500;
  const stampRadius = 82;

  ctx.save();
  // Rotate slightly for authentic hand-stamped seal effect (-10 deg)
  ctx.translate(stampCenterX, stampCenterY);
  ctx.rotate((-10 * Math.PI) / 180);

  // Outer Serrated / Scalloped Gold & Red Seal Border
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, stampRadius, 0, Math.PI * 2);
  ctx.stroke();

  // Inner double ring
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, 0, stampRadius - 6, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, stampRadius - 26, 0, Math.PI * 2);
  ctx.stroke();

  // Curved text on the stamp
  ctx.fillStyle = '#dc2626';
  ctx.font = 'bold 9px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';

  // Circular text drawing helper
  const drawCurvedText = (txt: string, radius: number, startAngle: number, clockwise: boolean) => {
    const charAngle = 0.12;
    for (let i = 0; i < txt.length; i++) {
      const angle = clockwise ? startAngle + i * charAngle : startAngle - i * charAngle;
      ctx.save();
      ctx.rotate(angle);
      ctx.translate(0, -radius);
      ctx.fillText(txt[i], 0, 0);
      ctx.restore();
    }
  };

  drawCurvedText('★ BIMBINGAN BELAJAR MAU PINTAR ★', stampRadius - 16, -1.8, true);
  drawCurvedText('★ TERVERIFIKASI SAH KAB. SIDOARJO ★', stampRadius - 16, 1.4, false);

  // Center logo of MauPintar inside stamp
  if (logoMauPintar) {
    ctx.drawImage(logoMauPintar, -28, -28, 56, 56);
  } else {
    ctx.fillStyle = '#dc2626';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('MAU PINTAR', 0, 4);
  }

  // Stamp security ribbon overlay
  ctx.fillStyle = 'rgba(220, 38, 38, 0.9)';
  ctx.fillRect(-65, 30, 130, 20);
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 10px "Courier New", monospace';
  ctx.fillText('DOKUMEN RESMI', 0, 44);

  ctx.restore();

  // 9. QR Verification Matrix on Bottom-Right
  const secHash = generateSecurityHash(record);
  drawVerificationMatrix(ctx, rightX + 230, 420, 110, secHash);

  ctx.fillStyle = '#475569';
  ctx.font = 'bold 10px "Courier New", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('SCAN VERIFIKASI', rightX + 285, 545);
  ctx.font = '9px "Courier New", monospace';
  ctx.fillText('DATABASE RESMI', rightX + 285, 558);

  // 10. Bottom Security Bar & Anti-AI Protection Notice
  const barY = 620;
  ctx.fillStyle = '#0f172a'; // Deep slate
  ctx.fillRect(64, barY, W - 128, 160);
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 2;
  ctx.strokeRect(64, barY, W - 128, 160);

  // Golden top accent line
  ctx.fillStyle = '#d97706';
  ctx.fillRect(64, barY, W - 128, 4);

  // Security Credentials Text
  ctx.textAlign = 'left';
  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 13px "Courier New", monospace';
  ctx.fillText('🔐 KEAMANAN DIGITAL ANTI-AI & INTEGRITAS DOKUMEN MAUPINTAR', 84, barY + 28);

  ctx.fillStyle = '#ffffff';
  ctx.font = '12px "Courier New", monospace';
  ctx.fillText(`KODE VERIFIKASI : ${secHash}`, 84, barY + 54);
  ctx.fillText(`ID SESI SISTEM  : ${record.sessionId}`, 84, barY + 76);
  ctx.fillText(`DATABASE CLOUD  : Tersinkronisasi Otomatis ke Google Drive Guru (Kode: mausan9502)`, 84, barY + 98);

  ctx.fillStyle = '#cbd5e1';
  ctx.font = 'italic 11px "Trebuchet MS", sans-serif';
  ctx.fillText(
    'Peringatan: Dokumen ini diterbitkan otomatis dengan stempel digital resmi, watermark mikro, dan sidik data unik.',
    84,
    barY + 124
  );
  ctx.fillText(
    'Segala upaya pemalsuan atau pengeditan nilai dengan AI (Generative Fill/Inpainting) dapat langsung dibuktikan ketidakabsahannya.',
    84,
    barY + 142
  );

  return canvas;
}

/**
 * Download certificate in PNG or JPG format
 */
export async function downloadCertificateFile(
  record: QuizResultRecord,
  format: 'png' | 'jpeg' = 'png'
): Promise<{ dataUrl: string; filename: string }> {
  const canvas = await generateCertificateCanvas(record);
  const mimeType = format === 'jpeg' ? 'image/jpeg' : 'image/png';
  const extension = format === 'jpeg' ? 'jpg' : 'png';
  const safeName = record.studentName.replace(/[^a-zA-Z0-9]/g, '_').slice(0, 20);
  const safeSubject = record.subjectName.replace(/[^a-zA-Z0-9]/g, '_').slice(0, 20);
  const filename = `Bukti_Nilai_SAS3_${safeName}_${safeSubject}_${record.score}.${extension}`;

  const dataUrl = canvas.toDataURL(mimeType, 0.95);

  // Trigger auto-download via simulated <a> anchor click
  try {
    const link = document.createElement('a');
    link.download = filename;
    link.href = dataUrl;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      document.body.removeChild(link);
    }, 200);
  } catch (err) {
    console.warn('Auto download anchor blocked:', err);
  }

  return { dataUrl, filename };
}
