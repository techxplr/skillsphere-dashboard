# 📊 SkillSphere Intelligence Dashboard

A full-stack web application providing real-time job market intelligence for Indian universities to bridge the gap between academia and industry demands.

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)](https://render.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

**Live Demo:** `[Link to your deployed Render static site]`

---

## 🎯 Problem Statement

Indian universities and colleges often lack real-time, granular visibility into job market demand—especially by region, industry, and role. As a result, there's a growing gap between what students are trained for and what employers actually need. This affects placement rates, student satisfaction, and the university’s reputation.

This project, **SkillSphere**, is a data-driven solution that provides insights into geographic job trends—including industries hiring, roles in demand, skill requirements, and salary benchmarks—so that universities can make informed decisions on placement strategies, course offerings, and skilling initiatives.

## ✨ Key Features

* **Executive Overview:** A high-level dashboard with key performance indicators (KPIs) on total job opportunities, average salaries, and the number of active industries and locations.
* **Geographic Intelligence:** An interactive map view and ranked lists to visualize job distribution and salary benchmarks across all Indian states.
* **Industry & Skills Analysis:** Deep dive into which industries are hiring the most and which skills are in high demand, complete with trend indicators.
* **Salary Analytics:** Comprehensive compensation insights, including salary progression by experience level and salary trends over the last six months.
* **Live Job Listings:** A searchable and filterable list of current job opportunities, allowing users to explore the raw data powering the dashboard.
* **Actionable Reports:** A reporting module to generate and download consolidated insights for placement teams and academic planners.

## 🛠️ Tech Stack

| Category      | Technology                                                                                                   |
| :------------ | :----------------------------------------------------------------------------------------------------------- |
| **Frontend** | **React**, **TypeScript**, **Vite**, **TanStack Query (React Query)**, **Tailwind CSS**, **Recharts**, **Zustand** (for UI state) |
| **Backend** | **Python**, **FastAPI**, **SQLAlchemy**, **Gunicorn** |
| **Database** | **PostgreSQL** |
| **Deployment**| **Render**, **Docker** (for local DB)                                                                          |

## 🚀 Local Development Setup

Follow these steps to get the project running on your local machine.

### Prerequisites

* [Node.js](https://nodejs.org/) (v18 or higher)
* [Python](https://www.python.org/) (v3.9 or higher)
* [Docker](https://www.docker.com/)

### 1. Backend Setup

First, set up and populate the PostgreSQL database, then run the API server.

```bash 
# 1. Navigate to the backend directory
cd backend

# 2. Create and activate a Python virtual environment
python3 -m venv venv
source venv/bin/activate
# On Windows: venv\Scripts\activate

# 3. Install Python dependencies
pip install -r requirements.txt

# 4. Start the PostgreSQL database using Docker
# (Ensure Docker Desktop is running)
docker run --name rjobdb -e POSTGRES_USER=rjob -e POSTGRES_PASSWORD=secret -e POSTGRES_DB=rjobdb -p 5432:5432 -d postgres

# 5. Prepare environment variables
# Copy the example .env file. The default values match the Docker command.
cp .env.example .env

# 6. Run the ETL script to populate the database
# IMPORTANT: Make sure the CSV_PATH in `scripts/import_jobs.py` points to your data file.
python3 scripts/import_jobs.py

# 7. Start the FastAPI server
uvicorn app.main:app --reload

```