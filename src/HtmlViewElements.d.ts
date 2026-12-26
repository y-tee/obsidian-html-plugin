// Extensions to Obsidian, and the extra properties HtmlView hangs on its elements.

import type { App, TFile } from 'obsidian';
import type { HtmlPluginSettings } from './HtmlPluginSettings';

declare module 'obsidian' {
	interface App {
		isMobile: boolean; // not part of the public API
	}
}

export interface HtmlViewMainElement extends HTMLDivElement {
	app: App;
	settings: HtmlPluginSettings;
	searchBar: HTMLElement;
	iframe: HtmlViewIframe;
	file: TFile;
	formStateEligible: boolean;
	onSelfWrite: ( text: string ) => void;
	pendingScrollY: number;

	// added once the iframe has loaded
	openSearch(): void;
	ZoomIn(): void;
	ZoomOut(): void;
	ResetZoom(): void;
}

export interface HtmlViewIframe extends HTMLIFrameElement {
	csp: string;
	mainView: HtmlViewMainElement;
}
