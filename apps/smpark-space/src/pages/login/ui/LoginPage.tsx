import { LoginButtons } from '@/features/auth';
import { Eyebrow, Footer } from '@/shared/ui';
import { SiteHeader } from '@/widgets/site-header';

const LoginPage = () => {
  return (
    <div className='flex min-h-screen flex-col'>
      <SiteHeader />
      <div className='flex flex-1 items-center justify-center px-4 py-12'>
        <main className='w-full max-w-xl rounded-2xl border border-border/60 bg-surface/85 pt-12'>
          <Eyebrow className='text-center'>smpark account</Eyebrow>
          <h1 className='mt-3 mb-8 text-center font-josefin text-5xl font-thin tracking-[0.15rem] max-md:text-3xl max-md:font-extralight max-xs:text-2xl'>
            Sign in
          </h1>
          <LoginButtons />
          <Footer />
        </main>
      </div>
    </div>
  );
};

export default LoginPage;
