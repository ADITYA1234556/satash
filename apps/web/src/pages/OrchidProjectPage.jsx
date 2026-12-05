import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import TeamMembers from '@/components/TeamMembers.jsx';
import members from '@/data/membersPage.jsx';

const OrchidProjectPage = () => {
  const projectKey = 'orchid';
  const membersForProject = members.filter((m) => {
    const projects = Array.isArray(m.project) ? m.project : [m.project];
    return projects.includes(projectKey);
  });

  return (
    <>
      <Helmet>
        <title>51 Orchid Project - Satash Community Care</title>
        <meta
          name="description"
          content="51 Orchid Project is a structured residential setting in South Ockendon focused on safety, routine and personalised support for children and young people."
        />
      </Helmet>

      <div className="min-h-screen bg-satash-white-soft">
        <section className="bg-gradient-to-r from-satash-blue-600 to-satash-blue-700 text-white py-12">
          <div className="container mx-auto px-4">
            <Link to="/projects" className="inline-flex items-center gap-2 text-satash-blue-100 hover:text-white transition-colors mb-6">
              <ArrowLeft className="w-5 h-5" />
              Back to all projects
            </Link>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">51 Orchid Project</h1>
            <p className="text-xl text-satash-blue-100">A structured residential setting focused on safety, routine and personalised support.</p>
          </div>
        </section>

        <section className="container mx-auto px-4 py-16">
            <div className="grid gap-12 md:grid-cols-2 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="https://images.unsplash.com/photo-1598797369458-efbff9e6dc22?auto=format&fit=crop&w=800&q=80"
                alt="51 Orchid Project"
                className="rounded-[2rem] w-full h-[500px] object-cover shadow-soft border border-slate-200"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-3xl font-bold text-satash-blue-900 mb-3">About 51 Orchid Project</h2>
                <p className="text-slate-600 leading-relaxed">
                  51 Orchid Project is a structured residential setting focused on safety, routine and personalised support for children and young people, with close partnership with families and professionals.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-satash-blue-900 mb-3">Features</h3>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex gap-3"><span className="text-satash-green-500 font-bold">•</span> 24/7 staffed support in an accessible, structured home environment.</li>
                  <li className="flex gap-3"><span className="text-satash-green-500 font-bold">•</span> Individual risk and care planning.</li>
                  <li className="flex gap-3"><span className="text-satash-green-500 font-bold">•</span> Safeguarding-led practice with clear safeguarding pathways.</li>
                  <li className="flex gap-3"><span className="text-satash-green-500 font-bold">•</span> Family and professional collaboration.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-satash-blue-900 mb-3">Local links</h3>
                <p className="text-slate-600 leading-relaxed">
                  Located in South Ockendon, Essex, close to local shops, healthcare services and community facilities.
                </p>
              </div>

              <div className="pt-6 border-t border-slate-200">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-satash-green-400 px-8 py-4 text-base font-semibold text-satash-blue-900 shadow-soft hover:bg-satash-green-300 transition-colors"
                >
                  Contact us about this project
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
        <TeamMembers members={membersForProject} />
      </div>
    </>
  );
};

export default OrchidProjectPage;
