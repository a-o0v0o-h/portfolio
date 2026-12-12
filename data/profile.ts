// 好きなもののバッジを押したときの動き。それぞれのものに合わせる
export type LikeMotion = 'dance' | 'hop' | 'squish' | 'heart' | 'puff';

export const profile = {
  name: 'はらちゃん',
  title: 'エンジニア',
  facts: [
    { label: '出身', value: '長野県' },
    { label: '居住地', value: '東京都' },
    { label: 'MBTI', value: 'INTP-T（論理学者）' },
  ],
  links: {
    github: 'https://github.com/a-o0v0o-h',
    x: 'https://x.com/hara__0x0',
  },
  likes: [
    { label: 'ダンス', motion: 'dance' },
    { label: 'ぬいぐるみ', motion: 'hop' },
    { label: 'もちもちふわふわの毛布', motion: 'squish' },
    { label: 'カフェラテ', motion: 'heart' },
    { label: '焼きたてのパンの匂い', motion: 'puff' },
  ] satisfies { label: string; motion: LikeMotion }[],
};
