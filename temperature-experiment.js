/**
 * Project 1: Temperature Experiment (0 vs 1)
 * Emganwini Nedbank Hub | Master Project Portfolio
 * Created by Tonde
 */

require('dotenv').config();
const { summarizeText } = require('./summarizer');

const testText = `
Renewable energy sources such as solar photovoltaic, wind turbine farms, and hydroelectric installations have witnessed exponential growth across the globe over the past decade. Decreasing hardware production costs combined with international policy mandates aimed at decarbonization have accelerated investment in clean power generation. Despite these significant advances, the integration of intermittent renewable energy into existing national grids poses formidable engineering challenges, including energy storage constraints, grid frequency stabilization, and seasonal generation volatility. Developing advanced high-capacity battery systems, smart grid demand-response algorithms, and decentralized microgrids remains crucial to overcoming these hurdles and transitioning to a fully resilient green energy infrastructure.
`;

async function runExperiment() {
  console.log('====================================================');
  console.log('AI Text Summarizer - Temperature Comparison Experiment');
  console.log('Comparing Temperature 0 (Deterministic) vs Temperature 1 (Creative)');
  console.log('====================================================\n');

  console.log('Source Text:');
  console.log(testText.trim());
  console.log('\n----------------------------------------------------\n');

  try {
    console.log('--- Test Run 1: Temperature = 0.0 (Greedy / Focused / Deterministic) ---');
    const summaryTemp0Run1 = await summarizeText(testText, 0.0);
    console.log(summaryTemp0Run1);

    console.log('\n--- Test Run 2: Temperature = 0.0 (Repeat Verification) ---');
    const summaryTemp0Run2 = await summarizeText(testText, 0.0);
    console.log(summaryTemp0Run2);

    console.log('\n----------------------------------------------------\n');

    console.log('--- Test Run 1: Temperature = 1.0 (Creative / Exploratory / Varied) ---');
    const summaryTemp1Run1 = await summarizeText(testText, 1.0);
    console.log(summaryTemp1Run1);

    console.log('\n--- Test Run 2: Temperature = 1.0 (Repeat Verification) ---');
    const summaryTemp1Run2 = await summarizeText(testText, 1.0);
    console.log(summaryTemp1Run2);

    console.log('\n====================================================');
    console.log('Experiment completed successfully.');
    console.log('====================================================');
  } catch (error) {
    console.error('Experiment failed with error:', error.message);
  }
}

if (require.main === module) {
  runExperiment();
}

module.exports = {
  runExperiment,
};
