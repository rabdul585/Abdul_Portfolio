import React from 'react';
import { motion } from 'framer-motion';

const skills = [
  {
    category: "Generative AI & Agentic Workflows",
    items: ["LangChain", "LangGraph", "RAG", "Graph RAG", "Knowledge Graphs", "OpenAI GPT", "Claude", "LLM Prompting", "Vector Embeddings", "AI Agents"]
  },
  {
    category: "Technical Documentation",
    items: ["User Guides", "API Docs", "SDK Guides", "Developer Docs", "Runbooks", "Release Notes", "Administration Guides", "Onboarding Help", "SEO", "Flowcharts"]
  },
  {
    category: "Docs-as-Code & Structured XML",
    items: ["MkDocs", "Markdown", "Git & GitHub Workflows", "DITA", "XML Toolchains", "Single-sourcing", "Topic-based Authoring", "OpenAPI 3.0", "Swagger UI", "REST Endpoints"]
  },
  {
    category: "Programming & QA Validation",
    items: ["Python (Scripting & AI)", "FastAPI", "HTML5", "CSS", "JavaScript", "XML", "UAT / Sanity / Smoke", "Regression", "Chrome DevTools (CSS/XPath)", "Azure DevOps", "AI Test-case Gen"]
  },
  {
    category: "Authoring & PM Tools",
    items: ["MadCap Flare", "Arbortext XML editor", "Office 365", "SharePoint", "VS Code", "Cursor", "Jira"]
  }
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-dark-900 relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-bold text-white mb-4"
          >
            Technical Arsenal
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 max-w-2xl mx-auto"
          >
            The tools and technologies I use to build scalable automation and intuitive interfaces.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((group, groupIdx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: groupIdx * 0.2 }}
              className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-white/5 hover:border-primary-500/30 transition-colors shadow-none"
            >
              <h3 className="text-xl font-semibold text-white mb-6 border-b border-white/10 pb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(139,92,246,0.15)", borderColor: "rgba(139,92,246,0.3)" }}
                    className="px-3 py-1.5 rounded-md bg-white/5 text-slate-300 text-sm border border-white/5 cursor-default transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
