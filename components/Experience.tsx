import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, CheckCircle, ListTodo } from 'lucide-react';

interface DetailedExperience {
  id: string;
  role: string;
  company: string;
  period: string;
  bullets?: string[];
  subsections?: { title: string; points: string[] }[];
}

const experiences: DetailedExperience[] = [
  {
    id: 'bounteous',
    role: 'Content Strategist — Generative AI',
    company: 'Bounteous Accolite',
    period: 'March 2022 – Present',
    subsections: [
      {
        title: 'Generative AI & AI-Assisted Pipelines',
        points: [
          'Engineered hybrid Vector RAG and Graph RAG pipelines for 200+ knowledge-base articles using LangChain, Neo4j, PostgreSQL, and OpenAI embeddings, improving retrieval accuracy from 68% to 91% and reducing query latency by 2.1 seconds.',
          'Architected a Docs-as-Code release-notes pipeline powered by RAG, OpenAI GPT, and Jira integrations, automating Markdown generation and GitHub publishing workflows to cut release-note authoring time by 40% across 17 enterprise releases.',
          'Built a FastAPI orchestration layer with LangGraph, managing the processing of 10K+ support tickets monthly with zero critical workflow failures, reducing ticket-resolution turnaround by 45%.'
        ]
      },
      {
        title: 'Technical Documentation & Strategy',
        points: [
          'Authored and maintained API documentation, user guides, and SDK guides for enterprise applications, driving 35% client adoption uplift through developer-focused onboarding flows and structured reference architecture.',
          'Managed a SharePoint knowledge hub supporting 10+ contributors across 4 engineering teams, establishing content standards, version control, and review workflows to maintain an audit-ready documentation repository.',
          'Spearheaded cross-functional collaboration between engineering and product stakeholders, resolving documentation conflicts and slashing review-cycle delays by 30%.',
          'Launched a new technical communication strategy for cloud products, improving user engagement by 20% and operationalizing Git-based version control (accelerating turnaround on updates by 40%).'
        ]
      },
      {
        title: 'QA Partnership & Validation',
        points: [
          'Drove end-to-end validation across UAT and DEV environments using Chrome DevTools (CSS / XPath capture), improving defect-detection accuracy by 30% during sanity, smoke, and regression cycles across 3+ enterprise releases.',
          'Built AI-driven test-case generation pipelines from Azure DevOps user stories and acceptance criteria, expanding test coverage by 30% while reducing manual QA effort.'
        ]
      }
    ]
  },
  {
    id: 'cognizant',
    role: 'Senior Technical Writer',
    company: 'Cognizant Technology Solutions',
    period: 'March 2019 – March 2022',
    bullets: [
      'Authored and maintained product manuals and online help guides for the Softvision Suite (retail domain), improving customer satisfaction scores by 15%.',
      'Re-architected an 80-page user guide into a 10-page task-oriented quick reference, cutting helpdesk call volume by 8% in the following quarter.',
      'Engineered MadCap Flare macros and automation scripts, reclaiming 15% effort per documentation cycle and improving writer productivity by 25%.',
      'Revamped the online help system, driving a 40% reduction in support ticket volume.',
      'Instituted rigorous editing and proofreading processes, improving documentation clarity and coherence by 20%.',
      'Authored and executed 50+ manual test cases across Functional, UI, Smoke, and Regression scenarios, reducing production defects by 8%.',
      'Built the company’s first centralized QA defect knowledge base, accelerating defect reproducibility and testing turnaround by 25%.'
    ]
  },
  {
    id: 'capgemini',
    role: 'Technical Writer',
    company: 'Capgemini',
    period: 'March 2015 – March 2019',
    bullets: [
      'Delivered 30 user guides, installation guides, tutorials, and how-to articles in an Agile environment, expanding audience reach by 22%.',
      'Led a team of five technical writers across two enterprise products and 24 release cycles; ran editorial reviews, drove style-guide adoption, and reduced inconsistency findings in QA reviews by 12%.',
      'Implemented single-sourcing, context-sensitive help, and topic-based authoring using DITA and XML toolchains across both product lines.',
      'Standardized UI language, screen titles, error messages, and tooltips, improving interface clarity and reducing user-confusion findings in usability reviews.',
      'Established documentation review processes, minimalism principles, and style-guide governance frameworks across the team.'
    ]
  }
];

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-dark-950 transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">Experience</h2>
          <p className="text-slate-400">My professional journey and milestones.</p>
        </motion.div>

        <div className="space-y-16">
          {experiences.map((exp, index) => (
            <motion.div 
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative p-8 md:p-10 rounded-3xl bg-white/5 border border-white/5 hover:border-primary-500/20 transition-all shadow-none"
            >
              {/* Timeline Indicator / Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10">
                <div>
                   <div className="flex items-center gap-2 mb-1.5">
                     <Briefcase size={18} className="text-primary-400" />
                     <span className="text-sm font-mono text-primary-400 font-bold">{exp.period}</span>
                   </div>
                   <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                   <p className="text-lg text-secondary-400 font-semibold">{exp.company}</p>
                </div>
              </div>

              {/* Render subsections if present (e.g., Bounteous Accolite) */}
              {exp.subsections && (
                <div className="space-y-8">
                  {exp.subsections.map((sub, sIdx) => (
                    <div key={sIdx} className="space-y-3">
                      <h4 className="text-base font-bold text-primary-400 uppercase tracking-wider flex items-center gap-2">
                        <span className="w-1.5 h-3 bg-primary-500 rounded-full" />
                        {sub.title}
                      </h4>
                      <ul className="space-y-3 pl-4">
                        {sub.points.map((pt, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-3 text-slate-300 text-sm md:text-base leading-relaxed font-sans">
                            <span className="text-primary-500 mt-1.5 shrink-0 block w-1.5 h-1.5 rounded-full bg-primary-400" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {/* Render standard bullets if present (e.g., Cognizant and Capgemini) */}
              {exp.bullets && (
                <ul className="space-y-4">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-3 text-slate-300 text-sm md:text-base leading-relaxed font-sans">
                      <span className="text-primary-400 mt-1.5 shrink-0 block w-1.5 h-1.5 rounded-full bg-primary-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
