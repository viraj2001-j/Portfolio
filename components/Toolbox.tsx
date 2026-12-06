import SplitHeading from '@/motion/SplitHeading';
import Reveal from '@/motion/Reveal';
import { skillGroups, type Level } from '@/data/content';

const bars: Record<Level, number> = { Confident: 3, Comfortable: 2, Learning: 1 };

function Meter({ level }: { level: Level }) {
  return (
    <span className="meter" role="img" aria-label={level}>
      {[1, 2, 3].map(n => <i key={n} className={n <= bars[level] ? 'on' : ''} />)}
      <b>{level}</b>
    </span>
  );
}

export default function Toolbox() {
  return (
    <section id="core-skills" className="toolbox tone-ink" tabIndex={-1}>
      <div className="wrap">
        <div className="section-head">
          <SplitHeading className="display display--md">What I build with</SplitHeading>
          <Reveal as="p" className="lead">
            Rated honestly. Confident means I reach for it first; learning means I&apos;m still building the habit.
          </Reveal>
        </div>
        {skillGroups.map(group => (
          <div key={group.title} className="tb-group">
            <div className="tb-title">
              <h3>{group.title}</h3>
              <p>{group.blurb}</p>
            </div>
            <Reveal as="ul" items=":scope > li" className="tb-list" stagger={0.06}>
              {group.skills.map(skill => (
                <li key={skill.name}>
                  <span className="tb-name">{skill.name}</span>
                  <span className="tb-note">{skill.note}</span>
                  <Meter level={skill.level} />
                </li>
              ))}
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
