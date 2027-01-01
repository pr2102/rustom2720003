import { skillGroups } from '../portfolioData'
import AiWorkflow from '../AiWorkflow'
import { cx, eyebrowClassName, panelClassName } from '../classes'
import { PageSection, SectionHeading } from '../ui'

const focus = [
  {
        title: 'Python Automation',
        description: 'Read files, validate records and send clean data to a REST API.',
        items: ['Python', 'CSV & JSON', 'API requests', 'Error handling', 'Unit tests'],
  },
  {
        title: 'Generative AI (GenAI)',
        description: 'Give a language model relevant context and check its answers against the source.',
        items: ['Prompt design', 'LLM APIs', 'Retrieval (RAG)', 'Structured outputs', 'Evaluation'],
  },
  {
        title: 'Agentic AI',
        description: 'Break a task into steps, select tools and pause for human approval before taking action.',
        items: ['Task planning', 'Tool calling', 'Workflow state', 'Retries', 'Human review'],
  },
  ]

const engineering = [
  {
        title: 'Digital banking',
        items: ['Oracle OBDX', 'Trade finance', 'Payments', 'Workflow validation'],
  },
    ...skillGroups.filter((group) => !group.title.includes('Current Focus')),
  ]

function SkillCards({ groups }) {
    return (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {groups.map(({ title, description, items }) => (
            <article className={cx(panelClassName, 'flex flex-col gap-4 p-5')} key={title}>
              <h3 className="font-display text-[1.35rem] leading-tight text-ink">{title}</h3>
              {description && <p className="leading-7 text-ink">{description}</p>}
              <ul className="flex flex-wrap items-start gap-2">
                {items.map((item) => (
              <li key={item} className="rounded-full border border-[color:var(--portfolio-glass-border-strong)] bg-[color:var(--portfolio-glass-soft)] px-3 py-1.5 text-sm text-ink">
                {item}
              </li>
              ))}
              </ul>
            </article>
            ))}
          </div>
      )
}

export default function SkillsPage() {
  return (
    <PageSection>
    <SectionHeading
      eyebrow="Skills I’m developing"
      title="Python, Generative AI & Agentic AI"
      description="I’m learning how to combine Python scripts, language models and AI agents to automate routine work while keeping people in control of important decisions."
      />
      <SkillCards groups={focus} />
      <div className="mt-10 grid gap-4">
      <h2 className={eyebrowClassName}>Enterprise engineering experience</h2>
        <p className="leading-7 text-ink">
        At Oracle Financial Services, I work on trade finance and payment workflows,
          connecting banking interfaces to REST APIs and testing how they handle invalid inputs.
        </p>
        <SkillCards groups={engineering} />
      </div>
      <div className="mt-8"><AiWorkflow /></div>
    </PageSection>
    )
}
