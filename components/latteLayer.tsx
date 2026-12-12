import { type ReactNode } from 'react';

// 2 つめからの層は、上のふちに波（160）があるので、そのぶん中身を下げる
const layers = {
  foam: { edge: '', above: '', body: 'bg-layer-foam pt-24' },
  espresso: {
    edge: 'latte-edge-1',
    above: 'bg-layer-foam',
    body: 'bg-layer-espresso mask-latte-edge pt-64',
  },
  milk: {
    edge: 'latte-edge-2',
    above: 'bg-layer-espresso',
    body: 'bg-layer-milk mask-latte-edge pt-64',
  },
  milkDeep: {
    edge: 'latte-edge-3',
    above: 'bg-layer-milk',
    body: 'bg-layer-milk-deep mask-latte-edge pt-64',
  },
};

type Props = {
  id: string;
  layer: keyof typeof layers;
  children: ReactNode;
};

// 上のすきまは、固定のヘッダーに中身が隠れないようにあけている。
// 波は、上の層の色を波より上だけに敷き、その下に自分の層を波の形で切って並べて作る。
// 層どうしを重ねると、重なったところだけ色が濃くなって線が出るので重ねない
export const LatteLayer = ({ id, layer, children }: Props) => {
  const { edge, above, body } = layers[layer];
  return (
    <div id={id} className={`relative grid min-h-svh snap-start grid-cols-1 ${edge}`}>
      {above && (
        <div
          aria-hidden
          className={`absolute inset-x-0 top-0 h-40 mask-latte-edge-above ${above}`}
        />
      )}
      <div className={`flex flex-col justify-center px-6 pb-16 ${body}`}>
        <div className="mx-auto w-full max-w-3xl">{children}</div>
      </div>
    </div>
  );
};
