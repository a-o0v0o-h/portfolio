import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { ImageResponse } from 'next/og';

import { profile } from '@/data/profile';

export const alt = `${profile.name}のポートフォリオ`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// キャプチャは npm run og:capture で撮る。サイトの見た目が変わったら撮り直す
const readCapture = async (name: string) => {
  const data = await readFile(join(process.cwd(), 'public/images/og', name));
  return `data:image/jpeg;base64,${data.toString('base64')}`;
};
const pcTop = await readCapture('pcTop.jpg');
const spWorks = await readCapture('spWorks.jpg');

// 画像の中では @theme を使えないので、色はデザインシステムと同じ値をここに持つ。
// 透明（transparent）へ向かうと黒がまざるので、同じ色の透明へ向かわせる
const background = [
  'radial-gradient(circle at 8% 16%, rgba(255, 250, 242, 0.9) 0%, rgba(255, 250, 242, 0) 30%)',
  'radial-gradient(circle at 94% 20%, rgba(150, 104, 70, 0.4) 0%, rgba(150, 104, 70, 0) 30%)',
  'radial-gradient(ellipse at center, #e9d6be 0%, #dcc2a2 55%, #c9a47e 85%, #b48a63 100%)',
].join(', ');

const OpengraphImage = () =>
  new ImageResponse(
    <div
      style={{
        display: 'flex',
        position: 'relative',
        overflow: 'hidden',
        width: '100%',
        height: '100%',
        backgroundImage: background,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          position: 'absolute',
          left: 100,
          top: 72,
          width: 1000,
          borderRadius: 16,
          overflow: 'hidden',
          backgroundColor: '#fffdfa',
          boxShadow: '0 18px 44px rgba(80, 56, 38, 0.28)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, height: 38, paddingLeft: 18 }}>
          {[0, 1, 2].map((dot) => (
            <div
              key={dot}
              style={{ width: 12, height: 12, borderRadius: 999, backgroundColor: '#e0cdb5' }}
            />
          ))}
        </div>
        {/* 画像の下へはみ出させて、続きがあるように見せる */}
        <img src={pcTop} width={1000} height={625} alt="" />
      </div>
      <div
        style={{
          display: 'flex',
          position: 'absolute',
          left: 860,
          top: 196,
          width: 280,
          height: 597,
          padding: 10,
          borderRadius: 46,
          backgroundColor: '#3a2c21',
          boxShadow: '0 20px 44px rgba(50, 32, 20, 0.35)',
        }}
      >
        <img
          src={spWorks}
          width={260}
          height={577}
          alt=""
          style={{ borderRadius: 36, objectFit: 'cover', objectPosition: 'top' }}
        />
      </div>
    </div>,
    size,
  );

export default OpengraphImage;
