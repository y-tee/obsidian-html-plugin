// Typings for untyped modules and for the globals that Obsidian provides at runtime.

declare module 'single-filez-core/processors/compression/compression-extract.js' {
	export function extract( content: Blob, options?: { noBlobURL?: boolean } ): Promise<{ docContent: string }>;
}

// The package ships types, but its "exports" field does not point to them
declare module 'mhtml-to-html' {
	export const convert: typeof import('../node_modules/mhtml-to-html/lib/mod').convert;
}

declare module 'mark.js' {
	interface MarkOptions {
		element?: string;
		className?: string;
		separateWordSearch?: boolean;
		acrossElements?: boolean;
		each?: ( element: HTMLElement ) => void;
	}

	export default class Mark {
		constructor( context: HTMLElement );
		mark( keyword: string, options?: MarkOptions ): void;
		unmark( options?: MarkOptions ): void;
	}
}

// used by single-filez-core; only `var` makes it a property of globalThis
// eslint-disable-next-line no-var
declare var zip: typeof import('@zip.js/zip.js');

declare const app: import('obsidian').App;

declare const i18next: {
	t( key: string ): string;
};

// https://github.com/cure53/DOMPurify - the parts this plugin uses
declare function DOMPurify(): {
	addHook( entryPoint: 'afterSanitizeAttributes', hook: ( node: Element ) => void ): void;
	sanitize( dirty: string, config: {
		WHOLE_DOCUMENT?: boolean;
		ADD_TAGS?: string[];
		FORBID_TAGS?: string[];
		ADD_ATTR?: string[];
		FORBID_ATTR?: string[];
		ADD_DATA_URI_TAGS?: string[];
		ALLOWED_URI_REGEXP?: RegExp;
		USE_PROFILES?: { html?: boolean };
		CUSTOM_ELEMENT_HANDLING?: {
			tagNameCheck: ( tagName: string ) => unknown;
			attributeNameCheck: null;
			allowCustomizedBuiltInElements: boolean;
		};
	} ): string;
};
