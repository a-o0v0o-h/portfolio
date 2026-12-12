type LayerTop = {
  layer: string;
  top: number;
};

// 層の上の波の帯（400）は、まんなかあたりで上の層の色から自分の層の色に変わる
const waveMiddle = 200;

// 画面のいちばん上に見えている層を、上から並んだ層の位置から選ぶ
export const pickBarLayer = (layers: LayerTop[]) => {
  const passed = layers.filter(({ top }) => top <= -waveMiddle);
  return (passed.at(-1) ?? layers.at(0))?.layer;
};
