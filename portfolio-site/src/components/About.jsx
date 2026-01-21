import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const skills = [
  "React Native", "React.js", "Next.js", "TypeScript", 
  "JavaScript (ES6+)", "Redux Toolkit", "Tailwind CSS",
  "Node.js", "GraphQL", "Python", "Git & GitHub", "CI/CD"
];

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Profile</h2>
             <h3 className="text-xl font-semibold text-blue-600 mb-4">Software Engineer with 7+ Years Experience</h3>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              I am a seasoned Software Engineer with 7+ years of experience building scalable web and mobile applications using <span className="font-semibold text-slate-900">React</span>, <span className="font-semibold text-slate-900">React Native</span>, <span className="font-semibold text-slate-900">Next.js</span>, and <span className="font-semibold text-slate-900">TypeScript</span>.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              I have a proven track record of delivering high-impact features that drive business growth, improve user engagement, and exceed performance targets in the fintech and gaming industries. I specialize in architecting complex systems, from player management platforms to digital insurance solutions.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              {skills.map((skill, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle2 className="text-blue-500 w-5 h-5 flex-shrink-0" />
                  <span className="text-slate-700">{skill}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-2xl transform rotate-3 scale-105 opacity-20"></div>
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 relative z-10">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Key Achievements</h3>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold flex-shrink-0">1</span>
                  <p className="text-slate-600">35% increase in online policy purchases at Old Mutual.</p>
                </li>
                <li className="flex gap-3">
                  <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold flex-shrink-0">2</span>
                  <p className="text-slate-600">Reduced manual oversight by 70% with Activo asset management.</p>
                </li>
                <li className="flex gap-3">
                  <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold flex-shrink-0">3</span>
                  <p className="text-slate-600">Increased user engagement by 60% for American Swiss E-commerce.</p>
                </li>
                <li className="flex gap-3">
                  <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold flex-shrink-0">4</span>
                  <p className="text-slate-600">Improved operational efficiency by 40% with custom data tools.</p>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
