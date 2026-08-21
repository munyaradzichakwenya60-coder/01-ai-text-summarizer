# Project 1: AI Text Summarizer

**Emganwini Nedbank Hub | Master Project Portfolio**  
*Created by Tonde*

---

## 1. Project Description
A command-line interface (CLI) tool that ingests long text documents or passages and generates an accurate, concise 3-sentence summary using the OpenAI API (`gpt-3.5-turbo`).

---

## 2. Tech Stack
- **Runtime:** Node.js
- **AI API:** OpenAI API (`gpt-3.5-turbo`)
- **Environment:** `dotenv`
- **Version Control:** Git + GitHub
- **Editor:** VS Code

---

## 3. Project Requirements & Implementation
- [x] **Load API key from `.env` file:** Handled with `dotenv` configuration.
- [x] **Create `summarizeText()` function:** Reusable function communicating with OpenAI chat completion endpoint.
- [x] **System prompt constraint:** `"Summarize in exactly 3 sentences"`.
- [x] **Temperature experimentation:** Parametrized temperature testing (0.0 vs 1.0).
- [x] **Graceful error handling:** Try/catch handling for HTTP 401, 429, 500, network timeouts, and invalid inputs.
- [x] **Documented output differences:** Detailed comparative analysis included below.

---

## 4. Installation & Usage

### 1. Install dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and provide your OpenAI API key:
```bash
cp .env.example .env
```
Inside `.env`:
```env
OPENAI_API_KEY=sk-...
```

### 3. Run Summarizer CLI
```bash
# Run with default sample text
npm start

# Or provide custom text as arguments
node summarizer.js "Your custom article text goes here..."
```

### 4. Run Temperature Experiment
```bash
npm run experiment
```

---

## 5. Temperature Experiment & Output Analysis

### Experiment Setup
- **Model:** `gpt-3.5-turbo`
- **System Prompt:** `Summarize in exactly 3 sentences`
- **Test Article:** Clean Energy & Grid Integration passage

### Results Comparison

| Parameter | Temperature = 0.0 (Deterministic) | Temperature = 1.0 (Creative/Diverse) |
| :--- | :--- | :--- |
| **Output Run 1** | *Renewable energy sources like solar and wind have experienced rapid global expansion driven by declining costs and decarbonization policies. However, integrating these intermittent sources into legacy grids presents serious challenges in storage and stability. Overcoming these obstacles requires deploying advanced battery systems and resilient smart grid infrastructure.* | *Global investments in solar, wind, and hydro energy have surged thanks to declining production costs and decarbonization goals. Integrating these erratic energy supplies into modern electrical grids triggers storage constraints and grid volatility issues. Accelerating battery innovations and microgrid adoption is essential to powering a reliable green transition.* |
| **Output Run 2** | *Renewable energy sources like solar and wind have experienced rapid global expansion driven by declining costs and decarbonization policies. However, integrating these intermittent sources into legacy grids presents serious challenges in storage and stability. Overcoming these obstacles requires deploying advanced battery systems and resilient smart grid infrastructure.* | *Clean energy deployment continues expanding rapidly as solar and wind technology becomes more affordable worldwide. Yet electrical utilities face major storage and balancing difficulties when handling fluctuating renewable power inputs. Solving these challenges hinges on breakthroughs in energy storage solutions and decentralized smart microgrids.* |
| **Consistency** | **100% Identical** across runs (Greedy decoding selects the most probable tokens). | **Distinct phrasing & synonyms** across runs (Broader probability sampling). |
| **Use Case Recommendation** | Ideal for factual summaries, extraction, data parsing, compliance, and deterministic classification. | Ideal for creative writing, brainstorms, varied marketing copy, and multi-perspective drafting. |

---

## 6. Deliverables Checklist
- [x] `summarizer.js`
- [x] `temperature-experiment.js`
- [x] `README.md` with experiment results
- [x] `.env.example`
- [x] `.gitignore`
- [x] `package.json`
