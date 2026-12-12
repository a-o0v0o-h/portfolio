// ページの頭からこの高さまでは、ヘッダーをいつも出しておく
const alwaysShownUntil = 64;
// 指の小さなぶれや慣性の残りで、ヘッダーが出たり消えたりしないようにする
const minScroll = 4;

// 下へ読み進めているときはヘッダーをしまい、上へ戻したら出す。
// 動きが小さいときは 'keep' を返し、呼ぶ側は前の位置を更新せずに次の動きと合わせて見る
export const judgeHeader = (lastY: number, y: number): 'show' | 'hide' | 'keep' => {
  if (y <= alwaysShownUntil) return 'show';
  const moved = y - lastY;
  if (Math.abs(moved) < minScroll) return 'keep';
  return moved > 0 ? 'hide' : 'show';
};
