export const SITE_TITLE = 'llog';
export const SITE_DESCRIPTION = '';

// base 경로(/llog)를 붙인 내부 링크를 만든다.
export const withBase = (path: string) =>
	`${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;
