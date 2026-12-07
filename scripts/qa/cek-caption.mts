// Audit pemenggalan halaman caption sebelum render (memakai fungsi `buildPages` yang sama dengan Captions.tsx).
//   npm run cek-caption -- kertas-a4
//   npx tsx scripts/qa/cek-caption.mts kertas-a4 "(\\.\\.\\.|[.,?!])$"
// Berguna untuk mendeteksi frasa yang terpotong canggung (mis. "20 | tahun" atau "orang | tuamu")
// lalu merekatkannya di script.ts dengan markup tampilan `{20 tahun|dua puluh tahun}` + `npm run timeline -- <slug> --tulis`.

import {existsSync, readFileSync} from 'node:fs';
import {buildPages} from '../../src/components/Captions.tsx';
import type {Timeline} from '../../src/lib/timeline.ts';

const [slug, clausePattern] = process.argv.slice(2);
if (!slug) {
	console.error('Pakai: npm run cek-caption -- <slug> [regex-clauseEnd]');
	process.exit(1);
}

const timelinePath = `src/videos/${slug}/timeline.generated.json`;
if (!existsSync(timelinePath)) {
	console.error(`File tidak ditemukan: ${timelinePath}. Jalankan \`npm run estimate ${slug}\` atau \`npm run voice -- ${slug}\` dulu.`);
	process.exit(1);
}

const timeline = JSON.parse(readFileSync(timelinePath, 'utf8')) as Timeline;
const outroIdx = timeline.segments.findIndex((s) => s.id === 'outro');
const hidden = outroIdx >= 0 ? [outroIdx] : [];
const pages = buildPages(timeline.words, hidden, clausePattern ? new RegExp(clausePattern) : undefined);

const SATUAN = /^(mm|cm|m|km|kg|g|mg|ml|l|%|persen|detik|menit|jam|hari|minggu|bulan|tahun|ribu|juta|miliar|triliun|rupiah|derajat)$/i;
const warnings: string[] = [];

console.log(`== Halaman caption: ${slug} (${pages.length} halaman) ==`);
pages.forEach((p, idx) => {
	const text = p.tokens.map((w) => w.text).join(' ');
	const prev = pages[idx - 1];
	const firstWord = p.tokens[0]?.text ?? '';
	const prevLast = prev?.tokens[prev.tokens.length - 1]?.text ?? '';
	const flags: string[] = [];

	if (p.tokens.length === 1 && text.length <= 5) flags.push('1-kata-pendek');
	if (/^\d[\d.,]*$/.test(prevLast) && SATUAN.test(firstWord)) flags.push(`angka-satuan-terpisah("${prevLast} | ${firstWord}")`);
	if (text.length > 20) flags.push(`panjang=${text.length}`);

	const mark = flags.length ? `  ⚠ ${flags.join(', ')}` : '';
	if (flags.length) warnings.push(`${p.start.toFixed(2)}s: "${text}" (${flags.join(', ')})`);
	console.log(`${String(idx + 1).padStart(3)}  ${p.start.toFixed(2).padStart(6)}s  ${text.padEnd(24)}${mark}`);
});

console.log(
	warnings.length
		? `\n⚠ ${warnings.length} halaman perlu dicek (bisa direkatkan pakai markup {frasa utuh|ucapan} di script.ts).`
		: '\n✓ Semua pemenggalan halaman caption rapi.',
);
