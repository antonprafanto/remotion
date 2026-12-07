import type {CSSProperties, FC} from 'react';
import {AbsoluteFill} from 'remotion';
import {fontFamily} from '../brand/fonts';
import {channel, colors} from '../brand/theme';

// Aset profil media sosial otomatis mengikuti identitas di `src/brand/theme.ts`.
// Gaya visual selaras dengan video: Plus Jakarta Sans 800, latar biru malam editorial, tanpa glow/AI slop.

const BG = '#0A1022';

const Backdrop: FC<{grid?: number; spot?: [number, number]}> = ({grid = 64, spot = [50, 45]}) => (
	<AbsoluteFill style={{background: BG}}>
		<AbsoluteFill style={{background: `radial-gradient(ellipse at ${spot[0]}% ${spot[1]}%, #16204A 0%, ${BG} 62%)`}} />
		<AbsoluteFill
			style={{
				backgroundImage: 'linear-gradient(rgba(143,153,189,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(143,153,189,0.09) 1px, transparent 1px)',
				backgroundSize: `${grid}px ${grid}px`,
				backgroundPosition: 'center center',
				maskImage: `radial-gradient(ellipse at ${spot[0]}% ${spot[1]}%, black 0%, rgba(0,0,0,0.55) 45%, transparent 85%)`,
				WebkitMaskImage: `radial-gradient(ellipse at ${spot[0]}% ${spot[1]}%, black 0%, rgba(0,0,0,0.55) 45%, transparent 85%)`,
			}}
		/>
	</AbsoluteFill>
);

export const Wordmark: FC<{size: number; style?: CSSProperties}> = ({size, style}) => {
	const prefix = channel.name.slice(0, channel.highlightPrefix);
	const rest = channel.name.slice(channel.highlightPrefix);
	return (
		<div style={{fontFamily, fontSize: size, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1, whiteSpace: 'nowrap', ...style}}>
			<span style={{color: colors.aha}}>{prefix}</span>
			<span style={{color: colors.ink}}>{rest}</span>
		</div>
	);
};

/** Monogram singkat (2 huruf awal + 3 titik) agar tetap tajam saat dipotong bulat 40 px di kolom komentar. */
const ShortMark: FC<{size: number; dots?: string}> = ({size, dots = colors.ink}) => {
	const shortText = channel.name.slice(0, Math.min(2, channel.name.length));
	const d = size * 0.13;
	return (
		<div style={{display: 'flex', alignItems: 'baseline', fontFamily, fontWeight: 800, fontSize: size, letterSpacing: '-0.055em', lineHeight: 1, color: colors.aha}}>
			<span>{shortText}</span>
			<span style={{display: 'inline-flex', gap: d * 0.62, marginLeft: size * 0.06, transform: `translateY(${-d * 0.05}px)`}}>
				{[0, 1, 2].map((i) => (
					<span key={i} style={{width: d, height: d, borderRadius: '50%', background: dots, display: 'inline-block'}} />
				))}
			</span>
		</div>
	);
};

/** Foto profil 1080x1080 (dipotong bulat di TikTok, IG, YT, FB; elemen dijaga di tengah). */
export const Avatar: FC<{variant: 'short' | 'prefix'}> = ({variant}) => {
	const prefix = channel.name.slice(0, Math.max(2, Math.min(5, channel.highlightPrefix)));
	return (
		<AbsoluteFill style={{background: BG}}>
			<AbsoluteFill style={{background: `radial-gradient(circle at 42% 34%, #18234F 0%, ${BG} 64%)`}} />
			<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
				{variant === 'short' ? (
					<div style={{transform: 'translate(-6px, -22px)'}}>
						<ShortMark size={400} />
					</div>
				) : (
					<div style={{fontFamily, fontWeight: 800, fontSize: prefix.length > 4 ? 230 : 280, letterSpacing: '-0.05em', lineHeight: 1, color: colors.aha, transform: 'translateY(-20px)'}}>
						{prefix}
					</div>
				)}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

/** Watermark video YouTube 150x150 (PNG transparan). */
export const WatermarkMark: FC = () => (
	<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
		<div style={{borderRadius: '50%', width: 150, height: 150, background: 'rgba(10,16,34,0.78)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
			<div style={{transform: 'translate(-1px, -4px)'}}>
				<ShortMark size={58} />
			</div>
		</div>
	</AbsoluteFill>
);

/** Logotype transparan resolusi tinggi untuk thumbnail / kolaborasi. */
export const WordmarkPng: FC = () => (
	<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
		<Wordmark size={260} />
	</AbsoluteFill>
);

const TitleBlock: FC<{size: number}> = ({size}) => (
	<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', fontFamily}}>
		<Wordmark size={size} />
		<div style={{marginTop: size * 0.2, width: size * 0.42, height: Math.max(3, size * 0.028), borderRadius: 4, background: colors.aha}} />
		<div style={{marginTop: size * 0.2, fontSize: size * 0.29, fontWeight: 700, letterSpacing: '-0.005em', color: colors.ink}}>{channel.tagline}</div>
		<div style={{marginTop: size * 0.12, fontSize: size * 0.2, fontWeight: 700, letterSpacing: '0.14em', color: colors.muted}}>{channel.topics}</div>
	</div>
);

/** Banner YouTube 2560x1440 (area aman lintas perangkat 1546x423 tepat di tengah). */
export const BannerYouTube: FC = () => (
	<AbsoluteFill>
		<Backdrop grid={64} spot={[50, 50]} />
		<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
			<TitleBlock size={140} />
		</AbsoluteFill>
	</AbsoluteFill>
);

/** Sampul Facebook 1640x720: seluruh teks ditaruh di pita atas (y 70..300) agar aman dari foto profil HP & desktop. */
export const CoverFacebook: FC = () => (
	<AbsoluteFill>
		<Backdrop grid={48} spot={[50, 26]} />
		<AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-start', paddingTop: 72}}>
			<TitleBlock size={96} />
		</AbsoluteFill>
	</AbsoluteFill>
);

const AvatarAt: FC<{variant: 'short' | 'prefix'; px: number}> = ({variant, px}) => (
	<div style={{width: px, height: px, borderRadius: '50%', overflow: 'hidden', position: 'relative', flexShrink: 0}}>
		<div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1080, transform: `scale(${px / 1080})`, transformOrigin: 'top left'}}>
			<Avatar variant={variant} />
		</div>
	</div>
);

/** Pratinjau audit avatar di ukuran 200 / 110 / 40 px pada mode terang & gelap. */
export const CekAvatar: FC = () => (
	<AbsoluteFill style={{flexDirection: 'row', fontFamily}}>
		{['#FFFFFF', '#121212'].map((bg) => (
			<div key={bg} style={{flex: 1, background: bg, display: 'flex', flexDirection: 'column', gap: 40, padding: 40}}>
				{(['short', 'prefix'] as const).map((v) => (
					<div key={v} style={{display: 'flex', alignItems: 'center', gap: 36}}>
						<AvatarAt variant={v} px={200} />
						<AvatarAt variant={v} px={110} />
						<AvatarAt variant={v} px={40} />
						<div style={{fontSize: 22, fontWeight: 700, color: bg === '#FFFFFF' ? '#111' : '#EEE'}}>{channel.handle}</div>
					</div>
				))}
			</div>
		))}
	</AbsoluteFill>
);
