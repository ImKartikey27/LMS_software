import { Header } from '@/components/layout/header';
import { ExamPrepHero } from '@/components/layout/exam-prep-hero';
import { FAQPreview } from '@/components/layout/faq-preview';
import { Footer } from '@/components/layout/footer';
import { WavyDivider } from '@/components/layout/wavy-divider';
import ModuleCardLong from '@/components/layout/module-card-long';
import ModuleCard from '@/components/layout/module-card';

export default function ExamPrepModulesPage() {
  return (
    <>
      <Header />
      <div className="h-7 bg-[linear-gradient(90deg,#E7F5FF_2.4%,#80DBFF_50.48%,#E7F5FF_100%)] text-center"></div>
      <ExamPrepHero />
      <WavyDivider bottomColor="#99C4EF" peekAmount={30} />
      
      <section className='flex flex-col items-center mt-25'>
        <h2 className='font-bold text-[60px] text-[#050A30]'>WHY BlueNelumbo?</h2>
        <div className='bg-[#FBF4E3] w-[1100px] p-10 flex flex-wrap justify-between gap-y-8'>
          <ModuleCardLong />
          <ModuleCard title="Ethical & Professional Standards" weightage={15} moduleNumbers={[3, 5, 7]} progressValue={30} imageSrc="/modules-img1.png" />
          <ModuleCard title="Fixed Income" weightage={15} moduleNumbers={[1, 4, 6]} progressValue={65} imageSrc="/modules-img2.png" />
          <ModuleCard title="Quantitative Methods" weightage={10} moduleNumbers={[2, 3, 8]} progressValue={50} imageSrc="/modules-img3.png" />
          <ModuleCard title="Economics" weightage={10} moduleNumbers={[1, 5, 9]} progressValue={75} imageSrc="/modules-img4.png" />
          <ModuleCard title="Equity" weightage={10} moduleNumbers={[2, 4, 7]} progressValue={40} imageSrc="/modules-img5.png" />
          <ModuleCard title="Corporate Finance" weightage={8} moduleNumbers={[3, 6, 8]} progressValue={85} imageSrc="/modules-img6.png" />
          <ModuleCard title="Portfolio Management" weightage={10} moduleNumbers={[1, 2, 5]} progressValue={55} imageSrc="/modules-img7.png" />
          <ModuleCard title="Derivatives" weightage={10} moduleNumbers={[4, 6, 9]} progressValue={20} imageSrc="/modules-img8.png" />
          <ModuleCard title="Derivatives" weightage={10} moduleNumbers={[4, 6, 9]} progressValue={20} imageSrc="/modules-img9.png" />
        </div>
      </section>

      <FAQPreview />
      <Footer />
    </>
  );
}

