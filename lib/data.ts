import { Activity, Database, BarChart } from "lucide-react"

export const projects = [
    {
        title: "Sepsis Early Warning System",
        description: "Deep learning model predicting sepsis onset 6 hours in advance using vital signs and lab results.",
        longDescription: "Sepsis is a life-threatening condition where early intervention is critical. This project utilized a Long Short-Term Memory (LSTM) network trained on MIMIC-III data to predict sepsis onset. The model processes time-series data of vital signs (heart rate, BP, temperature) and lab values.",
        problem: "Delayed sepsis detection leads to increased mortality and ICU length of stay. Existing screening tools like SIRS have high false positive rates.",
        data: "Used MIMIC-III database containing de-identified health data associated with ~40k critical care patients. Extracted 48 hours of vitals data preceding sepsis onset.",
        method: "Preprocessing involved imputation of missing values using Gaussian Processes. Feature engineering included calculating shock index and SOFA scores. The model architecture consisted of 2 LSTM layers followed by a fully connected layer.",
        impact: "Achieved an AUC-ROC of 0.94, outperforming the standard MEWS score (0.78). Retrospective analysis showed potential to alert clinicians 6 hours earlier than clinical suspicion.",
        category: "Clinical AI",
        slug: "sepsis-early-warning",
        stats: { label: "AUROC", value: "0.94" },
        tags: ["LSTM", "Python", "EHR Data", "TensorFlow"],
        iconName: "Activity" // We map this in component
    },
    {
        title: "Oncology RWE Pipeline",
        description: "Scalable ETL framework harmonizing heterogenous real-world data from 15+ hospital systems.",
        longDescription: "Developed a comprehensive Real World Evidence (RWE) pipeline to aggregate oncology data for observational studies. The system ingests structured and unstructured data, normalizing it to the OMOP Common Data Model.",
        problem: "Data fragmentation across varying EMR systems (Epic, Cerner) made multi-site observational studies labor-intensive and error-prone.",
        data: "aggregated data from 15 partner hospitals, covering over 50,000 cancer patients. Data included demographics, diagnosis (ICD-10), treatments, and survival outcomes.",
        method: "Built using Apache Spark on AWS. Implemented NLP for unstructured pathology reports to extract TNM staging. automated validation rules using Great Expectations.",
        impact: "Reduced data preparation time from months to weeks. Enabled a post-market surveillance study that was published in JAMA Oncology.",
        category: "Data Engineering",
        slug: "oncology-rwe-pipeline",
        stats: { label: "Records/Day", value: "2M+" },
        tags: ["Spark", "AWS Glue", "FHIR", "NLP"],
        iconName: "Database"
    },
    {
        title: "Auto-Coding Adverse Events",
        description: "NLP transformer model automating the mapping of AE terms to MedDRA hierarchy.",
        longDescription: "Clinical trials generate thousands of adverse event (AE) reports that need manual coding to standard MedDRA terminology. This tool automates the process using a domain-specific BERT model.",
        problem: "Manual medical coding is slow, expensive ($50/report), and subject to inter-annotator variability.",
        data: "Trained on a proprietary dataset of 200,000 coded adverse event terms from historical clinical trials.",
        method: "Fine-tuned BioBERT on the coding task. Implemented a hierarchical classification approach to predict System Organ Class (SOC) and Preferred Term (PT).",
        impact: "Achieved 97% accuracy on top-5 predictions. Deployed as an API helper for medical coders, increasing throughput by 4x.",
        category: "NLP",
        slug: "auto-coding-nlp",
        stats: { label: "Accuracy", value: "97%" },
        tags: ["BERT", "MedDRA", "HuggingFace", "Python"],
        iconName: "BarChart"
    }
]
