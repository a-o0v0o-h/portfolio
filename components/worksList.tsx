'use client';

import { useRef, useState } from 'react';

import { WorkCard } from '@/components/workCard';
import { WorkDialog } from '@/components/workDialog';
import { works } from '@/data/works';

// 壁に貼った写真のように、1 枚ずつ傾きと高さを変える
const placements = [
  { tilt: '-rotate-3', offset: '' },
  { tilt: 'rotate-2', offset: 'md:mt-10' },
  { tilt: '-rotate-[1.5deg]', offset: 'md:mt-3' },
];

export const WorksList = () => {
  const [current, setCurrent] = useState(0);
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
    <div className="flex flex-col gap-2">
      {/* スマホは横にすべらせて見る。傾けた写真とテープが切れないように、上下にも余白をとる */}
      <ul
        onScroll={(event) => {
          const list = event.currentTarget;
          const progress = list.scrollLeft / (list.scrollWidth - list.clientWidth);
          setCurrent(Math.round(progress * (works.length - 1)));
        }}
        className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-5 overflow-x-auto px-6 py-4 sm:-mx-10 sm:scroll-px-10 sm:px-10 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:items-start md:gap-6 md:overflow-visible md:p-0"
      >
        {works.map((work, index) => {
          const { tilt, offset } = placements[index % placements.length];
          return (
            <li key={work.id} className={`w-60 flex-none snap-center md:w-auto ${offset}`}>
              <WorkCard
                work={work}
                number={index + 1}
                onOpen={() => open(index)}
                className={tilt}
              />
            </li>
          );
        })}
      </ul>
      <div aria-hidden="true" className="flex justify-center gap-1.5 md:hidden">
        {works.map((work, index) => (
          <span
            key={work.id}
            className={`h-1.5 rounded-full transition-[width] motion-reduce:transition-none ${index === current ? 'w-4.5 bg-primary' : 'w-1.5 bg-primary/30'}`}
          />
        ))}
      </div>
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
    </div>
  );
};
