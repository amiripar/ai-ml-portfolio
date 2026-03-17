from __future__ import annotations

from typing import List

from app.schemas.project import (
    ProjectCategory,
    ProjectDetail,
    ProjectStatus,
)

PROJECTS: List[ProjectDetail] = [
    ProjectDetail(
        id=1,
        slug="customer-churn-prediction",
        title="Customer Churn Prediction",
        short_description="End-to-end pipeline to identify at-risk customers and improve retention.",
        full_description=(
            "Supervised learning pipeline using behavioral, transactional, and engagement data "
            "to estimate churn risk and support targeted retention campaigns."
        ),
        tech_stack=["Python", "FastAPI", "scikit-learn", "Pandas"],
        category=ProjectCategory.MACHINE_LEARNING,
        featured=True,
        status=ProjectStatus.COMPLETED,
    ),
    ProjectDetail(
        id=2,
        slug="inventory-demand-forecasting",
        title="Inventory Demand Forecasting",
        short_description="Forecasting engine to optimize stock levels and reduce lost sales.",
        full_description=(
            "Multi-horizon time-series forecasting framework combining classical models and "
            "feature-enriched regressors to drive replenishment decisions."
        ),
        tech_stack=["Python", "Prophet", "XGBoost"],
        category=ProjectCategory.MACHINE_LEARNING,
        featured=True,
        status=ProjectStatus.COMPLETED,
    ),
    ProjectDetail(
        id=3,
        slug="pension-risk-prediction",
        title="Pension Risk Prediction",
        short_description="Risk modeling for pension portfolios and long-term obligations.",
        full_description=(
            "Scenario-based risk modeling for pension portfolios, capturing market, longevity, "
            "and contribution risks to support strategic asset allocation."
        ),
        tech_stack=["Python", "NumPy", "Pandas"],
        category=ProjectCategory.MACHINE_LEARNING,
        featured=False,
        status=ProjectStatus.IN_PROGRESS,
    ),
    ProjectDetail(
        id=4,
        slug="nlp-showcase",
        title="NLP Showcase",
        short_description="Collection of NLP components for classification, NER, summarization, and QA.",
        full_description=(
            "Reusable NLP building blocks that can be composed into customer-facing products "
            "such as feedback triage, entity extraction, and document summarization."
        ),
        tech_stack=["Python", "spaCy", "Transformers"],
        category=ProjectCategory.NLP,
        featured=True,
        status=ProjectStatus.DEMO,
    ),
    ProjectDetail(
        id=5,
        slug="rag-document-assistant",
        title="RAG Document Assistant",
        short_description="Retrieval-augmented assistant for domain-specific document Q&A.",
        full_description=(
            "RAG pipeline that indexes structured and unstructured content, retrieves relevant "
            "chunks, and generates grounded answers with source citations."
        ),
        tech_stack=["Python", "FastAPI", "FAISS", "OpenAI"],
        category=ProjectCategory.GENERATIVE_AI,
        featured=True,
        status=ProjectStatus.PLANNED,
    ),
    ProjectDetail(
        id=6,
        slug="ai-building-estimator",
        title="AI Building Estimator",
        short_description="Model-driven estimation of building metrics such as energy usage.",
        full_description=(
            "Applied AI system for estimating building energy usage and maintenance needs using "
            "metadata, historical readings, and optional imagery."
        ),
        tech_stack=["Python", "LightGBM"],
        category=ProjectCategory.APPLIED_AI,
        featured=False,
        status=ProjectStatus.PLANNED,
    ),
]