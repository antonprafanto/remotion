// Render paket aset profil media sosial otomatis dari `src/brand/theme.ts` -> `out/sosmed/`
//   npm run sosmed
// Hasil: foto profil 1080x1080, banner YouTube 2560x1440 (+ JPG < 6 MB), sampul Facebook 1640x720,
// watermark YouTube 150x150, logotype transparan, dan pratinjau area aman di `out/sosmed/cek/`.

import {execFileSync} from 'node:child_process';
import {mkdirSync, statSync} from 'node:fs';
import path from 'node:path';
import {bundle} from '@remotion/bundler';
import {openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import {FF} from './lib/ffmpeg.mts';
import {hapusBundle, sapuTemp} from './lib/temp.mts';

const OUT = path.join('out', 'sosmed');
const CEK = path.join(OUT, 'cek');
mkdirSync(CEK, {recursive: true});

const STILLS: {id: string; file: string}[] = [
	{id: 'AvatarShort', file: 'foto-profil-singkat.png'},
	{id: 'AvatarPrefix', file: 'foto-profil-prefix.png'},
	{id: 'BannerYouTube', file: 'banner-youtube-2560x1440.png'},
	{id: 'CoverFacebook', file: 'sampul-facebook-1640x720.png'},
	{id: 'WatermarkYouTube', file: 'watermark-youtube-150.png'},
	{id: 'Wordmark', file: 'logo-transparan.png'},
	{id: 'CekAvatar', file: 'cek/foto-profil-ukuran.png'},
];

sapuTemp();
const serveUrl = await bundle({entryPoint: path.resolve('src/sosmed/index.ts')});
const browser = await openBrowser('chrome');
try {
	for (const s of STILLS) {
		const composition = await selectComposition({serveUrl, id: s.id, inputProps: {}, puppeteerInstance: browser});
		const output = path.join(OUT, s.file);
		await renderStill({composition, serveUrl, output, imageFormat: 'png', puppeteerInstance: browser});
		console.log(`${s.id.padEnd(18)} -> ${output} (${(statSync(output).size / 1024).toFixed(0)} KB)`);
	}
} finally {
	await browser.close({silent: true});
	hapusBundle(serveUrl);
}

const ff = (args: string[]) => execFileSync(FF, ['-v', 'error', '-y', ...args]);
ff(['-i', path.join(OUT, 'banner-youtube-2560x1440.png'), '-q:v', '2', path.join(OUT, 'banner-youtube-2560x1440.jpg')]);

// Pratinjau area aman banner YouTube (HP 1546x423 merah, tablet 1855x423 biru, desktop 2560x423 hijau)
ff([
	'-i', path.join(OUT, 'banner-youtube-2560x1440.png'),
	'-vf',
	[
		'drawbox=x=(iw-2560)/2:y=(ih-423)/2:w=2560:h=423:color=0x5BE37D@0.9:t=6',
		'drawbox=x=(iw-1855)/2:y=(ih-423)/2:w=1855:h=423:color=0x6BE7FF@0.9:t=6',
		'drawbox=x=(iw-1546)/2:y=(ih-423)/2:w=1546:h=423:color=0xFF5A4A@0.95:t=8',
		'scale=1280:-2',
	].join(','),
	'-frames:v', '1', path.join(CEK, 'banner-youtube-area-aman.png'),
]);

// Pratinjau potongan sampul Facebook (desktop hijau, HP merah, area foto profil biru)
ff([
	'-i', path.join(OUT, 'sampul-facebook-1640x720.png'),
	'-vf',
	[
		'drawbox=x=0:y=48:w=1640:h=624:color=0x5BE37D@0.9:t=6',
		'drawbox=x=240:y=0:w=1160:h=720:color=0xFF5A4A@0.95:t=6',
		'drawbox=x=40:y=520:w=330:h=330:color=0x6BE7FF@0.6:t=fill',
		'drawbox=x=562:y=374:w=516:h=346:color=0x6BE7FF@0.6:t=fill',
		'scale=1280:-2',
	].join(','),
	'-frames:v', '1', path.join(CEK, 'sampul-facebook-potongan.png'),
]);
console.log(`pratinjau audit: ${CEK}`);
