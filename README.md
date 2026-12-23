# Abhiram | Developer Portfolio

A responsive personal portfolio for Abhiram Sri Krishna Gowravajjula, a B.Tech Computer Science and Engineering student at SRM University, AP (Class of 2027). It showcases selected AI/ML and full-stack projects, research experience, skills, and achievements.

## Website

[View the deployed portfolio](https://abhiram-dev-portfolio.fairyjackrabbit5.chatgpt.site)

The hosted portfolio is currently private and requires the owner's sign-in. This repository contains its standalone, static source.

## Features

- Responsive bento-grid layout with a dark glassmorphism design and a persistent light/dark theme.
- Filterable project gallery and accessible project detail dialogs.
- Matching research and community cards with detail dialogs, education, technical skills, GitHub and LinkedIn links.
- Downloadable resume with the personal phone number removed.

## Selected projects

| Project | Area | Repository |
| --- | --- | --- |
| Vision Estate | Computer vision and semantic search | [Team repository](https://github.com/asrithtanniru/VisionEstate) |
| InvoiceFlow | Full stack and MCP integration | [Source](https://github.com/abhiram-1115/InvoiceFlow) |
| MT-ISA | NLP and multi-task learning | [Source](https://github.com/abhiram-1115/MT-ISA) |
| PDF Chatbot | Generative AI and document Q&A | [Source](https://github.com/abhiram-1115/chatbot) |
| QueueCTL | Backend task queue | [Source](https://github.com/abhiram-1115/queueCTL) |

## Tech stack

HTML5, CSS3 and vanilla JavaScript. No build step or external dependencies.

## Run locally

```bash
git clone https://github.com/abhiram-1115/portfolio.git
cd portfolio
python -m http.server 8000
```

Open http://localhost:8000 in a browser.

## Project structure

```
portfolio/
├── index.html          # Content and page structure
├── style.css           # Responsive layout, themes and animations
├── app.js              # Project filters, dialogs and theme preferences
├── Abhiram_Resume.pdf  # Privacy-conscious resume copy
└── README.md
```

## Maintenance

Update the project cards in `index.html` and their detail data in `app.js` together. No environment variables or API keys are required. The commit history is a staged import of the working, AI-assisted portfolio; timestamps reflect this repository setup.

Connect: [GitHub](https://github.com/abhiram-1115) · [LinkedIn](https://www.linkedin.com/in/sri-krishna-abhiram)
