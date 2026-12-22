import '@/app/styles/globals.css';

import { Providers } from '@/app/provider/Provider';
import { LATE_FONT_SCRIPT, notoSans, josefinSans, inconsolata } from '@/shared/fonts';
import { THEME_INIT_SCRIPT } from '@/shared/lib';
import { StarryNightCanvas, SunnySky } from '@/shared/ui';

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    // data-theme은 아래 스크립트가 그리기 전에 정한다. 서버 HTML과 달라지므로 경고를 끈다.
    <html
      lang='ko'
      data-theme='dark'
      suppressHydrationWarning
      className={`${notoSans.variable} ${josefinSans.variable} ${inconsolata.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT + LATE_FONT_SCRIPT }} />
      </head>
      <body>
        <Providers>
          <StarryNightCanvas />
          <SunnySky />
          {children}
        </Providers>
      </body>
    </html>
  );
};

export default RootLayout;
