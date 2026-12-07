import type {CSSProperties, FC, ReactNode} from 'react';
import {AbsoluteFill} from 'remotion';
import {fontFamily} from '../brand/fonts';
import {channel, colors} from '../brand/theme';

// Kerangka carousel turunan video (1 desain -> 2 format: IG 4:5 dan TikTok Photo Mode 9:16).
// - Kanvas RANCANG = 1080x1920 (sama dengan video), supaya rekaman, foto, dan framing dipakai ulang persis.
// - Isi slide (teks) ditulis di koordinat KARTU 1080x1350 = pita tengah y 285..1635.
// - IG 4:5 (1080x1350) memotong tepat di pita tersebut; TikTok Photo Mode (1080x1920) memakai kanvas penuh
//   dengan pudar navy di atas & bawah agar tidak tertutup bilah UI dan caption aplikasi.

export type Fmt = 'ig' | 'tiktok';
export type CarouselProps = {slide: number; fmt: Fmt};

export const BAND = 285;
export const CARD_W = 1080;
export const CARD_H = 1350;
export const NAVY = '#0A1022';
export const INK = colors.ink;
export const MUTED = 'rgba(244,241,234,0.74)';
export const SHADOW = '0 1px 3px rgba(0,0,0,0.6), 0 6px 26px rgba(0,0,0,0.6)';
/** Margin kiri-kanan kartu; sisi kanan dijaga agar bebas dari kolom tombol TikTok (x > 960). */
export const MX = 64;

export const CarouselFrame: FC<{fmt: Fmt; bg?: ReactNode; children: ReactNode}> = ({fmt, bg, children}) => (
	<AbsoluteFill style={{fontFamily, color: INK, background: NAVY, overflow: 'hidden'}}>
		<div style={{position: 'absolute', left: 0, top: fmt === 'ig' ? -BAND : 0, width: 1080, height: 1920}}>
			{bg}
			{fmt === 'tiktok' ? (
				<AbsoluteFill
					style={{
						background: `linear-gradient(180deg, ${NAVY} 0%, ${NAVY} 7%, rgba(10,16,34,0.55) 12%, rgba(10,16,34,0) 15%, rgba(10,16,34,0) 85%, rgba(10,16,34,0.6) 88.5%, ${NAVY} 93%, ${NAVY} 100%)`,
					}}
				/>
			) : null}
			<div style={{position: 'absolute', left: 0, top: BAND, width: CARD_W, height: CARD_H}}>{children}</div>
		</div>
	</AbsoluteFill>
);

export const NavyGrid: FC<{spot?: [number, number]}> = ({spot = [50, 45]}) => (
	<AbsoluteFill style={{background: NAVY}}>
		<AbsoluteFill style={{background: `radial-gradient(ellipse at ${spot[0]}% ${spot[1]}%, #16204A 0%, ${NAVY} 62%)`}} />
		<AbsoluteFill
			style={{
				backgroundImage: 'linear-gradient(rgba(143,153,189,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(143,153,189,0.09) 1px, transparent 1px)',
				backgroundSize: '64px 64px',
				maskImage: `radial-gradient(ellipse at ${spot[0]}% ${spot[1]}%, black 0%, rgba(0,0,0,0.55) 45%, transparent 85%)`,
				WebkitMaskImage: `radial-gradient(ellipse at ${spot[0]}% ${spot[1]}%, black 0%, rgba(0,0,0,0.55) 45%, transparent 85%)`,
			}}
		/>
	</AbsoluteFill>
);

/** Kepala slide: handle dari `src/brand/theme.ts` + nomor slide. Taruh kiri atas agar bebas penghitung kanan atas IG. */
export const Header: FC<{n: number; total: number}> = ({n, total}) => {
	const prefix = channel.name.slice(0, channel.highlightPrefix);
	const rest = channel.name.slice(channel.highlightPrefix);
	return (
		<div style={{position: 'absolute', left: MX, top: 38, display: 'flex', alignItems: 'baseline', gap: 14, fontSize: 30, fontWeight: 800, letterSpacing: '-0.01em', textShadow: SHADOW}}>
			<span>
				<span style={{opacity: 0.8}}>@</span>
				<span style={{color: colors.aha}}>{prefix}</span>
				<span>{rest}</span>
			</span>
			<span style={{fontWeight: 700, color: MUTED}}>
				· {n}/{total}
			</span>
		</div>
	);
};

/** Baris sumber di kaki slide (min. 26 px). TikTok dinaikkan agar aman dari nama akun & caption bawah. */
export const Footer: FC<{fmt: Fmt; children: ReactNode; style?: CSSProperties}> = ({fmt, children, style}) => (
	<div style={{position: 'absolute', left: MX, right: MX + 20, bottom: fmt === 'tiktok' ? 92 : 40, fontSize: 27, fontWeight: 700, lineHeight: 1.3, color: MUTED, textShadow: SHADOW, ...style}}>{children}</div>
);

/** Tag editorial solid untuk judul atau kategori slide carousel. */
export const SlideTag: FC<{color?: string; children: ReactNode; style?: CSSProperties}> = ({color = colors.aha, children, style}) => (
	<span
		style={{
			display: 'inline-block',
			padding: '7px 14px 6px',
			borderRadius: 6,
			background: color,
			color: '#0A0D14',
			fontSize: 26,
			fontWeight: 800,
			letterSpacing: '0.1em',
			lineHeight: 1.1,
			...style,
		}}
	>
		{children}
	</span>
);
