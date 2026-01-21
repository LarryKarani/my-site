import { motion } from 'framer-motion';
import { experience } from '../data/projects';
import { Calendar, MapPin, Briefcase } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Work History</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            My professional journey in software engineering.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-slate-200 hidden md:block"></div>

          <div className="space-y-12">
            {experience.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 rounded-full bg-blue-600 border-4 border-white shadow-sm mt-1.5 hidden md:block"></div>

                <div className="flex-1"></div>
                
                <div className="flex-1 w-full">
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                    <div className="flex flex-col gap-2 mb-4">
                      <h3 className="text-xl font-bold text-slate-900">{job.role}</h3>
                      <div className="flex items-center gap-2 text-blue-600 font-medium">
                        <Briefcase size={16} />
                        <span>{job.company}</span>
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                        <div className="flex items-center gap-1">
                          <Calendar size={14} />
                          <span>{job.period}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin size={14} />
                          <span>{job.location}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-slate-600 mb-4 text-sm leading-relaxed">
                      {job.description}
                    </p>

                    <ul className="space-y-2 mb-4">
                      {job.achievements.map((achievement, i) => (
                        <li key={i} className="text-sm text-slate-600 flex gap-2">
                          <span className="text-blue-500 mt-1.5">•</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
                      {job.stack.map(tech => (
                        <span key={tech} className="px-2 py-1 bg-slate-50 text-slate-600 text-xs rounded-md font-medium border border-slate-100">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
