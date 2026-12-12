'use client';

import { useRef, useState } from 'react';

import { ComingSoonCard } from '@/components/comingSoonCard';
import { WorkCard } from '@/components/workCard';
import { WorkDialog } from '@/components/workDialog';
import { works } from '@/data/works';

// 壁に貼った写真のように、1 枚ずつ傾き・高さ・マステを変える
const placements = [
  { tilt: '-rotate-4', offset: 'md:mt-2', tape: 'tape-stripe opacity-92' },
  { tilt: 'rotate-3', offset: 'md:mt-14', tape: 'tape-dot opacity-92' },
  { tilt: '-rotate-2', offset: 'md:-mt-1 md:translate-x-3', tape: 'bg-tape-cocoa opacity-88' },
  { tilt: 'rotate-2', offset: 'md:mt-4', tape: 'tape-dot opacity-92' },
  { tilt: '-rotate-3', offset: 'md:mt-10', tape: 'tape-stripe opacity-92' },
];
// 3 枚と、そのあいだの 2 つのすき間（gap-10）で横幅を分ける
const cardWidth = 'w-full max-w-sm md:w-[calc((100%-5rem)/3)] md:max-w-none';
const placementAt = (index: number) => placements[index % placements.length];

export const WorksList = () => {
  const [selected, setSelected] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const at = (index: number) => (index + works.length) % works.length;

  const open = (index: number) => {
    setSelected(index);
    dialogRef.current?.showModal();
  };
  // 最後の次は最初に戻る。行き止まりでボタンが押せなくなると、そこにあったフォーカスが迷子になる
  const move = (step: number) => {
    setSelected(at(selected + step));
    dialogRef.current?.scrollTo({ top: 0 });
  };

  return (
    <>
      {/* スマホは縦に 1 枚ずつ。PC は 3 枚ずつ並べ、3 枚に満たない段はまんなかに寄せる */}
      <ul className="flex flex-col items-center gap-12 md:flex-row md:flex-wrap md:items-start md:justify-center md:gap-10">
        {works.map((work, index) => {
          const { tilt, offset, tape } = placementAt(index);
          return (
            <li key={work.id} className={`${cardWidth} ${offset}`}>
              <WorkCard
                work={work}
                number={index + 1}
                onOpen={() => open(index)}
                tape={tape}
                className={tilt}
              />
            </li>
          );
        })}
        <li className={`${cardWidth} ${placementAt(works.length).offset}`}>
          <ComingSoonCard
            tape={placementAt(works.length).tape}
            className={placementAt(works.length).tilt}
          />
        </li>
      </ul>
      <WorkDialog
        dialogRef={dialogRef}
        work={works[selected]}
        number={selected + 1}
        total={works.length}
        prevName={works[at(selected - 1)].name}
        nextName={works[at(selected + 1)].name}
        onPrev={() => move(-1)}
        onNext={() => move(1)}
      />
    </>
  );
};
