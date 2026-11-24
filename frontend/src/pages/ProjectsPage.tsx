import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { api } from '../services/api.js';
import { Project } from '../types/index.js';
import { SectionHeading } from '../components/common/SectionHeading.js';

const CATEGORIES = ['All', 'Full-Stack', 'Systems & Backend', 'Mobile', 'Cloud & DevOps', 'Research'];

export const ProjectsPage: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    async function fetchProjects() {
      setLoading(true);
      try {
        const data = await api.getProjects(selectedCategory, searchQuery);
        setProjects(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Failed to load projects:', err);
      } finally {
        setLoading(false);
      }
    }
    const timeout = setTimeout(fetchProjects, 150);
    return () => clearTimeout(timeout);
  }, [selectedCategory, searchQuery]);

  return (
    <div className="space-y-10 sm:space-y-14">
      <SectionHeading
        kicker="Featured Portfolio"
        title="Projects & Case Studies"
        subtitle="A collection of production software systems, distributed services, and web applications engineered for scale."
      />

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-6 border-b border-neutral-800">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-mono font-medium transition-colors ${
                selectedCategory === cat
                  ? 'bg-orange-500 text-white font-semibold'
                  : 'bg-[#121215] text-neutral-400 hover:text-white border border-neutral-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search projects or stack..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-8 py-2 text-xs font-mono rounded-full border border-neutral-800 bg-[#121215] text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-orange-500 transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Projects Grid */}
      {loading ? (
        <div className="py-20 text-center font-mono text-xs text-neutral-500">
          Loading engineering systems...
        </div>
      ) : projects.length === 0 ? (
        <div className="py-16 text-center space-y-2 border border-dashed border-neutral-800 rounded-3xl p-8">
          <p className="text-sm text-neutral-400">No projects found matching the filter.</p>
          <button
            onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
            className="text-xs font-mono text-orange-400 hover:underline"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((proj, idx) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
            >
              <Link
                to={`/projects/${proj.slug}`}
                className="group block rounded-3xl overflow-hidden bg-[#121215] border border-neutral-800/80 hover:border-neutral-600 transition-all duration-300 shadow-xl h-full"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-neutral-900 relative">
                  <img
                    src={proj.thumbnailUrl}
                    alt={proj.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter contrast-105 brightness-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121215] via-transparent to-transparent opacity-90" />
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-orange-600 text-white font-semibold inline-block mb-2">
                      {proj.category}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold leading-snug group-hover:text-orange-400 transition-colors">
                      {proj.title}
                    </h3>
                  </div>
                </div>

                <div className="p-5 space-y-2.5">
                  <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                    {proj.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proj.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-900 text-neutral-400 border border-neutral-800"
                      >
                        {tech}
                      </span>
                    ))}
                    {proj.technologies.length > 3 && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 text-neutral-500">
                        +{proj.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500 pt-3 border-t border-neutral-800/80">
                    <span className="text-neutral-400">{proj.status}</span>
                    <span className="text-orange-400 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                      Case study →
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};
