import React, { useState, useMemo } from 'react';
import { 
  Search, 
  MapPin, 
  Briefcase, 
  Clock, 
  Filter, 
  ChevronRight, 
  Bell, 
  Globe, 
  Send,
  Zap,
  TrendingUp,
  Building2,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast, Toaster } from 'sonner';
import { JOBS, Job } from './data/jobs';

// --- UI Components (Simplified Shadcn-like) ---

const Button = ({ className = '', variant = 'primary', ...props }: any) => {
  const variants: any = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-white text-blue-600 border border-blue-600 hover:bg-blue-50',
    outline: 'border border-gray-300 text-gray-700 hover:bg-gray-50',
    ghost: 'text-gray-600 hover:bg-gray-100'
  };
  return (
    <button 
      className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center justify-center gap-2 disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    />
  );
};

const Input = ({ className = '', ...props }: any) => (
  <input 
    className={`w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${className}`}
    {...props}
  />
);

const Badge = ({ children, className = '' }: any) => (
  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${className}`}>
    {children}
  </span>
);

// --- Sections ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">
              Habesha<span className="text-blue-600">Jobs</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-gray-600 hover:text-blue-600 font-medium">Find Jobs</a>
            <a href="#" className="text-gray-600 hover:text-blue-600 font-medium">Companies</a>
            <a href="#" className="text-gray-600 hover:text-blue-600 font-medium">Salaries</a>
            <Button variant="secondary" onClick={() => toast.success('Redirecting to post a job...')}>
              Post a Job
            </Button>
            <Button>Sign In</Button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              <a href="#" className="block text-gray-600 font-medium">Find Jobs</a>
              <a href="#" className="block text-gray-600 font-medium">Companies</a>
              <a href="#" className="block text-gray-600 font-medium">Salaries</a>
              <div className="flex flex-col gap-2 pt-4">
                <Button variant="outline">Sign In</Button>
                <Button>Post a Job</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const JobCard = ({ job }: { job: Job }) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer"
      onClick={() => toast.info(`Viewing details for ${job.title}`)}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex gap-4">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 font-bold text-xl border border-blue-100">
            {job.company.charAt(0)}
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{job.title}</h3>
            <p className="text-gray-500 flex items-center gap-1 text-sm">
              <Building2 className="w-3 h-3" /> {job.company}
            </p>
          </div>
        </div>
        <Badge className="bg-blue-100 text-blue-700">{job.type}</Badge>
      </div>

      <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
        <div className="flex items-center gap-1">
          <MapPin className="w-4 h-4" /> {job.location}
        </div>
        <div className="flex items-center gap-1">
          <Globe className="w-4 h-4" /> {job.category}
        </div>
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4" /> {job.postedAt}
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-top border-gray-50">
        <span className="text-green-600 font-semibold">{job.salary}</span>
        <Button variant="ghost" className="text-sm p-0 h-auto font-semibold">
          Apply Now <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const filteredJobs = useMemo(() => {
    return JOBS.filter(job => {
      const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           job.company.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'All' || job.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, categoryFilter]);

  const categories = ['All', 'IT & Software', 'Marketing', 'Engineering', 'Finance', 'Management', 'Media'];

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <Toaster position="top-right" />
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[450px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/31f448d8-cdf2-4b0f-a7a5-c2e375dc4754/hero-bg-4c5599fe-1770889088792.webp" 
            className="w-full h-full object-cover"
            alt="Addis Ababa Skyline"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-black/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white w-full">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <Badge className="bg-blue-500/20 text-blue-200 border border-blue-400/30 mb-4 backdrop-blur-sm">
              #1 Job Board in Ethiopia
            </Badge>
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
              Discover Your Next <span className="text-blue-400">Dream Career</span> in Ethiopia
            </h1>
            <p className="text-lg text-blue-100/80 mb-8 max-w-lg">
              Connecting Ethiopia's top talent with the most innovative companies. Daily job updates from Addis Ababa to Dire Dawa.
            </p>

            <div className="bg-white p-2 rounded-2xl shadow-xl flex flex-col md:flex-row gap-2 max-w-2xl">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type="text" 
                  placeholder="Job title or company..."
                  className="w-full pl-10 pr-4 py-3 text-gray-900 bg-transparent focus:outline-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="hidden md:block w-px h-10 bg-gray-200 my-auto" />
              <div className="flex-1 relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type="text" 
                  placeholder="City (e.g. Addis Ababa)"
                  className="w-full pl-10 pr-4 py-3 text-gray-900 bg-transparent focus:outline-none"
                  readOnly
                  value="All Locations"
                />
              </div>
              <Button className="py-3 px-8 text-lg rounded-xl">Search</Button>
            </div>
          </motion.div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar Filters */}
          <aside className="lg:col-span-3 space-y-8">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <Filter className="w-5 h-5 text-blue-600" /> Filters
              </h3>
              
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3 block">Categories</label>
                  <div className="space-y-2">
                    {categories.map(cat => (
                      <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                        <input 
                          type="radio" 
                          name="category" 
                          className="w-4 h-4 text-blue-600 focus:ring-blue-500" 
                          checked={categoryFilter === cat}
                          onChange={() => setCategoryFilter(cat)}
                        />
                        <span className={`text-gray-600 group-hover:text-blue-600 transition-colors ${categoryFilter === cat ? 'text-blue-600 font-medium' : ''}`}>
                          {cat}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-100">
                  <h4 className="font-semibold mb-4">Job Alerts</h4>
                  <p className="text-xs text-gray-500 mb-4">Get daily job notifications directly to your email.</p>
                  <div className="space-y-2">
                    <Input placeholder="name@email.com" className="text-sm" />
                    <Button className="w-full py-2 text-sm">
                      <Bell className="w-4 h-4" /> Notify Me
                    </Button>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-100">
                  <div className="bg-blue-600 rounded-xl p-4 text-white">
                    <div className="flex items-center gap-2 mb-2">
                      <Send className="w-5 h-5" />
                      <span className="font-bold">Telegram Channel</span>
                    </div>
                    <p className="text-xs text-blue-100 mb-3">Join 50,000+ Habesha job seekers on our official channel.</p>
                    <button 
                      onClick={() => window.open('https://t.me/habeshajobs', '_blank')}
                      className="w-full bg-white text-blue-600 py-2 rounded-lg text-sm font-bold hover:bg-blue-50 transition-colors"
                    >
                      Join Now
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="hidden lg:block relative rounded-2xl overflow-hidden h-64 shadow-sm border border-gray-100">
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/31f448d8-cdf2-4b0f-a7a5-c2e375dc4754/feature-image-1-666acbe5-1770889089088.webp" 
                className="w-full h-full object-cover"
                alt="Working in cafe"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4">
                <p className="text-white font-bold">Find remote work opportunities</p>
                <p className="text-gray-300 text-xs mt-1">Work for international companies from Ethiopia.</p>
              </div>
            </div>
          </aside>

          {/* Job Listings Area */}
          <div className="lg:col-span-9 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Job Listings</h2>
                <p className="text-gray-500 text-sm">Showing {filteredJobs.length} available jobs</p>
              </div>
              <div className="flex gap-2">
                <select className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Newest First</option>
                  <option>Oldest First</option>
                  <option>Salary High to Low</option>
                </select>
              </div>
            </div>

            <div className="grid gap-4">
              {filteredJobs.length > 0 ? (
                filteredJobs.map(job => (
                  <JobCard key={job.id} job={job} />
                ))
              ) : (
                <div className="bg-white p-12 rounded-2xl border border-dashed border-gray-300 text-center">
                  <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">No jobs found</h3>
                  <p className="text-gray-500">Try adjusting your search or filters to find what you're looking for.</p>
                  <Button 
                    variant="outline" 
                    className="mt-4 mx-auto"
                    onClick={() => { setSearchTerm(''); setCategoryFilter('All'); }}
                  >
                    Clear All Filters
                  </Button>
                </div>
              )}
            </div>

            {/* Pagination / Load More */}
            {filteredJobs.length > 0 && (
              <div className="flex justify-center pt-8">
                <Button variant="outline" className="px-12 py-3 rounded-xl border-2">
                  Load More Jobs
                </Button>
              </div>
            )}

            {/* Featured Section */}
            <div className="mt-12 bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 flex flex-col md:flex-row">
              <div className="md:w-1/2">
                <img 
                  src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/31f448d8-cdf2-4b0f-a7a5-c2e375dc4754/feature-image-2-c43421a6-1770889088665.webp" 
                  className="w-full h-full object-cover min-h-[300px]"
                  alt="Ethiopian team"
                />
              </div>
              <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-blue-600 mb-4">
                  <TrendingUp className="w-6 h-6" />
                  <span className="font-bold tracking-widest text-sm uppercase">Growth</span>
                </div>
                <h2 className="text-3xl font-extrabold mb-6">Are you a Business Hiring Talent?</h2>
                <p className="text-gray-600 mb-8 text-lg">
                  Reach the best professionals in Ethiopia. Post your job openings and find your next star employee today.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button className="px-8 py-3 rounded-xl bg-gray-900 hover:bg-black">Post a Job Now</Button>
                  <Button variant="outline" className="px-8 py-3 rounded-xl">Pricing Plans</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <Briefcase className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">HabeshaJobs</span>
              </div>
              <p className="text-gray-500 text-sm">
                The leading daily job portal in Ethiopia, dedicated to providing the latest career opportunities to job seekers nationwide.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                  <Zap className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                  <Globe className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-6">For Candidates</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-blue-600">Browse Jobs</a></li>
                <li><a href="#" className="hover:text-blue-600">Applied Jobs</a></li>
                <li><a href="#" className="hover:text-blue-600">Job Alerts</a></li>
                <li><a href="#" className="hover:text-blue-600">Career Advice</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6">For Employers</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-blue-600">Post a Job</a></li>
                <li><a href="#" className="hover:text-blue-600">Browse Resumes</a></li>
                <li><a href="#" className="hover:text-blue-600">Employer Dashboard</a></li>
                <li><a href="#" className="hover:text-blue-600">Pricing</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6">Support</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-blue-600">Contact Us</a></li>
                <li><a href="#" className="hover:text-blue-600">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-blue-600">Terms of Service</a></li>
                <li><a href="#" className="hover:text-blue-600">FAQ</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">
              © 2024 HabeshaJobs Ethiopia. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              Built with <span className="text-red-500">❤</span> for the Ethiopian Tech Ecosystem
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}