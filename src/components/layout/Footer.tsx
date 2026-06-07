export default function Footer() {
  return (
    <footer className='border-t border-slate-200 bg-white/80'>
      <div className='mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-5 text-sm text-slate-500 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8'>
        <span>
          © 2026{' '}
          <a
            href='https://www.themindsite.com/'
            target='_blank'
            rel='noopener noreferrer'
            className='font-semibold text-slate-700 hover:text-slate-950 hover:underline'>
            Mindsite
          </a>
          . All Rights Reserved.
        </span>
      </div>
    </footer>
  );
}
