import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Bot, Terminal, Coffee, Network , Workflow , BrainCircuit} from 'lucide-react';

const highlights = [
  { icon: BookOpen, label: "Technical Documentation", color: "text-blue-600 dark:text-blue-400" },
  { icon: BrainCircuit, label: "Automation & AI Workflows", color: "text-purple-600 dark:text-purple-400" },
  { icon: Network, label: "Langraph MultiAgent Application", color: "text-green-600 dark:text-green-400" },
  { icon: Bot, label: "Autogen Based Automation ", color: "text-purple-600 dark:text-purple-400" },
  { icon: Terminal, label: "RAG", color: "text-blue-600 dark:text-blue-400" },
  { icon: Workflow, label: "N8N Workflow", color: "text-slate-600 dark:text-slate-400" },
  { icon: Coffee, label: "Micro-SaaS Experiments", color: "text-orange-600 dark:text-orange-400" },
];

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative bg-dark-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white">
                Bridging the Gap Between <br/>
                <span className="text-secondary-400">Humans</span> and <span className="text-primary-500">Machines</span>
              </h2>
            </div>
            
            <div className="mb-8 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-bold uppercase tracking-widest animate-pulse shadow-none">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              Immediate Joiner
            </div>

            <div className="space-y-4 text-slate-300 leading-relaxed text-lg">
              <p>
                I am a Senior Technical Writer & GenAI Solutions Architect with a decade of expertise in enterprise documentation 
                and a deep specialization in building production-grade Generative AI solutions. 
              </p>
              <p>
                My focus lies in architecting RAG-based systems, agentic AI workflows, and LLM-driven automation pipelines. 
                I combine structured authoring (DITA/XML, Docs-as-Code) with advanced GenAI development to build intelligent 
                knowledge systems that solve real-world complex problems for Fortune 500 companies.
              </p>
            </div>
            
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 transition-colors"
                >
                  <item.icon className={`w-5 h-5 ${item.color}`} />
                  <span className="text-sm font-medium text-slate-300">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative">
             <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl blur-3xl opacity-20" />
             <div className="relative bg-slate-900 shadow-none p-8 rounded-2xl border border-white/10">
                <div className="flex flex-col gap-6">
                   <h3 className="text-xl font-bold text-white">Journey so far</h3>
                   <div className="space-y-6">                      
                      <div className="flex gap-4">
                         <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center shrink-0 text-white font-bold border border-white/10">2022</div>
                         <div>
                            <h4 className="text-white font-medium">Bounteous Accolite</h4>
                            <p className="text-sm text-slate-400">Content Strategist — Generative AI, engineering hybrid RAG/Graph RAG pipelines, FastAPI hubs, and Authored and maintained API documentation, user guides, and SDK guides for enterprise applications, driving 35% client adoption uplift through developer-focused onboarding flows and structured reference architecture.</p>
                         </div>
                      </div>
                      <div className="flex gap-4">
                         <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center shrink-0 text-white font-bold border border-white/10">2019</div>
                         <div>
                            <h4 className="text-white font-medium">Cognizant</h4>
                            <p className="text-sm text-slate-400">Senior Technical Writer managing structured XML/DITA systems, QA validations, and automated user doc macros. Authored and maintained product manuals and online help guides for the Softvision Suite (retail domain), improved customer satisfaction scores by 15%.</p>
                         </div>
                      </div>
                      <div className="flex gap-4">
                         <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center shrink-0 text-white font-bold border border-white/10">2015</div>
                         <div>
                            <h4 className="text-white font-medium">Capgemini </h4>
                            <p className="text-sm text-slate-400">Started technical writing career specializing in topic-based, Context Senstive Help, single-source authoring.
                            Delivered 30 user guides, installation guides, tutorials, and how-to articles in an Agile environment, expanding audience reach by 22%.</p>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;