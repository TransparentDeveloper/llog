export const SITE_TITLE = 'llog';
export const SITE_DESCRIPTION = '개발하며 배운 것을 정리하는 블로그';

// base 경로(/llog)를 붙인 내부 링크를 만든다.
export const withBase = (path: string) =>
	`${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;
