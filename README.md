
# AI & Machine Learning Portfolio  
### End-to-End ML Systems, NLP Applications, and RAG-based AI Assistant

This repository contains a collection of production-style AI systems, combining classical machine learning, modern NLP pipelines, and retrieval-augmented generation (RAG).

The goal of this project is not just to build models, but to design **reliable, modular, and deployable AI systems** that resemble real-world industry architectures.

---

## Overview

This portfolio brings together three main categories of systems:

- Machine Learning systems for prediction and decision support  
- NLP applications for text understanding and generation  
- A RAG-based document assistant for contextual question answering  

All components are integrated into a unified web application with a clean frontend and a scalable backend.

---

## Key Features

- End-to-end ML pipelines (data → features → model → inference)  
- Multiple NLP tasks (classification, NER, summarization, QA, translation)  
- Retrieval-Augmented Generation (RAG) system with vector search  
- Modular FastAPI backend with service-oriented design  
- Next.js frontend for interactive demos  
- Dockerized environment for consistent deployment  

---

## System Architecture

The system is designed with clear separation of concerns:

- API Layer → FastAPI routes for ML, NLP, and RAG endpoints  
- Service Layer → Business logic (ML inference, retrieval, prompt building)  
- Data Layer → Datasets, model artifacts, vector store  
- Frontend Layer → Next.js application consuming backend APIs  

---

## Machine Learning Systems

### 1. Customer Churn Prediction
- Classification model trained on behavioral and transactional data  
- Feature engineering for customer activity and usage patterns  
- Outputs churn probability and key influencing factors  

### 2. Demand Forecasting
- Time-series modeling for predicting future demand  
- Useful for inventory planning and supply chain optimization  

### 3. Financial Risk Prediction
- Predictive model for estimating financial risk exposure  
- Includes evaluation metrics and interpretability artifacts  

---

## NLP Systems

- Text Classification  
- Named Entity Recognition (NER)  
- Summarization  
- Question Answering  
- Translation  

---

## RAG (Retrieval-Augmented Generation)

- Document ingestion and preprocessing  
- Chunking and embedding generation  
- Vector search for relevant context retrieval  
- Prompt construction and LLM-based answer generation  

---

## Tech Stack

Backend: Python, FastAPI, Scikit-learn, FAISS, OpenAI API  
Frontend: Next.js, TypeScript, Tailwind CSS  
Infrastructure: Docker  

---

## Running the Project

Clone:
git clone https://github.com/amiripar/ai-ml-portfolio.git

Setup env:
OPENAI_API_KEY=your_api_key_here

Run:
docker compose up --build

---

## About

This project demonstrates building real-world AI systems with a focus on architecture, scalability, and practical deployment.
