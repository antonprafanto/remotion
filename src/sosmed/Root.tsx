import type {FC} from 'react';
import {Still} from 'remotion';
import {Avatar, BannerYouTube, CekAvatar, CoverFacebook, WatermarkMark, WordmarkPng} from './Sosmed';

// Entry terpisah (`npm run sosmed`) agar aset profil tidak memenuhi daftar komposisi video.
export const SosmedRoot: FC = () => (
	<>
		<Still id="AvatarShort" component={Avatar} width={1080} height={1080} defaultProps={{variant: 'short' as const}} />
		<Still id="AvatarPrefix" component={Avatar} width={1080} height={1080} defaultProps={{variant: 'prefix' as const}} />
		<Still id="BannerYouTube" component={BannerYouTube} width={2560} height={1440} />
		<Still id="CoverFacebook" component={CoverFacebook} width={1640} height={720} />
		<Still id="WatermarkYouTube" component={WatermarkMark} width={150} height={150} />
		<Still id="Wordmark" component={WordmarkPng} width={2400} height={560} />
		<Still id="CekAvatar" component={CekAvatar} width={1400} height={640} />
	</>
);
