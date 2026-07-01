export const SEARCH_OPTIONS = {
  All: '전체',
  Title: '제목',
  Content: '내용',
} as const;

export type SearchOption = keyof typeof SEARCH_OPTIONS;
