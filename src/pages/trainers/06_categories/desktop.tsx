import { Reveal } from '../../../shared/motion'
import { categoriesHeading, categoriesIntroGrid, trainerCategories, type CategoriesProps } from './data'
import { CategoriesSection, SegmentsBar, TrainerFlipCard, TrainerRequestPanel } from './parts'

export default function TrainersCategoriesDesktop({ flips, onFlip, areaRef }: CategoriesProps) {
  return (
    <CategoriesSection>
      <Reveal>
        <ul ref={areaRef} className="xwide m-0 p-0 gap-[12px]">
          <li className="list-none grid">
            <div
              className="xhb rounded-[8px] [border:1px_solid_rgba(10,61,55,0.09)] py-[24px] px-[22px] box-border flex flex-col justify-between gap-[16px] bg-[#EBF3F0]"
            >
              <h2
                className="m-0 text-[#0A3D37] font-semibold tracking-[-0.018em] text-[23px] leading-[1.12] text-balance"
              >
                {categoriesHeading.lead}
                <span className="text-[#1F7A70]">{categoriesHeading.highlight}</span>
              </h2>
              <p className="m-0 text-[16px] leading-[1.45] text-[#3F484A] text-pretty">{categoriesIntroGrid}</p>
            </div>
          </li>
          {trainerCategories.map((category, i) => (
            <li key={category.title} className="list-none grid min-h-[252px]">
              <TrainerFlipCard category={category} flipped={!!flips[i]} onFlip={() => onFlip(i)} />
            </li>
          ))}
          <li className="list-none grid">
            <TrainerRequestPanel />
          </li>
        </ul>
        <SegmentsBar />
      </Reveal>
    </CategoriesSection>
  )
}
