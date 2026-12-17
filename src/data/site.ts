export const site = {
  name: 'eeFunction',
  company: 'brbrsoft',
  description: 'Excel에서 사용하는 증기·물·습공기 함수와 개발 중인 Pro 냉매 함수 추가 팩을 소개합니다.',
  url: 'https://eefunction.brbrsoft.com',
  docsUrl: 'https://eefunction-doc.brbrsoft.com/',
  githubUrl: 'https://github.com/tobony/eefunction-site',
  examplesRepositoryUrl: 'https://github.com/tobony/eefunction-examples',
  tutorialRepositoryUrl: 'https://github.com/tobony/eefunction-tutorial',
} as const;

export const company = 'https://www.brbrsoft.com';
export const install = site.docsUrl + 'user-guide/installation/';
export const reference = site.docsUrl + 'function/engineering-function/';
export const navigation = [
  { label: 'Free & Pro', href: '/pricing' },
  { label: 'Examples', href: '/examples' },
  { label: 'Security', href: '/security' },
  { label: 'Docs ↗', href: site.docsUrl },
] as const;
