import Counter from '@/motion/Counter';
import Reveal from '@/motion/Reveal';
import { projects, toolCount, education } from '@/data/content';

export default function Numbers() {
  const items = [
    { value: projects.length, label: 'projects built, across web, Android and .NET' },
    { value: toolCount, label: 'languages, frameworks and tools in use' },
    { value: education.length, label: 'qualifications, with the diploma in progress' },
  ];
  return (
    <section className="numbers tone-violet" aria-label="In numbers">
      <Reveal as="ul" items=":scope > li" className="wrap numbers-list">
        {items.map(item => (
          <li key={item.label}>
            <strong><Counter value={item.value} /></strong>
            <span>{item.label}</span>
          </li>
        ))}
      </Reveal>
    </section>
  );
}
