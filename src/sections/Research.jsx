
import { motion } from 'framer-motion';
import {
  Satellite,
  Droplets,
  Sprout,
  Code,
  Database,
  Map,
  Award,
  UserCheck,
  BarChart3,
  Globe,
  FileText,
  BrainCircuit,
  TrendingUp,
  Layers
} from 'lucide-react';

const Research = () => {
  return (
    <section className="py-24 bg-academic-bg border-y border-gray-200" id="research">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-agri text-sm font-bold mb-4">
            <Sprout size={16} /> Featured Research
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-[#1E3A8A] mb-4">
            Research Case Studies
          </h2>

          <p className="text-md text-gray-500 max-w-3xl mx-auto">
            Exploring the intersection of Artificial Intelligence, Earth Observation, and Data-Driven Sustainable Development.
          </p>
        </motion.div>

        {/* ========================================================= */}
        {/* RESEARCH 01: AGRISCOPE */}
        {/* ========================================================= */}

        <div className="mb-24">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="bg-[#1E3A8A] text-white text-sm font-bold px-3 py-1 rounded-md">
              Research 01
            </span>

            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
              AgriScope — GeoAI-Based Smart Irrigation & Crop Monitoring
            </h3>
          </div>

          <p className="text-md text-gray-500 mb-8">
            Collaborative Final Year Research Project at{' '}
            <strong className="text-gray-700">
              COMSATS University Islamabad, Vehari Campus
            </strong>{' '}
            • Supervised by{' '}
            <strong className="text-gray-700">
              Dr. Rab Nawaz Bashir
            </strong>
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">

            {/* Research Problem & Contributions */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-8"
            >

              <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
                <h4 className="text-xl font-bold text-[#1E3A8A] mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-[#1E3A8A] text-white flex items-center justify-center text-sm">
                    01
                  </span>
                  Research Problem & Context
                </h4>

                <p className="text-gray-600 leading-relaxed mb-4 text-sm">
                  Farmers in Southern Punjab (Vehari) often depend on traditional irrigation practices. Limited access to crop-health monitoring and data-driven irrigation recommendations leads to inefficient groundwater use and unnecessary energy consumption.
                </p>

                <p className="text-gray-600 leading-relaxed text-sm">
                  AgriScope explores how satellite imagery, environmental data, and machine learning can support informed agricultural water management. Field observations and soil-moisture measurements were collected across <strong>30 agricultural fields</strong> to validate model predictions.
                </p>
              </div>

              <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
                <h4 className="text-xl font-bold text-[#1E3A8A] mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-[#1E3A8A] text-white flex items-center justify-center text-sm">
                    02
                  </span>
                  My Research Contributions
                </h4>

                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-gray-600 text-sm">
                    <UserCheck size={18} className="text-green-500 shrink-0 mt-0.5" />
                    Processing and analysing Sentinel-2 multispectral satellite imagery.
                  </li>

                  <li className="flex items-start gap-3 text-gray-600 text-sm">
                    <UserCheck size={18} className="text-green-500 shrink-0 mt-0.5" />
                    Working on NDVI-based vegetation analysis and crop coefficient (Kc) estimation.
                  </li>

                  <li className="flex items-start gap-3 text-gray-600 text-sm">
                    <UserCheck size={18} className="text-green-500 shrink-0 mt-0.5" />
                    Participating in agricultural field-data collection and ground-truth validation.
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Methodology Pipeline */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm flex flex-col justify-center"
            >
              <h4 className="text-xl font-bold text-[#1E3A8A] mb-6 border-b pb-4">
                Methodology Pipeline
              </h4>

              <div className="space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-300 before:to-transparent">

                <div className="relative flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 z-10">
                    <Satellite size={20} />
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg flex-1 border border-gray-100">
                    <h5 className="font-bold text-gray-800 text-sm">
                      Satellite Data Acquisition
                    </h5>
                    <p className="text-xs text-gray-500">
                      Sentinel-2 imagery & NDVI calculation.
                    </p>
                  </div>
                </div>

                <div className="relative flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 z-10">
                    <Map size={20} />
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg flex-1 border border-gray-100">
                    <h5 className="font-bold text-gray-800 text-sm">
                      Crop Water Modeling
                    </h5>
                    <p className="text-xs text-gray-500">
                      FAO-56 ET₀ & Crop Coefficients (Kc).
                    </p>
                  </div>
                </div>

                <div className="relative flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center shrink-0 z-10">
                    <Database size={20} />
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg flex-1 border border-gray-100">
                    <h5 className="font-bold text-gray-800 text-sm">
                      Machine Learning (GeoAI)
                    </h5>
                    <p className="text-xs text-gray-500">
                      Random Forest, XGBoost & SHAP.
                    </p>
                  </div>
                </div>

                <div className="relative flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0 z-10">
                    <Droplets size={20} />
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg flex-1 border border-gray-100">
                    <h5 className="font-bold text-gray-800 text-sm">
                      Irrigation Advisory
                    </h5>
                    <p className="text-xs text-gray-500">
                      7-day soil-water balance planner.
                    </p>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>

          {/* AgriScope Impact Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-[#1E3A8A] rounded-2xl p-8 md:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-lg"
          >
            <div className="max-w-2xl">
              <h4 className="text-xl font-bold mb-3 flex items-center gap-2">
                <Award className="text-gold" />
                Research Significance & SDG Alignment
              </h4>

              <p className="text-blue-100 text-sm leading-relaxed mb-5">
                Demonstrates the potential of GeoAI and Earth observation to optimize groundwater usage, improve crop-water productivity, and build climate resilience in arid agricultural regions.
              </p>

              <div className="flex flex-wrap gap-3">
                <span className="bg-white/10 border border-white/20 px-3 py-1.5 rounded-lg text-xs font-semibold">
                  SDG 2: Zero Hunger
                </span>
                <span className="bg-white/10 border border-white/20 px-3 py-1.5 rounded-lg text-xs font-semibold">
                  SDG 6: Clean Water
                </span>
                <span className="bg-white/10 border border-white/20 px-3 py-1.5 rounded-lg text-xs font-semibold">
                  SDG 13: Climate Action
                </span>
              </div>
            </div>

            <div className="shrink-0">
              <a
                href="https://github.com/AbeeraEjaz/agriscope-main"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 bg-white text-[#1E3A8A] px-6 py-3.5 rounded-lg hover:bg-gray-100 transition-colors font-bold text-sm shadow-md"
              >
                <Code size={18} />
                Explore Research Repository
              </a>
            </div>
          </motion.div>
        </div>

        {/* ========================================================= */}
        {/* RESEARCH 02: DEVPULSE AI */}
        {/* ========================================================= */}

        <div className="pt-16 border-t border-gray-200">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="bg-purple-700 text-white text-sm font-bold px-3 py-1 rounded-md">
              Research 02
            </span>

            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
              DevPulse AI — Socio-Economic Policy Simulator & HDI Forecasting Engine
            </h3>
          </div>

          <p className="text-md text-gray-500 mb-8">
            Applied AI for International Development • Machine Learning on World Bank Datasets across{' '}
            <strong className="text-gray-700">265+ Economies</strong>
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">

            {/* Problem & Context */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between"
            >
              <div>
                <h4 className="text-xl font-bold text-[#1E3A8A] mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-purple-700 text-white flex items-center justify-center text-sm">
                    01
                  </span>
                  Executive Overview & The Problem
                </h4>

                <p className="text-gray-600 leading-relaxed mb-4 text-sm">
                  International development policy requires identifying interventions that yield the highest socio-economic returns. Policymakers face complex trade-offs when allocating limited capital across education, healthcare, and digital infrastructure.
                </p>

                <p className="text-gray-600 leading-relaxed mb-4 text-sm">
                  <strong>DevPulse AI</strong> addresses this challenge by decoding the non-linear drivers of national development. The platform ingests two decades of verified indicators across 265+ economies and trains <strong>Explainable Machine Learning models</strong> (Random Forest & Gradient Boosting) to forecast Human Development Index (HDI) trajectories.
                </p>

                <p className="text-gray-600 leading-relaxed text-sm">
                  By providing a real-time <strong>Parametric "What-If" Simulator</strong>, the platform empowers researchers to test counterfactual policy interventions and instantly visualize projected impacts on GDP per capita and HDI tiers.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-100 flex flex-wrap gap-2">
                <span className="bg-purple-50 text-purple-700 text-xs font-medium px-2.5 py-1 rounded-md">
                  Python
                </span>
                <span className="bg-purple-50 text-purple-700 text-xs font-medium px-2.5 py-1 rounded-md">
                  Scikit-Learn
                </span>
                <span className="bg-purple-50 text-purple-700 text-xs font-medium px-2.5 py-1 rounded-md">
                  World Bank API
                </span>
                <span className="bg-purple-50 text-purple-700 text-xs font-medium px-2.5 py-1 rounded-md">
                  Explainable AI (XAI)
                </span>
              </div>
            </motion.div>

            {/* Methodology & Contributions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm"
            >
              <h4 className="text-xl font-bold text-[#1E3A8A] mb-6 border-b pb-4">
                Analytical Framework & Core Modules
              </h4>

              <div className="space-y-5">

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                    <Layers size={20} />
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-800 text-sm">
                      Global Indicator ETL Pipeline
                    </h5>
                    <p className="text-xs text-gray-500 mt-1">
                      Automated extraction, cleaning, and imputation of 5,000+ verified country-year records, standardizing UNDP-aligned composite HDI scores via geometric means.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                    <BrainCircuit size={20} />
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-800 text-sm">
                      Explainable AI (XAI) Priority Ranking
                    </h5>
                    <p className="text-xs text-gray-500 mt-1">
                      Mathematically reveals which sector investments (e.g., adult literacy vs. digital access) exert the highest leverage on human well-being using feature importance.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                    <TrendingUp size={20} />
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-800 text-sm">
                      Parametric "What-If" Forecasting
                    </h5>
                    <p className="text-xs text-gray-500 mt-1">
                      Interactive real-time sliders allowing researchers to tweak national targets and immediately forecast projected HDI tiers and economic growth ($).
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                    <FileText size={20} />
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-800 text-sm">
                      Automated Policy Brief Generation
                    </h5>
                    <p className="text-xs text-gray-500 mt-1">
                      1-click export of structured, executive-grade PDF diagnostic memos ready for stakeholder and multilateral organization presentation.
                    </p>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>

          {/* DevPulse Impact Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-slate-900 rounded-2xl p-8 md:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-lg"
          >
            <div className="max-w-2xl">
              <h4 className="text-xl font-bold mb-3 flex items-center gap-2">
                <Award className="text-purple-400" />
                Policy Relevance & SDG Alignment
              </h4>

              <p className="text-slate-300 text-sm leading-relaxed mb-5">
                Bridges interpretable machine learning with empirical development economics to support evidence-based public policy, resource allocation, and sustainable human development planning.
              </p>

              <div className="flex flex-wrap gap-3">
                <span className="bg-white/10 border border-white/20 px-3 py-1.5 rounded-lg text-xs font-semibold">
                  SDG 1: No Poverty
                </span>
                <span className="bg-white/10 border border-white/20 px-3 py-1.5 rounded-lg text-xs font-semibold">
                  SDG 8: Decent Work & Growth
                </span>
                <span className="bg-white/10 border border-white/20 px-3 py-1.5 rounded-lg text-xs font-semibold">
                  SDG 10: Reduced Inequalities
                </span>
              </div>
            </div>

            <div className="shrink-0">
              <a
                href="https://github.com/AbeeraEjaz/DevPulse-AI"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 bg-white text-slate-900 px-6 py-3.5 rounded-lg hover:bg-gray-100 transition-colors font-bold text-sm shadow-md"
              >
                <Code size={18} />
                Explore Research Repository
              </a>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Research;
