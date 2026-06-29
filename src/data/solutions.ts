export interface Metric {
  label: string;
  value: string;
  subtext?: string;
}

export interface UseCaseData {
  title: string;
  description: string;
  type: 'venn' | 'chart' | 'table';
  chartData?: { label: string; value: number; color?: string }[];
  vennData?: { left: string; leftVal: string; right: string; rightVal: string; overlapVal: string };
  tableData?: { cohort: string; conversion: string; value: string; repeat: string }[];
}

export interface Solution {
  id: string;
  name: string;
  fullName: string;
  pillar: 'Planning' | 'Measurement' | 'Optimization' | 'Execution';
  subtitle: string;
  challenge: string;
  solution: string;
  impactMetrics: Metric[];
  howItWorks?: string[];
  requirements: string[];
  githubUrl: string;
  platforms: string[];
  useCases?: UseCaseData[];
  example?: {
    inputLabel: string;
    inputValue: string;
    outputLabel: string;
    outputValue: string;
    attributes?: { key: string; val: string; newVal: string }[];
  };
}

export const SOLUTIONS: Solution[] = [
  {
    id: 'giga',
    name: 'GIGA',
    fullName: 'Gemini Insights Generator & Analysis (GIGA)',
    pillar: 'Planning',
    subtitle: 'AI-powered campaign optimization',
    challenge: 'Identifying trending search queries is essential for campaign optimization and business growth, but extracting actionable insights remains a manual challenge.',
    solution: 'GIGA is an open-source solution that leverages Google\'s AI ecosystem to identify search trends, optimize Broad Match coverage, and generate ad copy ideas.',
    impactMetrics: [
      { label: 'Keyword Capacity', value: 'Up to 20', subtext: 'Comma-separated seeds analyzed' },
      { label: 'Demand Forecasting', value: 'Real-time', subtext: 'Identifies trending search queries' },
      { label: 'Optimization Speed', value: 'Instant', subtext: 'Generates structured search ad ideas' }
    ],
    howItWorks: [
      'Input a topic or brand keyword.',
      'Select market and language (e.g. English, Worldwide).',
      'Analyze search trends and demand signals in parallel.',
      'Receive actionable insights and search ad copy recommendations.'
    ],
    requirements: [
      'Google Ads API developer token',
      'Google Cloud with Vertex AI enabled',
      'Google Workspace access'
    ],
    githubUrl: 'https://github.com/google-marketing-solutions/giga', // Standard naming convention
    platforms: ['Google Ads', 'Google Cloud Platform', 'Google Workspace'],
    example: {
      inputLabel: 'Target Brand / Keywords',
      inputValue: 'jeans, sneakers',
      outputLabel: 'AI Generated Campaign Strategy & Ideas',
      outputValue: 'Campaign: Sneaker Styles & Trends\nAd Group: General Trainers\nKeywords: brown trainers, pink trainers, black and white sneakers\nAd Title: Find Your Perfect Trainers | Shop latest styles in trainers. Free shipping over $50!',
    }
  },
  {
    id: 'titan',
    name: 'Titan',
    fullName: 'Total Impact of Ad Network (Titan)',
    pillar: 'Measurement',
    subtitle: 'Total impact of Ad Network',
    challenge: 'Measuring the true incremental and cross-channel impact of running multiple campaigns (like Performance Max and Search) in parallel is difficult due to conversion overlap.',
    solution: 'Titan helps identify the correlational impact of running two campaigns in parallel, revealing how overlapping campaign audiences influence conversion outcomes.',
    impactMetrics: [
      { label: 'Reach Expansion', value: '35%', subtext: 'PMax ads reach on converters top of Search' },
      { label: 'Likelihood to Convert', value: '1.8x', subtext: 'When touched by both campaign groups' },
      { label: 'Conversion Overlap', value: '20%', subtext: 'In VAC + Search/PMax study' }
    ],
    howItWorks: [
      'Extract reach data: Impressions, Unique Users reached.',
      'Measure overlapping audiences between Campaign A and Campaign B.',
      'Analyze final conversions for pure and overlapping user cohorts.',
      'Generate a customized insights deck detailing power pair outcomes.'
    ],
    requirements: [
      'Overlapping campaign audiences running in parallel',
      'Google Ads account access with active campaigns (PMax + Search, or VAC + Search/PMax)',
      'Data access to conversion path details'
    ],
    githubUrl: 'https://github.com/google-marketing-solutions', // General organization URL as mentioned
    platforms: ['Google Ads', 'PMax', 'Search', 'DemandGen', 'VAC'],
    useCases: [
      {
        title: 'Use Case 1: Performance Max + Search/Shopping',
        description: 'Analysis based on 17 PMax + Search study results showing the incremental value of PMax on top of Search.',
        type: 'venn',
        vennData: {
          left: 'PMax Only',
          leftVal: '45%',
          right: 'Search Only',
          rightVal: '20%',
          overlapVal: '35%'
        },
        chartData: [
          { label: 'PMax Only Conv. Rate', value: 0.6, color: '#3b82f6' },
          { label: 'Search Only Conv. Rate', value: 1.6, color: '#60a5fa' },
          { label: 'PMax + Search (Overlap)', value: 2.8, color: '#1d4ed8' }
        ]
      },
      {
        title: 'Use Case 2: Video Action (VAC)/DemandGen + Search/PMax',
        description: 'Demonstrating how first touches by VAC/DemandGen significantly lift the ultimate conversion rate and value.',
        type: 'table',
        tableData: [
          { cohort: 'VAC Only', conversion: '0.09%', value: '$171.22', repeat: '1.57' },
          { cohort: 'PMax Only', conversion: '0.15%', value: '$152.40', repeat: '1.40' },
          { cohort: 'Overlap (Both)', conversion: '1.29%', value: '$202.81', repeat: '1.88' },
          { cohort: 'VAC 1st Touch', conversion: 'Lifted', value: '$246.68', repeat: '2.32' }
        ]
      }
    ]
  },
  {
    id: 'feedgen',
    name: 'FeedGen',
    fullName: 'FeedGen (Product Feed Generator)',
    pillar: 'Optimization',
    subtitle: 'Product feed automation',
    challenge: 'For advertisers working with Google Merchant Center (GMC), optimising feeds is crucial. However, manual content enrichment and fixing quality issues is highly tedious.',
    solution: 'FeedGen utilizes the power of Large Language Models (LLMs) on Google Cloud to automatically improve titles, write comprehensive descriptions, and fill missing attributes.',
    impactMetrics: [
      { label: 'Feed Enrichment', value: 'Fully Auto', subtext: 'No manual content team writing needed' },
      { label: 'Matching Power', value: 'Higher', subtext: 'Better query-matching on Google Shopping' },
      { label: 'Disapproval Rates', value: 'Reduced', subtext: 'Addresses GMC compliance gaps automatically' }
    ],
    howItWorks: [
      'Connect Google Merchant Center or import existing feed.',
      'Run LLM-based prompt tuning templates on Vertex AI.',
      'Deploy changes to titles and descriptions with a single click.',
      'Check quality validation rules before publishing.'
    ],
    requirements: [
      'Google Cloud project with Vertex AI API enabled',
      'Google Ads and Google Merchant Center (GMC) accounts',
      'General understanding of LLMs and prompt-tuning'
    ],
    githubUrl: 'https://github.com/google-marketing-solutions/feedgen',
    platforms: ['Google Merchant Center', 'Google Cloud Platform', 'Vertex AI'],
    example: {
      inputLabel: 'Standard Raw Feed Item',
      inputValue: 'Title: 2XU Men\'s Swimmers Compression Long Sleeve Top\nDescription: Lightweight, black PWX fabric, comfortable fit, UPF-50 protection.\nColor: -\nSize: M',
      outputLabel: 'FeedGen Optimized Feed Item',
      outputValue: 'Title: 2XU Men\'s Swim Compression Long Sleeve Top, Black, Size M, UPF-50\nDescription: A top choice for swimmers of all levels, the 2XU Men\'s Swim Compression Long Sleeve Top is made from lightweight, black PWX fabric, offering premium, comfortable support and UPF-50 UV protection.\nColor: Black\nSize: M'
    }
  },
  {
    id: 'dgpulse',
    name: 'Demand Gen Pulse',
    fullName: 'Demand Gen Pulse (DGPulse)',
    pillar: 'Optimization',
    subtitle: 'Demand Gen insights & optimization',
    challenge: 'Demand Gen campaigns help reach consumers across YouTube, Discover, and Gmail, but consolidating reporting across accounts to verify best practices can be highly complex.',
    solution: 'Demand Gen Pulse is a centralized Looker Studio dashboard that checks compliance with asset rules, monitors conversion health, and delivers actionable optimization tips.',
    impactMetrics: [
      { label: 'Consolidation', value: '100%', subtext: 'Centralized across multiple accounts' },
      { label: 'Insights Speed', value: 'Instant', subtext: 'Live Looker Studio report updates' },
      { label: 'Asset Diagnostics', value: 'Real-time', subtext: 'Checks asset group quality & rules' }
    ],
    howItWorks: [
      'Enable Google Cloud Platform with billing active.',
      'Run the extraction scripts utilizing your Google Ads Developer Token.',
      'Feed the output data directly into the custom Looker Studio template.',
      'Review suggestions for YouTube, Discover, and Gmail asset optimizations.'
    ],
    requirements: [
      'Google Cloud with billing enabled',
      'Google Ads developer token'
    ],
    githubUrl: 'https://github.com/google-marketing-solutions/dgpulse',
    platforms: ['Google Ads', 'YouTube', 'Discover', 'Gmail', 'Looker Studio']
  },
  {
    id: 'pmaximiser',
    name: 'Pmaximiser',
    fullName: 'pMaximizer',
    pillar: 'Optimization',
    subtitle: 'Performance Max optimization',
    challenge: 'Gaining detailed visibility into low-performing assets, creative group completeness, and product-level spend inside Performance Max is challenging due to consolidated black-box reporting.',
    solution: 'Pmaximiser is a Looker Studio dashboard that analyzes asset groups, signals, and conversion details to help advertisers scale performance and remove budget leaks.',
    impactMetrics: [
      { label: 'PMax Visibility', value: 'High', subtext: 'Granular view of hidden asset metrics' },
      { label: 'Creative Audit', value: 'Automated', subtext: 'Spots compliance with best practices' },
      { label: 'Product Control', value: 'Spot Lows', subtext: 'Highlights underperforming inventory' }
    ],
    howItWorks: [
      'Sync Google Ads campaign data via Google Cloud.',
      'Run SQL-based asset analytics routines.',
      'Visualize campaign strength, low-performing assets, and brand safety inside Looker Studio.',
      'Act on structured recommended actions.'
    ],
    requirements: [
      'Google Cloud with billing enabled',
      'Google Ads developer token'
    ],
    githubUrl: 'https://github.com/google-marketing-solutions/pmax_best_practices_dashboard',
    platforms: ['Google Ads', 'PMax', 'Looker Studio', 'Google Cloud Platform']
  },
  {
    id: 'pmax_themer',
    name: 'Pmax Themer',
    fullName: 'Pmax Themer',
    pillar: 'Optimization',
    subtitle: 'Thematic campaign structuring',
    challenge: 'PMax campaigns often fail to scale, and matching search themes manually is restricted by the standard limit of 25 search themes per asset group.',
    solution: 'A Colab-based tool that automatically imports keyword signals from existing Search campaigns and structures them into highly relevant, thematic PMax asset groups.',
    impactMetrics: [
      { label: 'Theme Alignment', value: 'Dynamic', subtext: 'Overcomes the standard 25-theme limit' },
      { label: 'Keyword Imports', value: 'Fully Auto', subtext: 'Leverages historical Search keywords' },
      { label: 'Conversion Lift', value: 'Scales PMax', subtext: 'Better ROI by refining target audiences' }
    ],
    howItWorks: [
      'Identify an active PMax campaign and high-performing Search campaigns.',
      'Launch the provided Google Colab notebook.',
      'Input Google Ads developer token and authenticate access.',
      'The notebook analyzes search queries, groups them by intent theme, and creates new asset groups.'
    ],
    requirements: [
      'An active PMax campaign',
      'Active Search campaigns with rich keyword history',
      'A Google Ads Developer Token'
    ],
    githubUrl: 'https://github.com/google-marketing-solutions', // general repo organization
    platforms: ['Google Ads', 'PMax', 'Google Colab']
  },
  {
    id: 'topic_mine',
    name: 'Topic Mine',
    fullName: 'Topic Mine',
    pillar: 'Execution',
    subtitle: 'Content & trend discovery',
    challenge: 'Staying up to date with fast-moving industry trends is hard, and creating catchy ad copy matching those trending topics is extremely labor-intensive.',
    solution: 'Topic Mine monitors popular trends, extracts relevant topics, and automatically generates high-qualityheadlines, descriptions, and keywords using Gemini.',
    impactMetrics: [
      { label: 'Time Reduction', value: '10x Less', subtext: 'Time spent in the creative ideation phase' },
      { label: 'ROAS Impact', value: 'Increased', subtext: 'Compared to standard, static generic copy' },
      { label: 'Asset Relevance', value: 'High', subtext: 'Continuously updated with real-time news' }
    ],
    howItWorks: [
      'Configure trends sources and business objectives.',
      'Topic Mine scans current search queries and trends topics.',
      'Generates creative headlines, descriptions, and keywords using Gemini.',
      'Syncs directly to SA360 or DV360 campaign definitions.'
    ],
    requirements: [
      'SA360 or DV360 enterprise accounts',
      'Google Cloud Platform project',
      'IT resources to deploy and maintain server-side scripts'
    ],
    githubUrl: 'https://github.com/google-marketing-solutions/topic-mine',
    platforms: ['SA360', 'DV360', 'Google Cloud Platform', 'Gemini Pro']
  },
  {
    id: 'description_genius',
    name: 'Description Genius',
    fullName: 'Description Genius',
    pillar: 'Execution',
    subtitle: 'Automated ad descriptions',
    challenge: 'Writing unique, tailored product descriptions for thousands of inventory items is incredibly time-consuming and expensive for e-commerce marketers.',
    solution: 'Description Genius utilizes Gemini Pro to automate the generation of compelling, human-readable, and styled product descriptions at scale using a simple spreadsheet upload.',
    impactMetrics: [
      { label: 'Interface Complexity', value: 'Low', subtext: 'Simple CSV upload dashboard' },
      { label: 'Flexibility', value: 'Few-Shot', subtext: 'Tune tone and style dynamically' },
      { label: 'Formats Supported', value: 'HTML/Text', subtext: 'Directly publishable to website CMS' }
    ],
    howItWorks: [
      'Upload a CSV file containing basic product attributes (Color, Material, Price).',
      'Define target tone (captivating, professional, adventurous) and custom prompts.',
      'Gemini Pro generates highly descriptive, structured marketing text.',
      'Download completed descriptions formatted for your CMS or GMC.'
    ],
    requirements: [
      'Google Cloud Project with billing',
      'Vertex AI API enabled'
    ],
    githubUrl: 'https://github.com/google-marketing-solutions/description_genius',
    platforms: ['Google Cloud Platform', 'Vertex AI', 'Google Merchant Center'],
    example: {
      inputLabel: 'Raw Product Specification',
      inputValue: 'Color: Black\nMaterial: Leather\nType: Pants\nSize: S-M-L\nPrice: $250\nCare: Hand wash',
      outputLabel: 'Gemini-Generated Description',
      outputValue: 'These black leather pants are a luxurious and durable addition to any wardrobe. Crafted from high-quality material that provides warmth and breathability, they are perfect for various weather conditions. Available in sizes S, M, and L, these pants offer a tailored fit. At $250, they are an investment in timeless quality. To maintain their luxurious feel, hand washing is recommended.'
    }
  },
  {
    id: 'copycat',
    name: 'Copycat',
    fullName: 'Copycat Search Ad Generator',
    pillar: 'Execution',
    subtitle: 'High-performing copy generation',
    challenge: 'Writing distinct search ads at scale is difficult, resulting in generic copy that lacks a brand\'s unique tone of voice, identity, and structured style.',
    solution: 'Copycat uses Gemini to analyze existing high-performing or competitor search ads, learn their unique tone of voice, and generate similar high-converting ad variations.',
    impactMetrics: [
      { label: 'Brand Alignment', value: '100%', subtext: 'Replicates proven tone of voice' },
      { label: 'Campaign Velocity', value: 'Faster', subtext: 'Launch search campaigns in minutes' },
      { label: 'Uniqueness', value: 'Copy-Safe', subtext: 'Learns structures without direct plagiarism' }
    ],
    howItWorks: [
      'Input URLs or examples of existing high-performing Search ads.',
      'Provide a target list of new keywords to incorporate.',
      'Copycat reverse-engineers style sheets and brand parameters.',
      'Gemini outputs up to 15 headlines and 4 descriptions matching the pattern.'
    ],
    requirements: [
      'Existing high-quality Search ads for reference',
      'A set of new target keywords',
      'Google Cloud with billing enabled',
      'Gemini API enabled'
    ],
    githubUrl: 'https://github.com/google-marketing-solutions/copycat',
    platforms: ['Google Ads', 'Google Cloud Platform', 'Gemini API']
  },
  {
    id: 'rsa_generator',
    name: 'RSA AI Generator',
    fullName: 'Responsive Search Ad (RSA) AI Generator',
    pillar: 'Execution',
    subtitle: 'Responsive Search Ad creation',
    challenge: 'Creating multiple headlines and descriptions for Responsive Search Ads requires massive creative effort, slowing down campaign setup and reducing Ad Strength scores.',
    solution: 'An open-source, Sheets-based tool that leverages Gemini to craft asset variations, increasing ad diversity and improving Ad Strength for higher clicks and conversions.',
    impactMetrics: [
      { label: 'Language Reach', value: '102 Langs', subtext: 'Full support for international campaigns' },
      { label: 'Format Compatibility', value: 'Direct CSV', subtext: 'Export directly to Google Ads Editor' },
      { label: 'Ad Strength Impact', value: 'Excellent', subtext: 'Maximizes assets with high diversity' }
    ],
    howItWorks: [
      'Set up the simple Google Spreadsheet config template.',
      'Define target keywords and landing page goals.',
      'Trigger Gemini to run bulk creation inside the Sheet.',
      'Review suggestions, select top picks, and export to Google Ads Editor.'
    ],
    requirements: [
      'Google Spreadsheet access',
      'Google Ads access & Ads API developer token (optional for sync)',
      'Google Cloud Platform project',
      'Gemini API key (AI Studio or Vertex AI with billing)'
    ],
    githubUrl: 'https://github.com/google-marketing-solutions/rsa-ai-generator',
    platforms: ['Google Spreadsheet', 'Google Ads', 'Google Ads Editor', 'Gemini API']
  }
];
