
import { Experience, Project, Publication, Certification, Education, Honor } from './types';

export const PERSONAL_INFO = {
  name: "Sourish Dey",
  email: "sourish713321@gmail.com",
  phone: "+91 9064648823",
  github: "https://github.com/sourishdey2005",
  linkedin: "https://www.linkedin.com/in/sourish-dey-20b170206",
  resumeUrl: "https://drive.google.com/file/d/1jIBLf-OPfl_zeA0N_LounRH5kxPz0kAL/view?usp=sharing",
  location: "Bhubaneswar, India",
  university: "Kalinga Institute of Industrial Technology (KIIT)"
};

export interface CodeSnippet {
  id: string;
  title: string;
  language: string;
  code: string;
  description: string;
  category: 'ML' | 'Cloud' | 'DevOps';
}

export const CODE_SNIPPETS: CodeSnippet[] = [
  {
    id: 'snip-1',
    title: 'Distributed Model Training',
    language: 'python',
    category: 'ML',
    description: 'A scalable training orchestration pattern used for high-dimensional genomic datasets using MirroredStrategy.',
    code: `import tensorflow as tf
from tensorflow.keras import layers

def create_distributed_model(input_shape):
    strategy = tf.distribute.MirroredStrategy()
    
    with strategy.scope():
        model = tf.keras.Sequential([
            layers.Conv1D(64, 3, activation='relu', input_shape=input_shape),
            layers.LSTM(128, return_sequences=True),
            layers.Dropout(0.3),
            layers.Dense(3, activation='softmax')
        ])
        
        model.compile(
            optimizer='adam',
            loss='categorical_crossentropy',
            metrics=['accuracy']
        )
    return model

# Initialize training on multi-GPU cluster
model = create_distributed_model((100, 1))
print(f"Cluster Ready. Training on {strategy.num_replicas_in_sync} units.")`
  },
  {
    id: 'snip-2',
    title: 'Multi-AZ Infrastructure',
    language: 'hcl',
    category: 'Cloud',
    description: 'Production-grade VPC definition with private subnets and NAT gateway orchestration via Terraform.',
    code: `module "vpc" {
  source = "terraform-aws-modules/vpc/aws"

  name = "engineering-prod-vpc"
  cidr = "10.0.0.0/16"

  azs             = ["us-east-1a", "us-east-1b", "us-east-1c"]
  private_subnets = ["10.0.1.0/24", "10.0.2.0/24", "10.0.3.0/24"]
  public_subnets  = ["10.0.101.0/24", "10.0.102.0/24", "10.0.103.0/24"]

  enable_nat_gateway = true
  single_nat_gateway = false
  
  tags = {
    Environment = "production"
    Owner       = "SourishDey"
  }
}`
  },
  {
    id: 'snip-3',
    title: 'Canary Deployment Spec',
    language: 'yaml',
    category: 'DevOps',
    description: 'Advanced Kubernetes deployment strategy with resource limits and automated health probes.',
    code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: ml-inference-canary
spec:
  replicas: 1
  selector:
    matchLabels:
      app: inference
      track: canary
  template:
    metadata:
      labels:
        app: inference
        track: canary
    spec:
      containers:
      - name: api
        image: sourish/ml-inference:v2.1-canary
        resources:
          limits:
            cpu: "500m"
            memory: "1Gi"
        livenessProbe:
          httpGet:
            path: /health
            port: 8080`
  },
  {
    id: 'snip-4',
    title: 'Lambda@Edge Auth Hook',
    language: 'javascript',
    category: 'Cloud',
    description: 'CloudFront function for identity-based request signing and header sanitization.',
    code: `export const handler = async (event) => {
    const request = event.Records[0].cf.request;
    const headers = request.headers;

    // Validate JWT from custom headers
    if (!headers['x-auth-token']) {
        return {
            status: '403',
            statusDescription: 'Forbidden',
            body: 'Access Denied'
        };
    }

    // Sanitize and Forward
    delete headers['x-internal-id'];
    return request;
};`
  },
  {
    id: 'snip-5',
    title: 'CI/CD Model Pipeline',
    language: 'yaml',
    category: 'DevOps',
    description: 'Automated GitHub Actions workflow for linting, testing, and pushing Docker images to ECR.',
    code: `name: ML Ops CI
on: [push]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run Tests
        run: pytest tests/
      - name: Build and Push
        run: |
          docker build -t ml-api .
          aws ecr get-login-password | docker login
          docker push ecr-uri:latest`
  }
];

export const EXPERIENCES: Experience[] = [
  {
    role: "Data Science and Analysis Intern",
    company: "H&P Projects",
    duration: "Apr 2026 – Present",
    location: "Remote",
    summary: "Cleaning and analyzing temple management and financial datasets, identifying donation and expense trends, and developing dashboards to support data-driven financial planning.",
    achievements: [
      "Cleaning and analyzing temple management and financial datasets to identify donation and expense trends.",
      "Developing interactive dashboards and visualizations for financial monitoring.",
      "Preparing analytical reports with insights to support data-driven financial planning.",
      "Supporting operational improvements through detailed data analysis and reporting."
    ]
  },
  {
    role: "Infosys Springboard Virtual Intern (6.0)",
    company: "Infosys",
    duration: "Jan 2026 – Present",
    location: "Remote",
    summary: "Selected for the Infosys Springboard Virtual Internship 6.0, gaining hands-on experience in data science, AI/ML, cloud technologies, and real-world problem solving.",
    achievements: [
      "Focused on applying data science, AI/ML, and cloud concepts to practical, industry-relevant challenges.",
      "Developing scalable data pipelines and machine learning models for enterprise-scale simulations.",
      "Collaborating with cross-functional teams to implement cloud-native AI solutions."
    ]
  },
  {
    role: "Data Science Intern",
    company: "Uptricks Services Pvt. Ltd.",
    duration: "Oct 2025 – Present",
    location: "Remote",
    summary: "Leveraging advanced statistical modeling and Python-based analytical frameworks to extract high-value insights from diverse real-world datasets.",
    achievements: [
      "Engineered predictive models with 90%+ accuracy for operational trend forecasting.",
      "Translated complex raw data into actionable business intelligence for stakeholder decision-making.",
      "Optimized client-side data pipelines, reducing processing latency by 20%."
    ]
  },
  {
    role: "Data Analyst Intern",
    company: "Overload Ware Labs AI",
    duration: "Sep 2025 – Present",
    location: "Remote",
    summary: "Supporting AI product life cycles through rigorous data analysis and automated performance tracking in an agile remote environment.",
    achievements: [
      "Designed automated reporting pipelines to monitor real-time AI product performance.",
      "Identified and mitigated model drift by analyzing key statistical variance metrics.",
      "Collaborated with ML engineers to clean and annotate high-dimensional training data."
    ]
  },
  {
    role: "Data Analyst Intern",
    company: "Coding Samurai",
    duration: "Jul 2025 – Aug 2025",
    location: "Remote",
    summary: "Specialized in transforming disparate data sources into clear, interactive visual narratives that drive strategic product improvements.",
    achievements: [
      "Built dynamic visualization dashboards using Plotly and Seaborn for executive reporting.",
      "Conducted thorough Exploratory Data Analysis (EDA) to uncover hidden user behavior patterns.",
      "Streamlined data cleaning workflows, improving team efficiency by 30%."
    ]
  },
  {
    role: "Data Analyst Intern",
    company: "Codec Technologies India",
    duration: "Apr 2025 – Jul 2025",
    location: "Remote",
    summary: "Applied quantitative analysis techniques to solve complex business problems and ensure high-integrity data manipulation.",
    achievements: [
      "Automated recurrent data processing tasks using custom Python script libraries.",
      "Delivered high-impact analytical reports within tight project sprint deadlines.",
      "Validated data integrity across multi-source database migrations."
    ]
  },
  {
    role: "Research Intern – Federated Learning & IoT Security",
    company: "Indian Institute of Science Education and Research (IISER-TVM)",
    duration: "Apr 2025 – Jun 2025",
    location: "Thiruvananthapuram, India",
    summary: "Researched federated learning algorithms and distributed IoT telemetry security, building high-throughput pipelines and automated anomaly detection engines.",
    achievements: [
      "Improved data ingestion efficiency by 30% by building modular Python pipelines with statistical modeling and time-series processing for distributed sensor telemetry.",
      "Achieved 94% anomaly detection accuracy on high-frequency sensor data by applying outlier detection and hypothesis testing alongside machine learning across distributed edge nodes.",
      "Reduced data aggregation latency by 40% by automating multi-node analysis and reporting with Python and SQL, improving data quality and device-performance monitoring."
    ]
  },
  {
    role: "Zero Trust Cloud Security Intern",
    company: "Zscaler",
    duration: "Jan 2025 – Mar 2025",
    location: "Remote",
    summary: "Gained mastery in identity-centric cloud security frameworks designed for modern, perimeter-less enterprise architectures.",
    achievements: [
      "Analyzed enterprise security postures using Zscaler's Zero Trust Exchange protocols.",
      "Drafted technical documentation for secure access service edge (SASE) implementations.",
      "Simulated advanced threat modeling scenarios to test cloud-native defenses."
    ]
  }
];

export const LEADERSHIP_ROLES: Experience[] = [
  {
    role: "Head of Research And Development",
    company: "KINETEX LAB KIIT CHAPTER",
    duration: "Oct 2025 – Present",
    location: "Bhubaneswar, Odisha",
    summary: "Orchestrating the technical roadmap for a premier student research wing, bridging the gap between academic theory and industry implementation.",
    achievements: [
      "Mentoring 20+ student researchers across AI, Cloud, and IoT domains.",
      "Directing full-lifecycle development of innovative technical prototypes.",
      "Spearheading cross-domain research initiatives resulting in chapter publications."
    ]
  },
  {
    role: "Cloud Automation Executive",
    company: "USC.KIIT",
    duration: "Apr 2025 – Present",
    location: "Hybrid · Bhubaneswar, Odisha",
    summary: "Scaling institutional digital infrastructure through robust automation and proactive resource management strategies.",
    achievements: [
      "Automated multi-tier infrastructure provisioning using Terraform and CI/CD best practices.",
      "Reduced cloud operational overhead by implementing custom health-monitoring scripts.",
      "Mentoring 20+ student researchers across AI, Cloud, and IoT domains."
    ]
  },
  {
    role: "Secretary & Operation Team Lead",
    company: "KITPD2S Society",
    duration: "Sep 2024 – Sep 2025",
    location: "On-site · Bhubaneshwar, Odisha",
    summary: "Led institutional operations for technical domains focusing on IoT, Cloud, and Intellectual Property rights.",
    achievements: [
      "Managed logistical operations for 5+ major technical symposiums with 500+ attendees.",
      "Coordinated with industry partners to secure sponsorships and expert keynote speakers.",
      "Increased society member engagement by 150% through targeted outreach programs."
    ]
  },
  {
    role: "Executive Team Member",
    company: "CyberVault KIIT",
    duration: "Sep 2024 – Present",
    location: "On-site · Bhubaneswar, Odisha",
    summary: "Advancing campus-wide cybersecurity awareness and technical capability through hands-on workshops and peer mentorship.",
    achievements: [
      "Organized Capture-the-Flag (CTF) events to foster competitive security skillsets.",
      "Mentored peers in network penetration testing and secure software development.",
      "Collaborated on vulnerability assessments for student-led digital projects."
    ]
  },
  {
    role: "Cloud Computing Executive",
    company: "Coding Ninjas: KIIT Chapter",
    duration: "Jul 2024 – Present",
    location: "Bhubaneswar, Odisha",
    summary: "Empowering students with cloud-native skills through curriculum design and intensive technical workshops on modern deployment stacks.",
    achievements: [
      "Conducted 10+ hands-on sessions on AWS Fundamentals, Docker, and Kubernetes.",
      "Guided 50+ students through their first cloud-native application deployments.",
      "Built a vibrant peer-to-peer technical learning community for cloud enthusiasts."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "PRISM-Net — Physics-Informed Radiomic-Neural Cross-Attention Network",
    description: "Leakage-audited, uncertainty-calibrated multi-stream framework for 4-class renal CT pathology triage (Normal, Cyst, Tumor, Stone) across 11,929 deduplicated slices grouped into 427 reconstructed patient studies.",
    achievements: [
      "Volumetric leakage audit across 4 architectures proved naive slice-level splitting leaks adjacent slices, inflating ResNet50 accuracy from 91.05% to 100.00% (+8.95%); enforced MD5 deduplication and 5-fold StratifiedGroupKFold over 427 studies.",
      "Physics-informed 3-channel pseudo-HU stem, blind-acquisition FiLM conditioning and 12 differentiable spatial radiomic descriptors fused via Radiomic-Neural Cross-Attention.",
      "5-fold OOF: 96.63% accuracy, 95.86% macro-F1, 0.9518 MCC, 0.9968 macro-AUROC; 0.0322 ECE with 95.09% conformal coverage and 97.15% decisive singleton diagnoses."
    ],
    stack: ["Python", "PyTorch", "timm", "ConvNeXt-V2", "Swin Transformer", "Scikit-learn", "OpenCV", "NumPy", "SciPy"],
    domain: "Medical",
    github: "https://github.com/sourishdey2005/CT-KIDNEY-PRISM-Net",
    image: "https://raw.githubusercontent.com/sourishdey2005/CT-KIDNEY-PRISM-Net/main/fig3_pseudo_hu_decomposition.png",
    banner: "https://raw.githubusercontent.com/sourishdey2005/CT-KIDNEY-PRISM-Net/main/fig3_pseudo_hu_decomposition.png",
    chartData: [
      { name: 'Accuracy', value: 96.6 },
      { name: 'Macro-F1', value: 95.9 },
      { name: 'Macro-AUROC', value: 99.7 }
    ]
  },
  {
    title: "CAMS-Net — Contrast-Aware Multi-Scale Network",
    description: "Lightweight transfer-learning framework for low-resource, smartphone-based binary triage (Benign vs. Malignant) of oral potentially malignant disorders (OPMDs) and oral squamous cell carcinoma (OSCC) across 323 unique patient cases.",
    achievements: [
      "Dual-path CIELAB-CLAHE preprocessing with a learned contrast-aware gate that suppresses over-enhancement noise on well-lit intraoral captures.",
      "Selective layer recalibration plus a morphology-aware auxiliary head over LBP, Gabor, Sobel and FFT descriptors, fully detached at inference for zero latency overhead.",
      "Patient-disjoint 5-fold: 0.923 ROC-AUC, 87.62% accuracy and 91.05% sensitivity at tau* = 0.40; 25.4 MB INT8 model at 6.8 ms/img on an NVIDIA T4."
    ],
    stack: ["Python", "PyTorch", "ResNet50", "OpenCV", "Grad-CAM", "Scikit-learn", "SciPy"],
    domain: "Medical",
    github: "https://github.com/sourishdey2005/CAMS-Net-A-Contrast-Aware-Multi-Scale-Network",
    image: "https://raw.githubusercontent.com/sourishdey2005/CAMS-Net-A-Contrast-Aware-Multi-Scale-Network/main/oral_cancer_grid_4x5_predicted.jpg",
    banner: "https://raw.githubusercontent.com/sourishdey2005/CAMS-Net-A-Contrast-Aware-Multi-Scale-Network/main/oral_cancer_grid_4x5_predicted.jpg",
    chartData: [
      { name: 'ROC-AUC', value: 92.3 },
      { name: 'Sensitivity', value: 91.1 },
      { name: 'Weighted F1', value: 87.8 }
    ]
  },
  {
    title: "ACLFormer-X — 2.5D ROI-Guided Transformer Ensemble",
    description: "Parameter-efficient, leakage-free 2.5D hybrid vision-transformer pipeline for binary ACL injury screening (Healthy vs. Partial Tear / Full Rupture) from 917 volumetric 1.5T PD fat-suppressed knee MRI scans (909 unique patients).",
    achievements: [
      "Anatomically guided ACL corridor extraction (<3% of knee volume) resampled to 16 x 160 x 160 tensors, cutting memory footprint ~85% and accelerating forward passes ~4.2x.",
      "EfficientNet-B0 slice encoder with a 2-layer, 8-head transformer, regularized via 3D MixUp, 3D CutMix and 3D Random Volume Erasing with EMA across 3 seeds.",
      "Hold-out N = 183: 89.31% ROC-AUC, 83.72% PR-AUC and 80.00% sensitivity at 81.16% specificity; 180-250 ms per volume with 7-variant TTA on a Tesla T4."
    ],
    stack: ["Python", "PyTorch", "EfficientNet-B0", "1D Transformer", "SciPy", "Scikit-learn", "NumPy", "Grad-CAM"],
    domain: "Medical",
    github: "https://github.com/sourishdey2005/ACLFormer-X",
    image: "https://raw.githubusercontent.com/sourishdey2005/ACLFormer-X/main/06_multi_planar_views.png",
    banner: "https://raw.githubusercontent.com/sourishdey2005/ACLFormer-X/main/06_multi_planar_views.png",
    chartData: [
      { name: 'ROC-AUC', value: 89.3 },
      { name: 'PR-AUC', value: 83.7 },
      { name: 'Sensitivity', value: 80.0 }
    ]
  },
  {
    title: "BizSight AI",
    description: "Autonomous Business Intelligence & Anomaly Screening Platform integrating natural language querying with automated analytical pipeline generation and executive report synthesis.",
    achievements: [
      "Engineered automated ETL workflows and predictive regression pipelines.",
      "Synthesized interactive business intelligence monitors reducing manual monthly reporting effort by 35%.",
      "Deployed full-stack application with real-time telemetry screening."
    ],
    stack: ["Python", "FastAPI", "React", "LangChain", "PostgreSQL", "Docker"],
    domain: "ML",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    banner: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    demo: "https://biz-sight-ai-business-intelligence.vercel.app/",
    github: "https://github.com/sourishdey2005",
    chartData: [
      { name: 'Reporting Accel', value: 94 },
      { name: 'Anomaly Recall', value: 92 },
      { name: 'Latency (ms)', value: 18 }
    ]
  },
  {
    title: "Linguistic-Aware LLM Scheduler for Efficient GPU Inference",
    description: "Designed and implemented an end-to-end LLM inference scheduler optimized for NVIDIA T4 GPUs. The system leverages linguistic analysis to predict inference latency and KV cache reuse probability before execution.",
    achievements: [
      "Integrated FlashAttention-style optimizations and KV cache pressure modeling.",
      "Validated latency predictions against real GPU performance metrics on NVIDIA T4 hardware.",
      "Implemented smart batching logic to simulate production-scale LLM serving behavior."
    ],
    stack: ["Python", "PyTorch", "Transformers", "CUDA", "FlashAttention", "NVIDIA T4"],
    domain: "NLP",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
    banner: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
    chartData: [
      { name: 'P99 Latency', value: 92 },
      { name: 'Cache Reuse', value: 85 },
      { name: 'Throughput', value: 89 }
    ]
  },
  {
    title: "Prompt Robustness Analyser",
    description: "Automated framework designed to stress-test LLM susceptibility to adversarial injections, jailbreaks, and semantic boundary bypasses.",
    achievements: [
      "Developed a custom detection engine for prompt injections using semantic similarity clustering.",
      "Engineered an automated robustness scoring suite covering 500+ adversarial attack vectors.",
      "Visualized vulnerability maps for diverse LLM architectures (GPT, Llama, Mistral)."
    ],
    stack: ["Python", "Hugging Face", "Scikit-learn", "Matplotlib", "Adversarial NLP"],
    domain: "NLP",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
    banner: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
    chartData: [
      { name: 'Attack Det', value: 96 },
      { name: 'Bypass Rate', value: 12 },
      { name: 'Safety Score', value: 94 }
    ]
  },
  {
    title: "NLP Chatbot (Enterprise RAG)",
    description: "High-performance Retrieval Augmented Generation system featuring hybrid search and dynamic context management for institutional knowledge bases.",
    achievements: [
      "Integrated Pinecone vector database with hybrid semantic search for sub-100ms retrieval.",
      "Implemented a sophisticated reranking pipeline to reduce hallucination rates by 40%.",
      "Developed an interactive dashboard for monitoring RAG context relevance and token consumption."
    ],
    stack: ["Python", "LangChain", "Pinecone", "OpenAI", "FAISS", "Streamlit"],
    domain: "NLP",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
    banner: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
    chartData: [
      { name: 'Context Acc', value: 91 },
      { name: 'Response Time', value: 78 },
      { name: 'Source Attr', value: 95 }
    ]
  },
  {
    title: "Advanced Imposter Syndrome Analysis Engine",
    description: "A research-grade NLP system that combines Transformer-based emotion detection with psycholinguistic marker analysis to quantify self-doubt patterns.",
    achievements: [
      "Integrated Transformer-based emotion detection with psycholinguistic markers.",
      "Engineered an interactive 20-metric diagnostic visualization dashboard.",
      "Leveraged large-scale text analysis to quantify granular self-doubt patterns."
    ],
    stack: ["Python", "Hugging Face", "SpaCy", "PyTorch", "Matplotlib"],
    domain: "NLP",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
    banner: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
    chartData: [
      { name: 'Precision', value: 94 },
      { name: 'F1-Score', value: 92 },
      { name: 'Metrics', value: 85 }
    ]
  },
  {
    title: "AI-Powered Legal Document Analyzer",
    description: "An AI-powered NLP application that analyzes legal documents, summarizes long contracts, and extracts key clauses using open-source transformer models.",
    achievements: [
      "Automated contract summarization for 50+ page legal documents.",
      "Extracted critical compliance clauses with 93% recall rate.",
      "Streamlined legal audit workflows by reducing manual reading time."
    ],
    stack: ["Python", "Transformers", "NLTK", "Scikit-learn"],
    domain: "NLP",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
    banner: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
    chartData: [
      { name: 'Summarization', value: 89 },
      { name: 'Extraction', value: 93 },
      { name: 'Speed Boost', value: 75 }
    ]
  },
  {
    title: "Language Detection System",
    description: "High-accuracy identification of user-provided text across 176+ languages with real-time support and interactive visual analytics.",
    achievements: [
      "Supports seamless identification of 176+ global languages.",
      "Integrated real-time input streaming and bulk CSV upload capabilities.",
      "Built interactive performance dashboards with Seaborn and Matplotlib."
    ],
    stack: ["Python", "FastText", "Pandas", "Scikit-learn", "Matplotlib", "Seaborn"],
    domain: "NLP",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
    banner: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
    chartData: [
      { name: 'Accuracy', value: 97 },
      { name: 'Latencies', value: 12 },
      { name: 'Coverage', value: 98 }
    ]
  },
  {
    title: "Learning Style Identification System",
    description: "AI-powered NLP system analyzing students’ notes to identify learning styles and providing personalized study strategy recommendations.",
    achievements: [
      "Utilized LDA and topic modeling for dominant learning style identification.",
      "Applied sentence transformers for high-accuracy semantic text embeddings.",
      "Delivered personalized pedagogical strategy recommendations via Plotly."
    ],
    stack: ["Python", "LDA", "Sentence Transformers", "Plotly", "NLTK"],
    domain: "NLP",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
    banner: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80",
    chartData: [
      { name: 'LDA Coh', value: 88 },
      { name: 'Embedding', value: 91 },
      { name: 'Insight Acc', value: 94 }
    ]
  },
  {
    title: "ICICI vs SBI Stock Analysis",
    description: "Econometric & Time-Series Comparison (2011–2021) using over a decade of NIFTY data.",
    achievements: [
      "Performed econometric modeling and ESG score analysis.",
      "Analyzed digital banking transformations and trading strategy implications."
    ],
    stack: ["Python", "Econometrics", "Pandas", "Plotly"],
    domain: "Finance",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1400&q=80",
    banner: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1400&q=80",
    chartData: [
      { name: 'Accuracy', value: 92 },
      { name: 'Recall', value: 88 },
      { name: 'Sharpe', value: 75 }
    ]
  },
  {
    title: "F1 Historical Data Analysis",
    description: "Interactive EDA of 70+ years of Formula 1 history (1950–2023) analyzing race trends and driver performance.",
    achievements: [
      "Analyzed trends with interactive charts for races, titles, and points.",
      "Evaluated driver consistency and peak performance with statistical boxplots."
    ],
    stack: ["Python", "Plotly", "Seaborn", "Pandas"],
    domain: "ML",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    banner: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    chartData: [
      { name: 'Consistency', value: 85 },
      { name: 'Growth', value: 94 },
      { name: 'Impact', value: 89 }
    ]
  },
  {
    title: "UiPath AWS Automation Suite",
    description: "End-to-end automation for enterprise-grade management of EC2 and S3 resources.",
    achievements: [
      "Automated EC2 provisioning, reducing setup time by 70%.",
      "Streamlined S3 file operations with automated access control and error handling."
    ],
    stack: ["UiPath", "AWS", "RPA", "Terraform"],
    domain: "Cloud",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=80",
    banner: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=80",
    chartData: [
      { name: 'Efficiency', value: 98 },
      { name: 'Speed', value: 95 },
      { name: 'Reliability', value: 99 }
    ]
  },
  {
    title: "Uber Ride Analytics Platform",
    description: "ML-powered operational analytics featuring 50+ unique EDAs to optimize pricing and predict churn.",
    achievements: [
      "Analyzed 148,000+ bookings to uncover dense traffic and demand patterns.",
      "Developed high-precision models for revenue optimization and customer retention."
    ],
    stack: ["Python", "Machine Learning", "StatsModels", "Pandas"],
    domain: "ML",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    banner: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    chartData: [
      { name: 'Churn Acc', value: 91 },
      { name: 'Price Opt', value: 84 },
      { name: 'Data Vol', value: 98 }
    ]
  },
  {
    title: "FaceMeshX",
    description: "Real-time system using MediaPipe and OpenCV for advanced facial expression and head pose detection.",
    achievements: [
      "Achieved real-time 60 FPS tracking with 468 facial landmarks.",
      "Implemented detection for head tilt, eye status, and emotional cues."
    ],
    stack: ["Python", "OpenCV", "MediaPipe"],
    domain: "ML",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    banner: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    chartData: [
      { name: 'FPS', value: 95 },
      { name: 'Accuracy', value: 92 },
      { name: 'Latency', value: 15 }
    ]
  },
  {
    title: "Gene Expression Bioinformatics",
    description: "Hybrid CNN-BiLSTM deep learning model for predicting cell-cycle phases from genomic time-series data.",
    achievements: [
      "Achieved >98% accuracy on benchmark Spellman genomic datasets.",
      "Developed a compact model footprint of less than 50 KB for edge deployment."
    ],
    stack: ["Deep Learning", "CNN", "LSTM", "Bioinformatics"],
    domain: "IoT",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80",
    banner: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80",
    chartData: [
      { name: 'Accuracy', value: 98 },
      { name: 'Compactness', value: 96 },
      { name: 'Recall', value: 97 }
    ]
  }
];

export const SKILLS = {
  cloud: ["AWS", "GCP", "Azure", "Terraform", "Kubernetes", "Docker", "Jenkins", "GitHub Actions", "Ansible", "Bash", "Git"],
  ai: ["TensorFlow", "Keras", "Scikit-learn", "OpenCV", "Flask", "Pandas", "NumPy", "XGBoost", "Plotly"],
  programming: ["Python", "C++", "Java", "SQL", "HTML/CSS"]
};

export const CERTIFICATIONS: Certification[] = [
  {
    provider: "Google Cloud & Terraform",
    items: [
      "Google Cloud Cybersecurity Certificate",
      "Build Infrastructure with Terraform",
      "Manage Kubernetes in Google Cloud",
      "Cloud Computing Foundations",
      "Generative AI Certificate"
    ]
  },
  {
    provider: "AWS & Docker",
    items: [
      "AWS Machine Learning Foundations",
      "AWS Cloud Essentials",
      "Basic DevSecOps in AWS",
      "Basic Docker Training"
    ]
  },
  {
    provider: "Linux Foundation & Kubernetes",
    items: [
      "LFS158: Introduction to Kubernetes",
      "LFS167: Introduction to Jenkins",
      "LFS151: Cloud Infrastructure Technologies",
      "LFD110: Introduction to RISC-V"
    ]
  },
  {
    provider: "IBM & Deep Learning",
    items: [
      "Deep Learning with TensorFlow",
      "Accelerating Deep Learning with GPUs",
      "Machine Learning with Python",
      "Introduction to Quantum Computing",
      "Containers, Kubernetes, and OpenShift"
    ]
  },
  {
    provider: "Microsoft & Data Analysis",
    items: [
      "Career Essentials in Data Analysis",
      "Career Essentials in Generative AI",
      "Analyzing and Visualizing Data with Power BI"
    ]
  },
  {
    provider: "freeCodeCamp & Python",
    items: [
      "Machine Learning with Python",
      "Data Analysis with Python",
      "Data Visualization",
      "Scientific Computing with Python"
    ]
  }
];

export const PUBLICATIONS: Publication[] = [
  {
    title: "HyperNova++: A Novel Adaptive Activation Function for High-Accuracy Neural Learning on Nonlinear Synthetic Decision Manifolds",
    journal: "INTERNATIONAL JOURNAL OF LATEST TECHNOLOGY IN ENGINEERING, MANAGEMENT & APPLIED SCIENCE (IJLTEMAS)",
    date: "Jan 10, 2026",
    abstract: "Activation functions play a critical role in enabling deep neural networks to model complex non-linear relationships; however, widely used functions such as ReLU, GELU, and Swish suffer from gradient saturation, vanishing gradients in deep architectures, and limited ability to model periodic and heterogeneous non-linear patterns. To address these limitations, this work introduces HyperNova++, a smooth, adaptive, parameterized activation function that unifies bounded saturation, periodic oscillation, and unbounded monotonic growth within a single learnable formulation. HyperNova++ combines hyperbolic tangent, sine, and Softplus components, modulated by three trainable parameters (𝛼,𝛽,𝛾) that dynamically control curvature, frequency, and growth behavior.\n\nExtensive evaluation on a controlled synthetic dataset with known ground-truth decision boundaries—incorporating linear, polynomial, and periodic interactions—demonstrates that HyperNova++ consistently outperforms ReLU, GELU, and Swish under identical training conditions. The proposed activation achieves over 99% accuracy, along with superior F1-score and ROC-AUC, while exhibiting stable, non-vanishing gradients and faster convergence. Theoretical analysis further establishes universal approximation capability, bounded Lipschitz continuity, and favorable gradient properties. These results position HyperNova++ as a robust and versatile activation function for deep learning applications involving complex, multi-regime nonlinear manifolds, particularly in scientific, financial, and engineering domains.",
    type: "publication"
  },
  {
    title: "IoT and Computer Vision for Urban Traffic Management",
    journal: "International Journal for Multidisciplinary Research (IJFMR)",
    date: "Feb 11, 2025",
    abstract: "A novel smart urban traffic management system synergistically integrating IoT and computer vision. The system employs a hybrid edge-cloud architecture with a distributed network of intelligent IoT devices (smart cameras with on-device AI, LIDAR, radar) to capture real-time traffic data. Edge computing nodes perform localized analysis for immediate responses like adaptive traffic signal adjustments, while the cloud platform aggregates data for comprehensive pattern analysis and predictive modeling. Advanced computer vision algorithms (YOLOv8) provide critical insights into traffic dynamics.",
    type: "publication"
  },
  {
    title: "Smart Breathe: IoT-Integrated Community Air Purification System",
    journal: "International Journal for Multidisciplinary Research (IJFMR)",
    date: "Dec 18, 2024",
    abstract: "An innovative IoT-integrated air purification system to combat air pollution in high-density urban and industrial areas. Utilizing a distributed architecture, the system employs real-time monitoring and dynamic adaptivity to optimize air purification at pollution hotspots. Advanced sensors track pollutants like PM2.5, NO₂, and VOCs, while a centralized IoT platform analyzes data to provide actionable insights for targeted interventions, enhancing public health and promoting environmental equity.",
    type: "publication"
  },
  {
    title: "Quantum Computing for Nuclear Fusion: Advancing Simulation and Optimization",
    journal: "International Journal for Multidisciplinary Research (IJFMR)",
    date: "Dec 10, 2024",
    abstract: "This paper explores the transformative potential of quantum computing in revolutionizing nuclear fusion. It focuses on leveraging quantum algorithms to enhance simulation accuracy and optimize energy production processes, paving the way for cleaner and more efficient energy solutions. The work aims to combine cutting-edge quantum technologies with energy innovation to contribute to a sustainable and energy-secure future.",
    type: "publication"
  },
  {
    title: "AI ROBOTIC SYSTEM FOR INDUSTRIAL PREDICTIVE MAINTENANCE",
    journal: "Intellectual Property India",
    date: "Patent ID: 478013-001",
    abstract: "An advanced robotic orchestration framework designed for autonomous industrial monitoring and predictive fault detection. The system integrates multi-modal sensory data (acoustic, thermal, and vibration) with edge-based deep learning models to identify mechanical fatigue and impending component failure. Features a localized decision-making engine that reduces downtime by triggering preventative maintenance protocols before critical system breaches occur.",
    type: "patent",
    image: "https://res.cloudinary.com/dodhvvewu/image/upload/v1770041029/patents1_page-0001_upxuyx.jpg" // ADD YOUR PATENT CERTIFICATE URL HERE
  },
  {
    title: "AI-Powered Smart Agriculture Drone",
    journal: "Intellectual Property India",
    date: "Patent ID: 468494-001",
    abstract: "A revolutionary autonomous aerial system engineered for precision agriculture. The framework utilizes high-resolution multi-spectral imaging and computer vision to monitor crop health in real-time. By applying edge-based AI models, the drone can identify localized nutrient deficiencies and pest infestations, triggering automated, targeted pesticide dispersal. Includes a predictive engine for yield forecasting based on temporal vegetative indices (NDVI/EVI), significantly optimizing harvest cycles.",
    type: "patent",
    image: "https://res.cloudinary.com/dodhvvewu/image/upload/v1770041319/patents2_page-0001_m8pbee.jpg" // ADD YOUR PATENT CERTIFICATE URL HERE
  },
  {
    title: "Underwater Power Generator",
    journal: "Intellectual Property India",
    date: "Patent ID: 450888-001",
    abstract: "A high-efficiency renewable energy solution designed for harvesting kinetic energy from underwater currents. The system features a custom-designed magneto-inductive turbine that operates effectively even in low-velocity flow environments. It employs advanced hydrodynamic blade profiles to maximize energy capture while minimizing environmental impact on marine life. Integrated with IoT sensors for remote structural health monitoring and power output optimization via adaptive torque control.",
    type: "patent",
    image: "https://res.cloudinary.com/dodhvvewu/image/upload/v1770041500/patents3_page-0001_n7ekc0.jpg" // ADD YOUR PATENT CERTIFICATE URL HERE
  }
];

export const EDUCATION_DATA: Education[] = [
  {
    institution: "Kalinga Institute of Industrial Technology (KIIT)",
    degree: "Bachelor of Technology in Computer Science and Engineering",
    duration: "Jul 2023 – Oct 2027 (Expected)",
    score: "Currently Pursuing",
    details: "Bhubaneswar, India. Focusing on data structures, machine learning, statistical modeling, algorithm design, and distributed systems.",
    coursework: ["Data Structures", "Algorithms", "Operating Systems", "DBMS", "OOP", "Computer Networks", "Probability", "Statistics"]
  },
  {
    institution: "Hem Sheela Model School",
    degree: "Higher Secondary (12th): 90.8% | Secondary (10th): 98.0%",
    duration: "2020 – 2023",
    score: "90.8% / 98.0%",
    details: "Durgapur, West Bengal. Higher Secondary (12th): 90.8% | Secondary (10th): 98.0%. Awarded School Topper."
  }
];

export const HONORS: Honor[] = [
  {
    title: "School Topper",
    institution: "Hem Sheela Model School",
    date: "Jan 2023",
    description: "Achieved first rank in the graduating class of 2023."
  },
  {
    title: "School Topper (98.5%)",
    institution: "Hem Sheela Model School",
    date: "Jan 2020",
    description: "Academic excellence award for secondary board examinations."
  },
  {
    title: "Gold Medalist",
    institution: "International Maths Olympiad (SOF)",
    date: "High School",
    description: "Achieved top international rank in competitive mathematics."
  },
  {
    title: "Silver Medalist",
    institution: "International Maths Olympiad (SOF)",
    date: "High School",
    description: "Exceptional performance award in SOF mathematics competition."
  }
];
