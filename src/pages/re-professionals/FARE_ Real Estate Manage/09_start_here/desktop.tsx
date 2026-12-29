import { Briefcase, Compass, Medal, RocketLaunch, TrendUp, Trophy, UsersThree } from '@phosphor-icons/react'
import careerGrowthArt from '../../../../assets/images/home/career-growth-art.jpg'
import { BorderBeam } from '../../../../shared/AnimatedUI'
import { GsapFloat, Reveal } from '../../../../shared/motion'
import { ProgressiveImage } from '../../../../shared/ProgressiveMedia'
import { Button } from '../../../../shared/ui'
import { goals, register, title } from './data'

const goalIcons = [Briefcase, TrendUp, Trophy, Compass, RocketLaunch, UsersThree, Medal]

export default function StartHereDesktop() {
  return (
    <section className="pt-[clamp(56px,5.2cqw,84px)] px-[clamp(20px,3.4cqw,48px)] pb-0">
      <Reveal>
        <div className="zgo max-w-[1296px] my-0 mx-auto box-border grid items-start">
          <div>
            <h2 className="m-0 text-[#0A3D37] font-semibold tracking-[-0.022em] text-balance text-[clamp(28px,2.95cqw,42px)] leading-[1.1]">{title}</h2>
            <div className="mt-[26px]">
              <Button href={register.href}>{register.label}</Button>
            </div>
            <GsapFloat y={6} duration={4.8}>
              <div
                className="relative mt-[30px] rounded-[8px] overflow-hidden [border:1px_solid_rgba(10,61,55,0.1)] shadow-[0_22px_46px_-18px_rgba(6,38,34,0.26),0_4px_12px_-4px_rgba(6,38,34,0.08)] bg-[#F4F0E5] max-w-[440px]"
              >
                <ProgressiveImage
                  src={careerGrowthArt}
                  alt=""
                  className="w-full h-auto aspect-[4_/_3] object-cover"
                />
                <BorderBeam duration={10} borderRadius={8} />
              </div>
            </GsapFloat>
          </div>
          <ul className="m-0 p-0 [border-bottom:1px_solid_rgba(10,61,55,0.09)]">
            {goals.map((goal, i) => {
              const GoalIcon = goalIcons[i] ?? Briefcase
              return (
                <li
                  key={goal}
                  className="goal-row list-none [border-top:1px_solid_rgba(10,61,55,0.09)] py-[15px] px-[6px] text-[clamp(20px,1.85cqw,26px)] leading-[1.24] font-semibold tracking-[-0.018em] text-[#0A3D37] flex items-center gap-[14px] rounded-[4px]"
                >
                  <span
                    className="goal-dot flex-none w-[36px] h-[36px] rounded-[8px] bg-[#F4F0E5] text-[#966E1B] inline-flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <GoalIcon size={18} weight="duotone" />
                  </span>
                  <span>{goal}</span>
                </li>
              )
            })}
          </ul>
        </div>
      </Reveal>
    </section>
  )
}
