import { type ReactNode } from 'react';

// 最初の層は、開いたときの顔なので中身を画面のまんなかに置く。
// 2 つめからは、止まる位置（波の帯の 256 下）からヘッダーのすぐ下に中身が来るよう、上を 352 あける
const layers = {
  foam: { edge: '', above: '', body: 'bg-layer-foam justify-center pt-24', width: 'max-w-3xl' },
  espresso: {
    edge: 'latte-edge-1',
    above: 'bg-layer-foam',
    body: 'bg-layer-espresso mask-latte-edge pt-88',
    // 作ったものの写真を大きく見せるため、この層だけ広げる
    width: 'max-w-240',
  },
  swirl: {
    edge: 'latte-edge-2',
    above: 'bg-layer-espresso',
    body: 'bg-layer-swirl mask-latte-edge pt-88',
    width: 'max-w-3xl',
  },
  milk: {
    edge: 'latte-edge-3',
    above: 'bg-layer-swirl',
    body: 'bg-layer-milk mask-latte-edge pt-88',
    width: 'max-w-3xl',
  },
};

type Props = {
  id: string;
  layer: keyof typeof layers;
  children: ReactNode;
};

// 上のすきまは、固定のヘッダーに中身が隠れないようにあけている。
// 波は、上の層の色を波より上だけに敷き、その下に自分の層を波の形で切って並べて作る。
// 層どうしを重ねると、重なったところだけ色が濃くなって線が出るので重ねない。
// 波のある層は、飛んだり吸い付いたりしたときに上の層の色が見えないよう、ぼかした波の帯をヘッダーの裏まで上げて止める
export const LatteLayer = ({ id, layer, children }: Props) => {
  const { edge, above, body, width } = layers[layer];
  const landing = above ? '-scroll-mt-64' : '';
  return (
    <div
      id={id}
      data-latte-layer={layer}
      className={`relative grid min-h-svh snap-start grid-cols-1 ${edge} ${landing}`}
    >
      {above && (
        <div
          aria-hidden
          className={`absolute inset-x-0 top-0 h-100 mask-latte-edge-above ${above}`}
        />
      )}
      <div className={`flex flex-col px-6 pb-16 ${body}`}>
        <div className={`mx-auto w-full ${width}`}>{children}</div>
      </div>
    </div>
  );
};
