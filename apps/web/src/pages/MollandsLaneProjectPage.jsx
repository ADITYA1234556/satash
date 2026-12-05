import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const MollandsLaneProjectPage = () => {
  return (
    <>
      <Helmet>
        <title>109-111 Mollands Lane - Satash Community Care</title>
        <meta
          name="description"
          content="109-111 Mollands Lane offers two four-bedroom supported living homes with ensuite and wash facilities, large gardens, private parking, and personalised support for adults with learning disabilities."
        />
      </Helmet>

      <div className="min-h-screen bg-satash-white-soft">
        <section className="bg-gradient-to-r from-satash-blue-600 to-satash-blue-700 text-white py-12">
          <div className="container mx-auto px-4">
            <Link to="/projects" className="inline-flex items-center gap-2 text-satash-blue-100 hover:text-white transition-colors mb-6">
              <ArrowLeft className="w-5 h-5" />
              Back to all projects
            </Link>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">109-111 Mollands Lane</h1>
            <p className="text-xl text-satash-blue-100">Two four-bedroom supported living homes with a strong focus on independence, comfort and community integration.</p>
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
                alt="109-111 Mollands Lane"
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
                <h2 className="text-3xl font-bold text-satash-blue-900 mb-3">About 109-111 Mollands Lane</h2>
                <p className="text-slate-600 leading-relaxed">
                  109 and 111 Mollands Lane together make up the Mollands Lane Project, providing homely supported living for adults with learning disabilities. The houses have large gardens, spacious communal areas and private rooms designed for comfort and dignity, with a focus on accessibility, choice and community participation.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-satash-blue-900 mb-3">Features</h3>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex gap-3"><span className="text-satash-green-500 font-bold">•</span> 109: four bedrooms; one ground-floor room with walk-in shower and three first-floor ensuite rooms.</li>
                  <li className="flex gap-3"><span className="text-satash-green-500 font-bold">•</span> 111: four bedrooms; two ground-floor rooms with wash/wet room facilities and two first-floor ensuite rooms.</li>
                  <li className="flex gap-3"><span className="text-satash-green-500 font-bold">•</span> Comfortable lounges, dining room, kitchen, office / staff handover room and activity room.</li>
                  <li className="flex gap-3"><span className="text-satash-green-500 font-bold">•</span> Large private gardens front and back with secure parking.</li>
                  <li className="flex gap-3"><span className="text-satash-green-500 font-bold">•</span> CQC registered care with 24-hour staff support and personalised life plans.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-satash-blue-900 mb-3">Local links</h3>
                <p className="text-slate-600 leading-relaxed">
                  Located in South Ockendon, the homes are within easy reach of local shops, doctors, dentists, community centres and public transport. Ockendon train station is under one mile away, and Upminster tube is also accessible.
                </p>
              </div>

              <div className="pt-6 border-t border-slate-200">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-satash-green-400 px-8 py-4 text-base font-semibold text-satash-blue-900 shadow-soft hover:bg-satash-green-300 transition-colors"
                >
                  Contact us about these homes
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default MollandsLaneProjectPage;
