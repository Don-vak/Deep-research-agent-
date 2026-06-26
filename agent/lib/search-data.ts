export interface SearchResult {
  title: string;
  url: string;
  snippet: string;
}

const MOCK_DATASETS: Record<string, SearchResult[]> = {
  default: [
    {
      title: "Wikipedia: Knowledge Base",
      url: "https://en.wikipedia.org/wiki/Knowledge",
      snippet: "Knowledge is an awareness of facts, information, descriptions, skills, or acquired through experience or education.",
    },
    {
      title: "Britannica: Research Methods",
      url: "https://www.britannica.com/science/research-methods",
      snippet: "Research methods are the strategies, processes, and techniques used to collect and analyze data.",
    },
    {
      title: "Google Scholar",
      url: "https://scholar.google.com/",
      snippet: "Google Scholar provides a simple way to broadly search for scholarly literature across disciplines.",
    },
    {
      title: "arXiv: Latest Research",
      url: "https://arxiv.org/",
      snippet: "arXiv is a free distribution service and an open-access archive for scholarly articles.",
    },
    {
      title: "Nature: Scientific Reports",
      url: "https://www.nature.com/srep/",
      snippet: "Scientific Reports is an open access journal publishing original research from all areas of the sciences.",
    },
  ],
};

const knownTopics: Record<string, SearchResult[]> = {
  "artificial intelligence": [
    { title: "Stanford AI Lab", url: "https://ai.stanford.edu/", snippet: "Stanford Artificial Intelligence Laboratory conducts fundamental research in AI, machine learning, and robotics." },
    { title: "OpenAI Research", url: "https://openai.com/research/", snippet: "OpenAI creates and promotes safe and beneficial artificial general intelligence through research." },
    { title: "DeepMind", url: "https://www.deepmind.com/research", snippet: "DeepMind is a world-leading AI research company pushing the boundaries of artificial intelligence." },
    { title: "MIT AI Lab", url: "https://www.csail.mit.edu/", snippet: "MIT CSAIL pioneers research in artificial intelligence, machine learning, and computer science." },
    { title: "Nature: AI Research", url: "https://www.nature.com/subjects/artificial-intelligence", snippet: "Nature's collection of AI research articles covering breakthroughs in deep learning and neural networks." },
  ],
  "climate change": [
    { title: "IPCC Reports", url: "https://www.ipcc.ch/reports/", snippet: "The IPCC assesses the science related to climate change, its impacts, and potential adaptation strategies." },
    { title: "NASA Climate", url: "https://climate.nasa.gov/", snippet: "NASA provides vital data on climate change, global temperatures, and environmental monitoring." },
    { title: "NOAA Climate", url: "https://www.climate.gov/", snippet: "NOAA Climate.gov provides science and information for a climate-smart nation." },
    { title: "World Resources Institute", url: "https://www.wri.org/climate", snippet: "WRI researches climate solutions including clean energy, sustainable transport, and forest protection." },
    { title: "UN Climate Action", url: "https://www.un.org/en/climatechange", snippet: "United Nations climate action resources and reports on global climate initiatives." },
  ],
  "quantum computing": [
    { title: "IBM Quantum", url: "https://www.ibm.com/quantum", snippet: "IBM Quantum leads in quantum computing hardware, software, and cloud-accessible quantum systems." },
    { title: "Google Quantum AI", url: "https://quantumai.google/", snippet: "Google Quantum AI advances quantum computing research toward building useful quantum computers." },
    { title: "Quantum Computing Report", url: "https://quantumcomputingreport.com/", snippet: "Independent news, analysis, and information about the quantum computing industry." },
    { title: "Nature: Quantum Information", url: "https://www.nature.com/subjects/quantum-information", snippet: "Nature's collection of quantum computing and quantum information research articles." },
    { title: "arXiv: Quantum Physics", url: "https://arxiv.org/abs/quant-ph", snippet: "Latest preprints in quantum physics and quantum computing research." },
  ],
  "renewable energy": [
    { title: "IRENA", url: "https://www.irena.org/", snippet: "International Renewable Energy Agency provides data and analysis on renewable energy technologies." },
    { title: "IEA Renewables", url: "https://www.iea.org/energy-system/renewables", snippet: "IEA analysis on renewable energy markets, policies, and technology deployment worldwide." },
    { title: "NREL", url: "https://www.nrel.gov/", snippet: "National Renewable Energy Laboratory researches clean energy technologies and solutions." },
    { title: "BloombergNEF", url: "https://about.bnef.com/", snippet: "BloombergNEF provides research and analysis on clean energy and decarbonization." },
    { title: "Energy.gov Renewables", url: "https://www.energy.gov/eere/renewable-energy", snippet: "US Department of Energy resources on renewable energy technologies and deployment." },
  ],
  "machine learning": [
    { title: "Scikit-learn Documentation", url: "https://scikit-learn.org/stable/", snippet: "Scikit-learn is a machine learning library for Python with tools for classification, regression, and clustering." },
    { title: "TensorFlow", url: "https://www.tensorflow.org/", snippet: "TensorFlow is an end-to-end open source platform for machine learning." },
    { title: "PyTorch", url: "https://pytorch.org/", snippet: "PyTorch is an open source machine learning framework that accelerates research and production." },
    { title: "MLOps Community", url: "https://mlops.community/", snippet: "MLOps Community provides resources and best practices for machine learning operations." },
    { title: "Papers With Code", url: "https://paperswithcode.com/", snippet: "Papers With Code tracks machine learning research papers and their implementations." },
  ],
};

export function searchWeb(query: string, count: number = 5): SearchResult[] {
  const lowerQuery = query.toLowerCase();

  for (const [topic, results] of Object.entries(knownTopics)) {
    if (lowerQuery.includes(topic)) {
      return results.slice(0, count);
    }
  }

  const keywordResults: SearchResult[] = [];
  for (const [, results] of Object.entries(knownTopics)) {
    for (const result of results) {
      if (keywordResults.length >= count) break;
      if (
        result.title.toLowerCase().includes(lowerQuery) ||
        result.snippet.toLowerCase().includes(lowerQuery)
      ) {
        keywordResults.push(result);
      }
    }
    if (keywordResults.length >= count) break;
  }

  if (keywordResults.length > 0) {
    return keywordResults.slice(0, count);
  }

  return MOCK_DATASETS.default.slice(0, count);
}
