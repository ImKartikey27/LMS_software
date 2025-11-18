import { Header } from '@/components/layout/header';
import { LandingHero } from '@/components/layout/landing-hero';
import { FAQPreview } from '@/components/layout/faq-preview';
import { Footer } from '@/components/layout/footer';
import Image from 'next/image';
import { WavyDivider } from '@/components/layout/wavy-divider';

export default function Home() {
  return (
    <>
      <Header />
      <LandingHero />
      <section className='bg-[#0000FF] rounded-4xl pt-30 pb-5 flex flex-col gap-15 items-center mx-20'>
        <h2 className='font-medium text-[36px] text-[#FFFFFF]'>WHY CFA?</h2>
        <div className='flex justify-between w-full pl-[430px] pr-5'>
          <button
            className="bg-[#EFB966] border-4 border-solid border-[#efb966] rounded-full w-[216px] p-2 text-[19px] hover:bg-[#e5a952] transition-colors"
          >
              LEARN MORE
          </button>
          <span className='ml-auto flex items-baseline-last'>
            <Image 
                src="/small-person.png"
                alt=""
                width={21}
                height={11}
            />
            <span className='text-white text-[12px]'>43k</span>
          </span>
        </div>
      </section>
      <section className='flex flex-col items-center mt-25'>
        <h2 className='font-bold text-[60px] text-[#050A30]'>WHY BlueNelumbo?</h2>
        <p className='text-center text-[#050A30] text-[24px] max-w-[859px] leading-tight'>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
        </p>
        <div className='mt-20 flex gap-10'>
          <div className='shadow-[6px_12px_15.2px_6px_rgba(49,94,162,1)] bg-[#6954CF] max-w-[273px] rounded-4xl flex flex-col items-center px-10'>
            <Image 
              src="/landing-hero-logo.png"
              alt='BN logo'
              width={150}
              height={115}
            />
            <h4 className='font-bold text-[36px] text-white mt-[-50px]'>Highlights</h4>
            <p className='text-white text-[19px] text-center mt-7'>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
            </p>
          </div>
          <div className='shadow-[6px_12px_15.2px_6px_rgba(49,94,162,1)] bg-[#6954CF] max-w-[273px] rounded-4xl flex flex-col items-center px-10'>
            <Image 
              src="/landing-hero-logo.png"
              alt='BN logo'
              width={150}
              height={115}
            />
            <h4 className='font-bold text-[36px] text-white mt-[-50px]'>Highlights</h4>
            <p className='text-white text-[19px] text-center mt-7'>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
            </p>
          </div>
          <div className='shadow-[6px_12px_15.2px_6px_rgba(49,94,162,1)] bg-[#6954CF] max-w-[273px] rounded-4xl flex flex-col items-center px-10'>
            <Image 
              src="/landing-hero-logo.png"
              alt='BN logo'
              width={150}
              height={115}
            />
            <h4 className='font-bold text-[36px] text-white mt-[-50px]'>Highlights</h4>
            <p className='text-white text-[19px] text-center mt-7'>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
            </p>
          </div>
        </div>
      </section>
      <section className='flex flex-col items-center mt-25'>
        <h2 className='font-bold text-[60px] text-[#050A30]'>BlueNelumbo&apos;s way of preparing ...</h2>
        <p className='text-center text-[#050A30] text-[24px] max-w-[839px] leading-tight'>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
        </p>
        <div className='w-full h-[700px] bg-[url("/ROADMAP.svg")] bg-cover bg-center mt-15 relative'>
          {/* separate icons as placed in figma */}
          <div className='absolute top-54 left-212 w-[70px] h-[104px] bg-[url("/location-pin.svg")] bg-center bg-cover'></div>
          <div className='absolute top-13 left-150 bg-[url("/roadmap-person.svg")] bg-center bg-cover w-[123px] h-[177px]'></div>
        
          {/* text boxes as palced in figma */}
          <div className='flex gap-2.5 items-center absolute top-20 left-20'>
            <div className='bg-[#E2030F] w-2.5 h-[110px] rounded-full'></div>
            <p className='text-[15px] w-[244px] leading-tight'>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
            </p>
          </div>
          <div className='flex gap-2.5 items-center absolute top-99 left-100'>
            <div className='bg-[#018059] w-2.5 h-[110px] rounded-full'></div>
            <p className='text-[15px] w-[244px] leading-tight'>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
            </p>
          </div>
          <div className='flex gap-2.5 items-center absolute top-90 left-200'>
            <div className='bg-[#5B4BBF] w-2.5 h-[110px] rounded-full'></div>
            <p className='text-[15px] w-[244px] leading-tight'>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
            </p>
          </div>
          <div className='flex gap-2.5 items-center absolute left-230'>
            <div className='bg-[#CB7C05] w-2.5 h-[110px] rounded-full'></div>
            <p className='text-[15px] w-[244px] leading-tight'>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
            </p>
          </div>
        </div>
        <div className='content-center text-center font-medium text-[36px] text-[#165A99] w-[1060px] min-h-[296px] bg-[url("/vid-preview-bg.svg")] bg-cover bg-center'>
          VIDEO PREVIEW
        </div>
      </section>
      <section className='flex flex-col items-center mt-25'>
        <h2 className='font-bold text-[60px] text-[#050A30]'>How we save your time ...</h2>
        <div className='mt-10 content-center text-center font-medium text-[36px] text-[#165A99] w-[1060px] min-h-[296px] bg-[url("/vid-preview-bg.svg")] bg-cover bg-center'>
          VIDEO PREVIEW
        </div>
      </section>
      <section className='flex flex-col items-center mt-25'>
        <h2 className='font-bold text-[60px] text-[#050A30]'>Why are we BEST...</h2>
        <div 
          className="grid gap-4 mt-10"
          style={{
            gridTemplateColumns: '300px 220px 160px 460px',
            gridTemplateRows: '162px 162px 162px',
            gridTemplateAreas: `
              "box-1 box-2 box-3 box-4"
              "box-1 box-5 box-3 box-4"
              "box-6 box-6 box-3 box-4"
            `
          }}
        >
          <div style={{ gridArea: 'box-1' }} className="bg-[#0000FF] rounded-xl p-4">
          </div>
          <div style={{ gridArea: 'box-2' }} className="bg-[#0000FF] rounded-xl p-4">
          </div>
          <div style={{ gridArea: 'box-3' }} className="bg-[#0000FF] rounded-xl p-4">
          </div>
          <div style={{ gridArea: 'box-4' }} className="bg-[#0000FF] rounded-xl flex flex-col items-center justify-between p-4">
            <h2 className="text-white text-4xl font-bold mb-6">BEST CONTENT</h2>
                    
            <div className="flex items-center mb-6">
              <div className='bg-[url("/notes-preview.png")] bg-center bg-contain bg-no-repeat border border-[#000000] rounded-sm w-[135px] h-[190px] -mr-2.5'></div>
              <div className='z-10 bg-[url("/notes-preview.png")] bg-center bg-cover bg-no-repeat border border-[#000000] rounded-sm w-[195px] h-[276px]'></div>
              <div className='bg-[url("/notes-preview.png")] bg-center bg-contain bg-no-repeat border border-[#000000] rounded-sm w-[135px] h-[190px] -ml-2.5'></div>
            </div>

            <button className="bg-[#EFB966] text-black font-bold py-4 px-12 rounded-full text-[15px] hover:bg-[#e5a952] transition-colors">
              PREVIEW NOTES
            </button>
          </div>
          <div style={{ gridArea: 'box-5' }} className="bg-[#0000FF] rounded-xl p-4">
          </div>
          <div style={{ gridArea: 'box-6' }} className="bg-[#0000FF] rounded-xl text-center content-center">
            <span className='font-bold text-[48px] text-[#FFFFFF]'>7000+</span> <span className='text-[24px] text-[#FFFFFF]'>MOCK QUESTIONS</span>
          </div>
        </div>
      </section>
      <section className='flex flex-col items-center mt-25'>
        <h2 className='font-bold text-[60px] text-[#050A30]'>Our Pricings</h2>
        <div className='relative w-[1190px] h-[296px] overflow-visible mt-15'>
          <div className='rounded-4xl px-10 py-2 border border-[#3B90E1] bg-[#8573DA] flex justify-between w-full h-full absolute top-0 left-0'>
            <h3 className='font-semibold text-[48px] text-[#FFFFFF]'>Module Wise</h3>
            <h3 className='font-semibold text-[48px] text-[#FFFFFF]'>Crash course</h3>
          </div>
          <div className='absolute left-95 -top-5 flex flex-col items-center h-[348px] w-[440px] justify-between py-4 shadow-[2px_3px_15.5px_12px_rgba(0,0,0,0.25)] rounded-4xl bg-[#6954CF]'>
            <h3 className='font-semibold text-[48px] text-[#FFFFFF]'>Full Curriculum</h3>
            <button className="bg-[#EFB966] text-[#050A30] py-2 px-12 rounded-full text-[15px] hover:bg-[#e5a952] transition-colors">
              EXPLORE MORE
            </button>
          </div>
        </div>
        <button className='rounded-full bg-[#000C66] shadow-[1px_6px_4px_0px_rgba(0,0,0,0.25)] text-[36px] font-medium mt-25 text-[#FFFFFF] py-5 w-[550px]'>
          Purchase Course
        </button>
        <span className='taxt-[#050A30] text-[36px] underline mx-auto mt-5 font-medium'>Start Free Trial</span>
      </section>
      <FAQPreview />
      <Footer />
    </>
  );
}
