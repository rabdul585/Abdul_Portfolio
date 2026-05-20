import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Github, 
  Search, 
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { Project } from '../types';

const projects: Project[] = [
  {
    id: 'kb-graph-rag',
    title: 'Knowledge Graph vs Traditional RAG Knowledge Base',
    description: 'A comparison of Knowledge Graph (KG Graph) vs Traditional Graph RAG. Designed as a retrieval system for enterprise-grade intelligence models requiring advanced entity-aware reasoning and relationship mapping.',
    tech: ['Knowledge Graph', 'Neo4j', 'RAG', 'LangChain', 'Python'],
    link: 'https://github.com/rabdul585/Knowledge-Graph',
    image: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=1600&auto=format&fit=crop',
    category: 'RAG & Graph'
  },
  {
    id: 'ticket-classifier',
    title: 'Langgraph-IT-Ticket_Production-Grade',
    description: 'This project is a production-aware AI support ticket classifier. It takes a raw customer support ticket as input and returns a structured classification: detailing what type of issue it is, which team should prioritize it, urgency ratings, and sentiment analysis.',
    tech: ['LangGraph', 'FastAPI', 'Python 3.11', 'OpenAI GPT', 'JSON Schema'],
    link: 'https://github.com/rabdul585/Langgraph-IT-Ticket_Production-Grade',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1600&auto=format&fit=crop',
    category: 'Multiagent Systems'
  },
  {
    id: 'self-healing-coder',
    title: 'Self Healing Coder Agent',
    description: 'A self-healing, multi-agent AI system that takes a plain-English feature request and automatically generates, tests, and reviews production-quality Python code — retrying and learning from its own mistakes until the code is approved.',
    tech: ['LangGraph', 'OpenRouter', 'Streamlit', 'Python 3.11+', 'Software Agents'],
    link: 'https://github.com/rabdul585/Langgraph-Coder',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1600&auto=format&fit=crop',
    category: 'Agentic GenAI'
  },
  {
    id: 'rag-aws-chatbot',
    title: 'RAG AWS Chatbot',
    description: 'An enterprise-grade Retrieval-Augmented Generation (RAG) chatbot deployed on AWS utilizing foundational systems and secure vector stores for multi-document enterprise intelligence.',
    tech: ['RAG', 'AWS Bedrock', 'Pinecone', 'Python', 'LangChain'],
    link: 'https://github.com/rabdul585/RAG_AWS_chatbot',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1600&auto=format&fit=crop',
    category: 'AWS Cloud RAG'
  }
];

const Projects: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProjects = projects.filter(project => {
    const term = searchTerm.toLowerCase();
    return project.title.toLowerCase().includes(term) ||
      project.description.toLowerCase().includes(term) ||
      project.tech.some(t => t.toLowerCase().includes(term)) ||
      (project.category && project.category.toLowerCase().includes(term));
  });

  return (
    <section id="projects" className="py-24 bg-dark-950 relative overflow-hidden min-h-screen transition-all duration-300">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary-500/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
              Featured Projects
            </h2>
            <p className="text-slate-400 text-lg mb-8">
              Showcase of production-grade Generative AI Solutions, Multi-Agent pipelines, and RAG architectures.
            </p>
          </motion.div>

          <div className="relative w-full max-w-xl mx-auto group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary-500 transition-colors" size={20} />
            <input
              type="text"
              placeholder="Search by title, technology, or topic..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-900 border border-white/10 rounded-2xl text-white placeholder:text-slate-500 focus:outline-none focus:border-primary-500/50 focus:ring-4 focus:ring-primary-500/5 transition-all text-sm shadow-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                className="group flex flex-col bg-slate-900/40 backdrop-blur-sm border border-white/10 rounded-[2rem] overflow-hidden hover:border-primary-500/40 transition-all duration-500 shadow-none hover:shadow-xl hover:shadow-primary-500/10"
              >
                <div className="aspect-[16/10] relative overflow-hidden bg-slate-800">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-60" />
                  
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1.5 rounded-xl bg-black/75 backdrop-blur-xl border border-white/10 text-[10px] font-bold text-primary-400 uppercase tracking-widest shadow-none">
                      {project.category}
                    </span>
                  </div>
                  
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <div className="flex gap-2">
                       <a 
                         href={project.link} 
                         target="_blank" 
                         rel="noreferrer" 
                         className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/10 transition-all shadow-none"
                         title="View on GitHub"
                       >
                         <Github size={18} />
                       </a>
                    </div>
                  </div>
                </div>

                <div className="p-8 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-3 group-hover:text-primary-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>
                  
                  <div>
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tech.map((tag) => (
                        <span key={tag} className="text-[10px] font-bold text-slate-300 bg-white/5 px-2.5 py-1 rounded-lg border border-white/5">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-6 border-t border-white/5">
                      <a 
                        href={project.link} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center justify-between w-full text-sm font-bold text-white group/link"
                      >
                        <span className="group-hover/link:text-primary-400 transition-colors">
                          View Code Repository
                        </span>
                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover/link:bg-primary-500 group-hover/link:text-white transition-all duration-300">
                          <ArrowRight size={16} className="transform group-hover/link:translate-x-0.5 transition-transform" />
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProjects.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-24 text-slate-500"
          >
            <div className="p-6 rounded-3xl bg-white/5 mb-6">
              <Search size={48} className="text-slate-600" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">No results found</h3>
            <p className="text-slate-400">Try adjusting your search query to find your required software project.</p>
            <button 
              onClick={() => setSearchTerm('')}
              className="mt-6 px-6 py-2.5 rounded-xl bg-primary-600/20 text-primary-400 hover:bg-primary-600/30 transition-all text-sm font-bold"
            >
              Reset Search Filter
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Projects;

