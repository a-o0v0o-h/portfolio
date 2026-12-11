type Fact = {
  label: string;
  value: string;
};

type Profile = {
  name: string;
  title: string;
  facts: Fact[];
  likes: string[];
};

export const profile: Profile = {
  name: 'はらちゃん',
  title: 'エンジニア',
  facts: [
    { label: '出身', value: '長野県' },
    { label: '居住地', value: '東京都' },
    { label: 'MBTI', value: 'INTP-T（論理学者）' },
  ],
  likes: ['ダンス', 'ぬいぐるみ', 'もちもちふわふわの毛布', 'カフェラテ', '焼きたてのパンの匂い'],
};
