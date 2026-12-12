'use client';

import { useRef, useState } from 'react';

import { WorkCard } from '@/components/workCard';
import { WorkDialog } from '@/components/workDialog';
import { works } from '@/data/works';

// 壁に貼った写真のように、1 枚ずつ傾き・高さ・マステを変える
const placements = [
  { tilt: '-rotate-4', offset: 'md:mt-2', tape: 'tape-stripe opacity-92' },
  { tilt: 'rotate-3', offset: 'md:mt-14', tape: 'tape-dot opacity-92' },
  { tilt: '-rotate-2', offset: 'md:-mt-1 md:ml-3', tape: 'bg-tape-cocoa opacity-88' },
];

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
      {/* スマホは縦に 1 枚ずつ並べる */}
      <ul className="flex flex-col items-center gap-12 md:grid md:grid-cols-3 md:items-start md:gap-10">
        {works.map((work, index) => {
          const { tilt, offset, tape } = placements[index % placements.length];
          return (
            <li key={work.id} className={`w-full max-w-sm md:max-w-none ${offset}`}>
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
