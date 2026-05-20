import React from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, ExternalLink, CheckCircle } from 'lucide-react';

interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  credentialLink?: string;
  skills?: string[];
  image?: string;
}

const certifications: Certification[] = [
  {
    id: 'google-genai',
    title: 'Google Generative AI Leader',
    issuer: 'Google',
    date: '2024',
    image: 'https://ui-avatars.com/api/?name=G&background=4285F4&color=fff',
    skills: ['Generative AI', 'Leadership', 'AI Strategy']
  },
  {
    id: 'tech-writing',
    title: 'Technical Writing',
    issuer: 'Google / Coursera',
    date: 'Sep 2021',
    credentialId: 'KYMMESHC4TZL',
    image: 'https://ui-avatars.com/api/?name=C&background=0056D2&color=fff',
    skills: ['Technical Documentation', 'API Reference', 'Docs-as-Code']
  },
  {
    id: 'ux-design',
    title: 'UX Design Professional',
    issuer: 'Google / Coursera',
    date: 'Oct 2021',
    credentialId: '57HU3KSU6UZD',
    image: 'https://ui-avatars.com/api/?name=C&background=0056D2&color=fff',
    skills: ['UX Design', 'Figma', 'Prototyping']
  },
  {
    id: 'azure',
    title: 'Microsoft Certified Azure Fundamentals (AZ-900)',
    issuer: 'Microsoft',
    date: 'Mar 2022',
    credentialId: '992788519',
    image: 'https://ui-avatars.com/api/?name=M&background=00A4EF&color=fff',
    skills: ['Cloud Computing', 'Azure Services', 'Cloud Security']
  },
  {
    id: 'genai-architect',
    title: 'Generative AI Architect',
    issuer: 'Social Eagle',
    date: '2024',
    image: 'https://ui-avatars.com/api/?name=SE&background=3B82F6&color=fff',
    skills: ['RAG', 'Graph RAG', 'Agentic Workflows']
  },
  {
    id: 'aws-genai',
    title: 'AWS Generative AI Developer Professional',
    issuer: 'AWS',
    date: 'In Progress',
    image: 'https://ui-avatars.com/api/?name=AWS&background=FF9900&color=fff',
    skills: ['Bedrock', 'SageMaker', 'LLM Fine-Tuning']
  }
];

const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-24 bg-dark-900 transition-colors duration-300 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-bold text-white mb-4"
          >
            Licenses & Certifications
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 max-w-2xl mx-auto"
          >
            Continuous learning is part of my DNA. Here are the credentials backing my expertise.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-primary-500/30 transition-all hover:bg-white/[0.07] flex flex-col h-full shadow-none font-sans"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center border border-white/10 text-white font-bold overflow-hidden">
                    {cert.image ? (
                        <img src={cert.image} alt={cert.issuer} className="w-full h-full object-cover opacity-80" />
                    ) : (
                        <Award size={20} className="text-primary-400" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm leading-tight group-hover:text-primary-400 transition-colors">
                        {cert.issuer}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5">
                        <Calendar size={10} />
                        <span>Issued {cert.date}</span>
                    </div>
                  </div>
                </div>
              </div>

              <h4 className="text-lg font-semibold text-slate-200 mb-2 leading-snug">
                {cert.title}
              </h4>

              {cert.credentialId && (
                <div className="text-xs text-slate-500 font-mono mb-3 bg-black/20 inline-block px-2 py-1 rounded self-start">
                    ID: {cert.credentialId}
                </div>
              )}

              {cert.skills && (
                <div className="flex flex-wrap gap-1.5 mt-auto pt-4 border-t border-white/5">
                  {cert.skills.map(skill => (
                    <span key={skill} className="px-2 py-0.5 rounded text-[10px] font-medium bg-secondary-500/10 text-secondary-400 border border-secondary-500/20">
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              {cert.credentialLink && (
                  <a 
                    href={cert.credentialLink} 
                    target="_blank" 
                    rel="noreferrer"
                    className="mt-4 flex items-center gap-1 text-xs text-primary-400 hover:text-primary-300 transition-colors self-start"
                  >
                      Show Credential <ExternalLink size={10} />
                  </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;