import './Projects.css';

const projectsData = [
  {
    number: '01',
    title: 'MapReduce Framework with gRPC',
    category: 'Distributed Systems · Advanced OS · Georgia Tech',
    desc: 'Designed and implemented a fault-tolerant distributed MapReduce framework in C++ using gRPC, as part of the Advanced Operating Systems coursework at Georgia Tech. Built a Master-Worker architecture capable of processing large datasets in parallel across multiple worker processes.',
    highlights: [
      'Designed a Master node handling task scheduling, workload distribution, and phase management between Map and Reduce operations',
      'Implemented gRPC-based communication with async event-driven processing using Completion Queues for concurrent task management',
      'Built fault-tolerant scheduling with deadline-based monitoring, task reallocation, and automatic retry logic for failed or slow workers',
      'Developed intermediate data partitioning, sorting, and a k-way merge algorithm for efficient Reduce phase execution',
      'Ensured data reliability through atomic file operations, temporary file management, and idempotent task execution',
    ],
    tags: ['C++', 'gRPC', 'Protocol Buffers', 'Multithreading', 'Distributed Systems', 'MapReduce'],
    link: 'https://github.com/rickyssj2/aos-project-4',
  },
  {
    number: '02',
    title: 'Explainable Book Recommendations with User-Controllable Preferences',
    category: 'Data & Visual Analytics · Team Project · Georgia Tech',
    desc: 'Built an explainable book recommendation system combining collaborative filtering (SVD), content-based features, and a hybrid model with interactive user controls and per-recommendation explanations. Addressed the cold-start problem using internal metadata and external Wikidata, deployed via a Streamlit app. Team of 5 for Georgia Tech\'s CSE6242 (DVA).',
    highlights: [
      'Cleaned and preprocessed 1M Goodreads interactions across 5 genre subsets — applied iterative 5-user/3-book rating filters, resulting in 415K ratings from 7,665 users and 32,031 books',
      'Built SVD (PureSVD), content-based (TF-IDF shelf tags + genre + numeric features), and hybrid recommendation models — SVD k=100 more than doubled Most Popular baseline precision (0.0497 vs 0.0235)',
      'Generated per-recommendation explanations showing the most similar previously-liked book and shared shelf tags via cosine similarity and TF-IDF',
      'Addressed cold-start using internal metadata (Nearest Neighbors linking bottom-10% to top-10% books) and external Wikidata SPARQL queries with Linked Data Semantic Distance scoring',
      'Built a Streamlit app with existing-user emulation and new-user seeding, adjustable collaborative/content weight slider, genre/page-count/rating/year filters, and popular vs lesser-known book toggles',
      'Evaluated with Precision@10, Recall@10, nDCG@10, and catalog coverage on a temporal train/test split — SVD k=100 achieved 6.18% coverage vs 0.14% for Most Popular',
    ],
    tags: ['Python', 'SVD', 'TF-IDF', 'Streamlit', 'Wikidata', 'SPARQL', 'scikit-learn', 'Pandas', 'Recommendation Systems'],
  },
  {
    number: '03',
    title: 'Reproducing TaskAug for ECG Augmentation & PyHealth Contribution',
    category: 'Big Data for Health · Open Source · Georgia Tech',
    desc: 'Reproducibility study of "Data Augmentation for Electrocardiograms" (Raghu et al., CHIL 2022) for Georgia Tech\'s Big Data for Health course (CSE6250). Reproduced TaskAug on the PTB-XL dataset, tested three original hypotheses, and contributed code to the open-source PyHealth library (PR #1614).',
    highlights: [
      'Reproduced the TaskAug method on four PTB-XL diagnoses (MI, HYP, STTC, CD) with 1,000 training ECGs — K=2 AUROC within 0.002 of the paper on three of four diagnoses',
      'Varied TaskAug stages (K=1, 2, 3) against a no-augmentation baseline; best K differed by diagnosis within single-seed noise',
      'Contributed to PyHealth (PR #1614): single-diagnosis binary tasks, 1D ResNet baseline, configurable TaskAug model, example script with offline synthetic mode — 13 unit tests with 96–100% coverage per file',
      'Tested three hypotheses: TaskAug vs fixed augmentations, data-efficiency gains, and per-diagnosis policy differences — none supported, reported limits honestly (two seeds, low power)',
      'Documented honest limitations: PyHealth model applies augmentation but excludes the paper\'s bilevel policy optimization; depth experiment is single-seed',
    ],
    tags: ['Python', 'PyTorch', 'PyHealth', 'WFDB', 'pytest', 'ruff', 'GitHub Actions', 'Google Colab'],
    link: 'https://github.com/sunlabuiuc/PyHealth/pull/1614',
  },
  {
    number: '04',
    title: 'Automated Navigation Systems for Job Portals – A Survey on Multilingual Chatbots and Resume Builders and Parsers',
    category: 'Full Stack · NLP · IEEE Published 2024',
    desc: 'Final year team project (group of 4) presented and published at the IEEE Conference held at BMSCE in 2024. Originally sourced from an All India Hackathon problem statement — built a bilingual automated platform to help native job seekers access opportunities across languages and sectors.',
    highlights: [
      'Aggregated software and government job postings across the web using web scraping',
      'Integrated Google Translate API and NMT for multilingual support across the portal',
      'Built an NLP-powered chatbot using Streamlit for automated navigation',
      'Developed a resume parser that evaluates job qualification and extracts skill sets from uploaded resumes',
      'Built a 3-mode resume builder: manual form, LinkedIn profile scraping, and video parsing using NLP',
    ],
    tags: ['Python', 'NLP', 'NMT', 'Streamlit', 'Google Translate API', 'Web Scraping', 'Firebase', 'JavaScript'],
  },
  {
    number: '05',
    title: 'Paying Guest App',
    category: 'Full Stack · MVC · Internship Project 2024',
    desc: 'Built during my internship learning period in 2024 to understand MVC architecture and automated testing with Pytest. A full-stack rental platform with three distinct role-based interfaces for users, owners, and admins.',
    highlights: [
      'User interface to browse available paying guest accommodations and book them',
      'Owner interface for posting, updating, and deleting building listings',
      'Admin interface to manage all listings and remove owners along with their postings',
      'Implemented RESTful APIs following MVC architecture using Ruby on Rails',
      'Performed end-to-end automated testing for the entire application using Pytest',
    ],
    tags: ['Ruby on Rails', 'Python', 'Pytest', 'MySQL', 'JavaScript', 'HTML', 'CSS', 'REST APIs'],
    link: 'https://github.com/LishaRanganath/PayingGuestApp',
  },
  {
    number: '06',
    title: 'Barrier Synchronization Algorithms for Scalable Memory Systems',
    category: 'Parallel Computing · HPC · Advanced OS · Georgia Tech',
    desc: 'Designed, implemented, and benchmarked scalable barrier synchronization algorithms for shared and distributed memory systems as part of the Advanced Operating Systems coursework at Georgia Tech, evaluated on the PACE HPC cluster.',
    highlights: [
      'Implemented OpenMP barriers (Centralized Sense Reversal & Dissemination) and MPI barriers (Dissemination & Tournament) for thread and process-level synchronization',
      'Designed two hybrid hierarchical barriers combining OpenMP and MPI to synchronize across both threads and distributed processes simultaneously',
      'Benchmarked on Georgia Tech PACE HPC cluster — varying thread and process counts to analyze latency, scalability, and communication overhead',
      'Compared custom implementations against built-in OpenMP/MPI primitives; logarithmic algorithms (Dissemination, Tournament) scaled significantly better than centralized approaches',
      'Analyzed impact of NUMA architecture, cache coherence traffic, and network communication patterns on synchronization performance',
    ],
    tags: ['C', 'OpenMP', 'MPI', 'Parallel Computing', 'Distributed Systems', 'HPC', 'Linux', 'NUMA'],
    link: 'https://github.com/rickyssj2/Project-2',
  },
  {
    number: '07',
    title: 'Power Grid Simulation System',
    category: 'Full Stack · Software Architecture & Design · Georgia Tech',
    desc: 'Full-stack power grid management simulator built for Georgia Tech\'s Software Architecture & Design course (CS6310). The system models power companies, generation plants, distribution infrastructure, and customer billing with real-time simulation of equipment degradation, breakdowns, and repairs.',
    highlights: [
      'Multi-company power grid simulation with hierarchical infrastructure and Manhattan distance-based spatial validation',
      'Varying energy source modeling (Nuclear, Solar, Wind, Fossil Fuel) with source-specific degradation rates, stochastic output variability, and age-based breakdown probability',
      'Billing engine computing revenue as usage × rate per customer and production cost proportional to currentOutput / maxOutput',
      'RESTful backend with layered architecture (Controller → Service → Repository) following SOLID principles',
      'JPA entity mapping with relational hierarchy: Company → Plant → Substation → Transformer → Customer',
      'Employee dispatch system with labor cost calculation, materials cost, and company-ownership enforcement',
      'Snapshot-based data archivability with configurable retention policies and point-in-time restore',
      'Comprehensive input validation: duplicate ID rejection, capacity limits, distance constraints, and logical error detection',
      'React frontend with modal-based CRUD forms, real-time dashboard tables, toast notifications, and calculated bill display',
    ],
    tags: ['Java', 'JavaScript', 'CSS', 'SQL', 'React 19', 'Spring Boot', 'JPA/Hibernate', 'H2 Database', 'REST API', 'Docker', 'Maven', 'Node.js'],
  },
  {
    number: '08',
    title: 'Healthcare Mortality Prediction',
    category: 'Big Data Analytics in Healthcare · Georgia Tech',
    desc: 'End-to-end machine learning pipeline for patient mortality prediction using clinical event data (MIMIC database), built for Georgia Tech\'s Big Data Analytics in Healthcare course (CSE6250). Covers data preprocessing, feature engineering, model training, cross-validation, and model optimization.',
    highlights: [
      'Computed descriptive statistics (event counts, encounter counts, record lengths) for alive and deceased patient cohorts from raw clinical event sequences',
      'Built a feature construction pipeline with observation/prediction window filtering, event aggregation (sum for diagnoses/drugs, count for labs), and min-max normalization',
      'Mapped clinical events (SNOMED, LOINC, RxNorm codes) to feature indices and exported sparse feature vectors in SVMLight format',
      'Trained and evaluated Logistic Regression, SVM, and Decision Tree classifiers reporting Accuracy, AUC, Precision, Recall, and F-Score',
      'Implemented K-Fold and Randomized K-Fold cross-validation strategies for robust model evaluation',
      'Designed a custom best-performing model with feature selection and hyperparameter tuning to maximize AUC on unseen test data',
    ],
    tags: ['Python', 'pandas', 'NumPy', 'scikit-learn', 'SciPy', 'Machine Learning', 'Clinical Data', 'SVMLight', 'Cross-Validation'],
    link: 'https://github.com/LishaRanganath/healthcare_mortality_prediction',
  },
  {
    number: '09',
    title: 'ICU Mortality Prediction with PySpark',
    category: 'Big Data Analytics in Healthcare · Georgia Tech',
    desc: 'Built an end-to-end patient mortality prediction pipeline using PySpark on Google Colab for Georgia Tech\'s Big Data for Health course (CSE6250). Processed ICU clinical event data, constructed sparse feature vectors, and implemented Logistic Regression with SGD from scratch.',
    highlights: [
      'Computed descriptive statistics (event counts, encounter counts, record lengths, top diagnoses/labs/medications) for alive and deceased patient cohorts using PySpark',
      'Built a full ETL pipeline: index date calculation, observation/prediction window filtering, event aggregation (occurrence counts for DIAG, DRUG, LAB), feature mapping, and min-max normalization',
      'Generated sparse feature vectors in SVMLight format from 2000-day observation windows with 30-day prediction windows',
      'Derived batch and stochastic gradient descent update rules for Logistic Regression with L2 regularization from scratch',
      'Implemented SGD Logistic Regression classifier in Python — evaluated with ROC curves across different learning rate and regularization parameter combinations',
    ],
    tags: ['Python', 'PySpark', 'Logistic Regression', 'SGD', 'SVMLight', 'Google Colab', 'Machine Learning'],
  },
  {
    number: '10',
    title: 'Patient Phenotyping with Rule-Based & Clustering Methods',
    category: 'Big Data Analytics in Healthcare · Georgia Tech',
    desc: 'Implemented supervised and unsupervised patient phenotyping pipelines using PySpark on Google Colab for Georgia Tech\'s Big Data for Health course (CSE6250). Applied PheKB rule-based algorithms for Type-2 Diabetes classification and K-Means/GMM clustering for phenotype discovery.',
    highlights: [
      'Built a rule-based phenotyping algorithm for Type-2 Diabetes following PheKB decision tree criteria — classifying patients as case, control, or unknown using ICD9 codes, medications, and lab results',
      'Loaded and transformed raw clinical CSVs (encounters, diagnoses, medications, lab results) into structured PySpark RDDs',
      'Constructed patient feature vectors from diagnosis counts, medication counts, and average lab values — both full-feature and phenotype-filtered variants',
      'Implemented K-Means and Gaussian Mixture Model clustering (k=3) using PySpark ML, comparing cluster distributions against rule-based ground truth phenotypes',
      'Evaluated clustering quality using purity metric across varying k values (2, 5, 10, 15) for both feature strategies',
      'Analyzed and compared K-Means vs GMM performance, discussing patterns in cluster assignments and phenotype separation',
    ],
    tags: ['Python', 'PySpark', 'K-Means', 'GMM', 'Phenotyping', 'PheKB', 'Google Colab', 'Machine Learning', 'Clustering'],
  },
  {
    number: '11',
    title: 'Deep Learning for Seizure Classification & EHR Mortality Prediction',
    category: 'Big Data Analytics in Healthcare · Georgia Tech',
    desc: 'Implemented MLP, CNN, and RNN models for epileptic seizure classification and a variable-length RNN for ICU mortality prediction using longitudinal EHR data, as part of Georgia Tech\'s Big Data for Health course (CSE6250). Built end-to-end pipelines from data preprocessing through model training, evaluation, and Kaggle competition submission.',
    highlights: [
      'Built a 3-layer MLP, a 2-layer CNN (Conv1d + MaxPool + FC), and a GRU-based RNN for 5-class epileptic seizure classification on EEG data',
      'Calculated trainable parameters and floating-point operations for each architecture; plotted learning curves and normalized confusion matrices',
      'Improved baseline models by tuning layers, hidden units, and applying neural network optimization techniques',
      'Preprocessed MIMIC-III longitudinal EHR data: extracted ICD-9 main codes, built feature ID mappings, and constructed variable-length visit sequences',
      'Created a custom PyTorch Dataset and collate function to handle variable-length patient visit sequences with zero-padding and descending-length sorting',
      'Implemented a Variable-length RNN (FC embedding → GRU → FC output) for binary mortality prediction on EHR sequences',
      'Submitted soft-label mortality predictions to a Kaggle competition evaluated on AUC',
    ],
    tags: ['Python', 'PyTorch', 'MLP', 'CNN', 'RNN', 'GRU', 'MIMIC-III', 'EEG', 'Deep Learning', 'Kaggle'],
  },
  {
    number: '12',
    title: 'Wildlife Trafficking Data Analysis Pipeline',
    category: 'Data Analytics · Visualization · Georgia Tech',
    desc: 'End-to-end data pipeline analyzing global illegal wildlife trafficking incidents using data from TRAFFIC\'s Wildlife Trade Portal. Combines graph analysis, SQL querying, interactive visualization, and data cleaning to uncover trafficking patterns.',
    highlights: [
      'Collected airport and flight route data from a REST API, constructed a graph of ~2,000 airports and ~14,000 flight routes, and identified trafficking hotspots using degree centrality analysis',
      'Queried a SQLite database of 14,000+ trafficking incidents to uncover patterns in transport modes, detection methods, arrest rates, and sentencing trends',
      'Built an interactive D3.js bar chart visualizing the most frequently trafficked species',
      'Cleaned messy incident data using OpenRefine — extracted airport names from free text with regex, clustered and merged duplicate entries',
      'Created a Flask web app with dynamic filtering to explore trafficking data by species class',
    ],
    tags: ['Python', 'SQLite', 'D3.js', 'Flask', 'REST APIs', 'OpenRefine', 'Docker'],
  },
  {
    number: '13',
    title: 'Interactive Data Visualizations with Tableau, D3.js & Vega-Lite',
    category: 'Data & Visual Analytics · Georgia Tech',
    desc: 'Built a suite of interactive data visualizations using Tableau, D3.js (v5), and Vega-Lite for Georgia Tech\'s Data & Visual Analytics course (CSE6242). Projects spanned board game analytics with designed tables, grouped/stacked bar charts, force-directed graphs, temporal line charts, and a choropleth map of global wildlife trafficking incidents.',
    highlights: [
      'Designed good table visualizations and grouped/stacked bar charts with filters in Tableau using BoardGameGeek data',
      'Built a force-directed graph layout in D3.js with scaled node sizes by degree, color gradients, draggable pinning/unpinning, and styled edges based on similarity',
      'Created multi-layered Vega-Lite line charts with temporal axes, board game ranking overlays, circle markers, legends, and square root/log axis scale comparisons',
      'Implemented an interactive D3.js frequency polygon with mouseover-triggered horizontal bar charts showing top-5 most-rated games per year and rating',
      'Built a D3.js choropleth map of wildlife trafficking incidents with year dropdown filtering, quantile-based 4-color gradient, dynamic legend, and d3-tip tooltips showing country-level stats',
    ],
    tags: ['D3.js', 'Vega-Lite', 'Tableau', 'JavaScript', 'HTML', 'CSS', 'GeoJSON', 'Data Visualization'],
  },
  {
    number: '14',
    title: 'Large-Scale Data Analytics with Spark, Docker, AWS & GCP',
    category: 'Data & Visual Analytics · Georgia Tech',
    desc: 'Analyzed over 1 billion NYC taxi trip records using PySpark across multiple cloud platforms for Georgia Tech\'s Data & Visual Analytics course (CSE6242). Built data pipelines in Docker, Databricks, AWS (S3 + Athena), and GCP (Dataproc), performing distributed computations on trip statistics, traffic patterns, and peak-hour fare analysis.',
    highlights: [
      'Cleaned and analyzed NYC taxi trip data with PySpark in Docker — computed top pickup-dropoff pairs, tip percentages by distance, and hourly traffic speed (AM/PM)',
      'Performed large-scale Spark DataFrame analysis on Databricks: top locations by activity, borough-level aggregation, daily average pickups by weekday, and peak pickup zones in Brooklyn',
      'Built and deployed PySpark jobs on AWS using S3 and Athena serverless engine — computed trip statistics, busiest hours, top pickup locations, and average trip distance/duration by hour',
      'Identified top 10 peak-hour routes (7–9 AM, 4–7 PM) with trip counts and average fares, joining trip data with zone lookups',
      'Set up GCP Dataproc clusters and Google Storage buckets — filtered trip data by distance/fare ranges, calculated highest tips and total tolls using decimal-precision PySpark operations',
    ],
    tags: ['PySpark', 'AWS', 'GCP', 'Databricks', 'Docker', 'S3', 'Athena', 'Dataproc', 'Spark DataFrames', 'Cloud Computing'],
  },
  {
    number: '15',
    title: 'PageRank, Random Forest & ML with Scikit-Learn',
    category: 'Data & Visual Analytics · Georgia Tech',
    desc: 'Implemented PageRank algorithm and Random Forest classifier from scratch, and trained multiple ML models using Scikit-learn for Georgia Tech\'s Data & Visual Analytics course (CSE6242). Applied these on a 1M-node graph network and a breast cancer classification dataset.',
    highlights: [
      'Implemented simplified and personalized PageRank from scratch using power iteration on a graph with ~1M nodes and ~3M edges, with configurable damping factor and iteration count',
      'Built a Random Forest classifier from scratch using entropy-based information gain, bootstrap sampling, and out-of-bag error estimation — achieved 90%+ accuracy on breast cancer data',
      'Trained Linear Regression, Random Forest, and SVM classifiers using Scikit-learn with hyperparameter tuning via GridSearchCV',
      'Standardized features with StandardScaler for SVM, reported cross-validation rank/mean test scores across kernel and C parameter combinations',
      'Performed PCA dimensionality reduction (30→8 components), analyzed explained variance ratios, singular values, and identified top 5 features contributing to variance',
    ],
    tags: ['Python', 'PageRank', 'Random Forest', 'Scikit-learn', 'SVM', 'PCA', 'GridSearchCV', 'Machine Learning', 'Graph Algorithms'],
  },
];

function Projects() {
  return (
    <section id="projects">
      <div className="projects container">
        <div className="projects-header">
          <h1 className="section-title">
            Recent <span>Projects</span>
          </h1>
          <p className="projects-subtitle">A few things I've built</p>
        </div>
        <div className="all-projects">
          {projectsData.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-card__top">
                <span className="project-card__number">{project.number}</span>
                <span className="project-card__category">{project.category}</span>
                {project.status && (
                  <span className="project-card__status">{project.status}</span>
                )}
              </div>
              <h2 className="project-card__title">{project.title}</h2>
              <p className="project-card__desc">{project.desc}</p>
              <ul className="project-card__highlights">
                {project.highlights.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
              <div className="project-card__tags">
                {project.tags.map((tag, i) => (
                  <span className="tag" key={i}>{tag}</span>
                ))}
              </div>
              {project.link && (
                <a
                  href={project.link}
                  className="project-card__link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on GitHub →
                </a>
              )}
              <div className="project-card__accent" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
