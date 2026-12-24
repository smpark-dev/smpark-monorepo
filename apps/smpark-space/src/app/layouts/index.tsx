import '@/app/styles/globals.css';

import { Providers } from '@/app/provider/Provider';
import { LATE_FONT_SCRIPT, notoSans, josefinSans, inconsolata } from '@/shared/fonts';
import { THEME_INIT_SCRIPT } from '@/shared/lib';
import { StarryNightCanvas, SunnySky } from '@/shared/ui';
import { SiteChat } from '@/widgets/site-chat';

// 브라우저가 채팅 서버와 바로 이어진다. 둘 중 하나라도 없으면 채팅 단추를 두지 않는다
const chatUrl = process.env.SMPARK_RESOURCE_BASE_URI;
const chatClientId = process.env.SPACE_SMPARK_CLIENT_ID;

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
          {chatUrl && chatClientId && <SiteChat url={chatUrl} clientId={chatClientId} />}
        </Providers>
      </body>
    </html>
  );
};

export default RootLayout;
