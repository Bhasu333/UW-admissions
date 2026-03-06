# UW Admissions Competitiveness App

A Vanilla JS, HTML, and CSS web application that helps prospective University of Washington applicants calculate their competitiveness score based on the 2025-2026 Common Data Set and specific major requirements.

## Features
- **First-Year & Transfer Support:** Separate data pipelines and requirements for different applicant types.
- **Embedded Dataset:** Uses localized JSON data extracted from official UW Seattle admissions statistics (Source: https://uw-s3-cdn.s3.us-west-2.amazonaws.com/wp-content/uploads/sites/162/2026/02/27111247/CDS_2025-2026_Seattle.pdf — data snapshot: 2026-03-05).
- **Dynamic Scoring:** Evaluates user GPA and selected courses against historical admission averages and major prerequisites (Source: https://admit.washington.edu/apply/ — data snapshot: 2026-03-05).
- **Zero Dependencies:** Pure static files for immediate local and web execution.

## Getting Started
To run the app locally, simply open the `index.html` file in your preferred web browser. No local server or build tools are required!
