import type {FC} from 'react';
import {AbsoluteFill} from 'remotion';
import {layout} from '../brand/theme';

/**
 * Overlay QA (--debug): area merah tertutup UI TikTok/Reels/Shorts (jangan taruh teks penting di sini).
 * Set `cover` = true saat memeriksa sampul agar pita potong 3:4 grid profil (y 240–1680) terlihat.
 */
export const SafeZones: FC<{cover?: boolean}> = ({cover = false}) => {
	const zone = {position: 'absolute', background: 'rgba(255, 40, 80, 0.28)'} as const;
	const crop = {position: 'absolute', left: 0, right: 0, background: 'rgba(255, 216, 77, 0.18)', borderColor: '#FFD84D'} as const;
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			<div style={{...zone, left: 0, right: 0, top: 0, height: layout.safeTop}} />
			<div style={{...zone, left: 0, right: 0, top: layout.safeBottom, bottom: 0}} />
			<div style={{...zone, left: layout.safeRight, right: 0, top: 900, height: layout.safeBottom - 900}} />
			{cover ? (
				<>
					<div style={{...crop, top: 0, height: layout.coverSafeTop, borderBottom: '3px dashed #FFD84D'}} />
					<div style={{...crop, top: layout.coverSafeBottom, bottom: 0, borderTop: '3px dashed #FFD84D'}} />
				</>
			) : null}
		</AbsoluteFill>
	);
};
