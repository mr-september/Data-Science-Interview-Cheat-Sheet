import React, { useState } from 'react';
import { 
  BookOpen, 
  Database, 
  BarChart2, 
  Cpu, 
  Layers, 
  Terminal, 
  Printer, 
  Moon, 
  Sun,
  Wrench,
  Activity,
  GitBranch,
  Server, 
  Calculator,
  Type
} from 'lucide-react';
import Section from './components/Section';
import CodeBlock from './components/CodeBlock';
import BulletList from './components/BulletList';
import { FontSizeContext, FontSize } from './contexts/FontSizeContext';

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [fontSize, setFontSize] = useState<FontSize>('normal');
  const [expanded, setExpanded] = useState<{[key: string]: boolean}>({
    loading: true,
    cleaning: true,
    feature_eng: true,
    eda: true,
    stats: true,
    modeling: true,
    datastruct: true,
    patterns: true,
    engineering: true, 
    sql: true,
    unsupervised: true,
    lifecycle: true
  });

  const toggleSection = (key: string) => {
    setExpanded(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleAll = (state: boolean) => {
    const newState = Object.keys(expanded).reduce((acc: any, key) => {
      acc[key] = state;
      return acc;
    }, {});
    setExpanded(newState);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <FontSizeContext.Provider value={{ fontSize }}>
      <div className={`min-h-screen ${darkMode ? 'dark' : ''} bg-slate-100 dark:bg-slate-950 transition-colors duration-300 print:bg-white`}>
        {/* Header */}
        <header className="sticky top-0 z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 p-4 print:static print:bg-transparent print:border-none print:p-0 print:mb-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight print:text-3xl print:text-black">
                <span className="text-blue-600 dark:text-blue-400 print:text-black">DS</span> Interview Cheat Sheet
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 print:text-gray-600">Python • SQL • A/B Testing • Modeling</p>
            </div>
            
            <div className="flex items-center gap-3 print:hidden">
               {/* Font Size Selector */}
               <div className="flex items-center gap-1.5 px-2 py-1.5 bg-slate-200 dark:bg-slate-800 rounded hover:bg-slate-300 transition-colors">
                  <Type size={14} className="text-slate-700 dark:text-slate-300" />
                  <select 
                    value={fontSize} 
                    onChange={(e) => setFontSize(e.target.value as FontSize)}
                    className="bg-transparent text-xs font-medium text-slate-700 dark:text-slate-300 outline-none border-none cursor-pointer appearance-none pr-2"
                    aria-label="Font Size"
                  >
                    <option value="normal">Normal</option>
                    <option value="large">Large</option>
                    <option value="xlarge">Extra</option>
                  </select>
               </div>

               <button onClick={() => toggleAll(true)} className="px-3 py-1.5 text-xs font-medium bg-slate-200 dark:bg-slate-800 rounded hover:bg-slate-300 text-slate-700 dark:text-slate-300 transition-colors">Expand All</button>
               <button onClick={() => toggleAll(false)} className="px-3 py-1.5 text-xs font-medium bg-slate-200 dark:bg-slate-800 rounded hover:bg-slate-300 text-slate-700 dark:text-slate-300 transition-colors">Collapse</button>
              <button 
                onClick={handlePrint}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium transition-colors shadow-sm"
              >
                <Printer size={18} /> Print / PDF
              </button>
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-yellow-400 hover:bg-slate-300 transition-colors"
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>
          </div>
        </header>

        {/* Content Grid */}
        <main className="max-w-7xl mx-auto p-4 print:p-0">
          <div className="columns-1 md:columns-2 xl:columns-3 gap-6 space-y-6 print:block print:columns-2 print:gap-6">
            
            {/* 1. Imports & Data Loading */}
            <Section 
              title="Imports & Data Loading" 
              icon={Terminal} 
              isOpen={expanded.loading} 
              toggle={() => toggleSection('loading')}
            >
              <CodeBlock 
                label="Common Stack"
                code={`import pandas as pd\nimport numpy as np\nimport matplotlib.pyplot as plt\nimport seaborn as sns\nfrom scipy import stats\nimport statsmodels.api as sm # Critical for stats\nimport zipfile, os`}
              />
              <CodeBlock 
                label="Memory Optimization (Large Data)"
                code={`# 1. Chunking (Iterate over massive files)\nchunk_iter = pd.read_csv('big_data.csv', chunksize=10000)\nfor chunk in chunk_iter:\n    process(chunk)\n\n# 2. Filtering Cols & Types (Save RAM)\ndf = pd.read_csv('data.csv', \n    usecols=['id', 'category', 'value'], \n    dtype={'id': 'int32', 'value': 'float32'}\n)`}
              />
            </Section>

            {/* 2. Data Cleaning */}
            <Section 
              title="Data Cleaning & Processing" 
              icon={Layers} 
              isOpen={expanded.cleaning} 
              toggle={() => toggleSection('cleaning')}
            >
              <CodeBlock 
                label="Inspecting Nulls & Infinity"
                code={`# Nulls (Missing Values)\ndf.isna().sum()\n\n# Infinity (e.g. 1/0 error)\n# Models crash on Inf just like NaN!\nnp.isinf(df.select_dtypes(np.number)).sum()\n\n# The 'Safe' Filter (Not NaN AND Not Inf)\ndf = df[np.isfinite(df['numeric_col'])]`}
              />
              <CodeBlock 
                label="Imputation & Handling"
                code={`# Simple Fill\ndf['col'] = df['col'].fillna(df['col'].median())\n\n# Drop missing\ndf.dropna(subset=['critical_col'], inplace=True)`}
              />
              <CodeBlock 
                label="Outliers (Z-Score)"
                code={`z_scores = stats.zscore(df.select_dtypes(include=np.number))\nabs_z_scores = np.abs(z_scores)\n# Keep rows where ALL cols are within 3 sigma\nclean_df = df[(abs_z_scores < 3).all(axis=1)]`}
              />
            </Section>

            {/* 3. Feature Engineering */}
            <Section 
              title="Feature Engineering" 
              icon={Wrench} 
              isOpen={expanded.feature_eng} 
              toggle={() => toggleSection('feature_eng')}
            >
              <CodeBlock 
                label="Scaling (Num) & Encoding (Cat)"
                code={`from sklearn.preprocessing import (\n  StandardScaler, MinMaxScaler, OneHotEncoder\n)\n\n# Scaling (Distance models like KNN/SVM/NeuralNets)\nscaler = StandardScaler() # z = (x-u)/s\nX_scaled = scaler.fit_transform(X_train)\n\n# OneHot (For nominal: Red, Blue, Green)\nohe = OneHotEncoder(sparse=False, handle_unknown='ignore')\nX_cat = ohe.fit_transform(df[['color']])`}
              />
              <CodeBlock 
                label="Transformations & Interactions"
                code={`from sklearn.preprocessing import PolynomialFeatures\n\n# 1. Log Transform (Fix Skew/Variance)\n# Use log1p (log(x+1)) to handle zeros safely\ndf['log_rev'] = np.log1p(df['revenue'])\n\n# 2. Ratios (Domain Knowledge)\ndf['clicks_per_user'] = df['clicks'] / df['users']\n\n# 3. Polynomial/Interaction Features\npoly = PolynomialFeatures(degree=2, interaction_only=True)\nX_poly = poly.fit_transform(X[['a', 'b']]) # Adds a*b`}
              />
              <CodeBlock 
                label="Dimensionality Reduction (PCA)"
                code={`from sklearn.decomposition import PCA\n# 1. Scale data FIRST (Required for PCA)\n# 2. Initialize with float (0.95) to keep 95% variance\npca = PCA(n_components=0.95)\nX_pca = pca.fit_transform(X_scaled)\n\n# View variance ratio per component\nprint(pca.explained_variance_ratio_)`}
              />
              <CodeBlock 
                label="Advanced Imbalance (SMOTE+)"
                code={`from imblearn.combine import SMOTETomek, SMOTEENN\n\n# SMOTETomek: Over-sample minority, then clean \n# noisy links (Tomek links) between classes\nsampler = SMOTETomek(random_state=42)\n\n# Only apply to TRAIN set to avoid leakage!\nX_res, y_res = sampler.fit_resample(X_train, y_train)`}
              />
            </Section>

            {/* 4. EDA & Visuals */}
            <Section 
              title="EDA & Visualization" 
              icon={BarChart2} 
              isOpen={expanded.eda} 
              toggle={() => toggleSection('eda')}
            >
              <CodeBlock 
                label="Plotting Patterns"
                code={`# Distribution\nsns.histplot(data=df, x='age', hue='target', kde=True)\n\n# Ordered Categorical Plot (Crucial for Interviews)\norder = df.groupby('category')['value'].median().sort_values().index\nsns.stripplot(x='category', y='value', order=order, data=df)\n\n# Correlations\nsns.heatmap(df.corr(), annot=True, cmap='coolwarm')`}
              />
            </Section>

            {/* 5. Statistics & A/B Testing */}
            <Section 
              title="Stats & A/B Testing" 
              icon={Calculator} 
              isOpen={expanded.stats} 
              toggle={() => toggleSection('stats')}
            >
               <CodeBlock 
                label="Sample Size / Power Analysis"
                code={`import statsmodels.stats.api as sms\n\n# How many samples do we need?\neffect_size = sms.proportion_effectsize(0.10, 0.12)\nrequired_n = sms.NormalIndPower().solve_power(\n    effect_size, power=0.8, alpha=0.05, ratio=1\n)\nprint(f"Need {required_n:.0f} samples per group")`}
              />
              <CodeBlock 
                label="Bootstrapping (CI for any Metric)"
                code={`# Useful for metrics like 'Median' without standard errors\nmeans = []\nfor _ in range(1000):\n    sample = data.sample(frac=1, replace=True)\n    means.append(sample['value'].mean())\n\nci_lower = np.percentile(means, 2.5)\nci_upper = np.percentile(means, 97.5)`}
              />
            </Section>

            {/* 6. Data Structures (Core & Custom) */}
            <Section 
              title="Data Structures (Core & Custom)" 
              icon={Cpu} 
              isOpen={expanded.datastruct} 
              toggle={() => toggleSection('datastruct')}
            >
              <CodeBlock 
                label="Core Python Complexity"
                code={`# List: O(1) append/pop, O(n) ins/del/search, O(k) slice\nlst = [x**2 for x in range(5)] # Comprehension\n\n# Dict: O(1) avg get/set. Keys must be hashable\nd = {k: v for k, v in zip(keys, vals)}\n\n# Set: O(1) check. frozenset is immutable\ns = set([1, 2]) | set([2, 3]) # Union O(len(s)+len(t))`}
              />
               <CodeBlock 
                label="Collections & Heaps"
                code={`from collections import deque, Counter, defaultdict\nimport heapq\n\n# Deque (Double-ended Queue)\nq = deque([1,2]); q.append(3); q.popleft() # O(1) FIFO\n\n# Heap (Priority Queue) - Min Heap by default\narr = [5, 7, 9]; heapq.heapify(arr) # O(N)\nmin_val = heapq.heappop(arr)    # O(log N)\nheapq.heappush(arr, 4)          # O(log N)\nlargest = heapq.nlargest(3, arr) # Top K`}
              />
               <CodeBlock 
                label="Custom Classes (Interview Std)"
                code={`class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val; self.next = next\n\nclass TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val; self.left = left; self.right = right\n\nclass Trie:\n    def __init__(self): self.children = {}; self.is_end = False\n    def insert(self, word):\n        node = self\n        for char in word:\n            node = node.children.setdefault(char, Trie())\n        node.is_end = True`}
              />
            </Section>

            {/* 7. Algorithms & Patterns */}
            <Section 
              title="Algorithms & Patterns" 
              icon={GitBranch} 
              isOpen={expanded.patterns} 
              toggle={() => toggleSection('patterns')}
            >
               <CodeBlock 
                label="Traversals (BFS & DFS)"
                code={`# BFS (Shortest Path Unweighted / Level Order)\nq = deque([root]); visited = {root}\nwhile q:\n    node = q.popleft()\n    for neighbor in adj[node]:\n        if neighbor not in visited: ...\n\n# DFS (Backtracking / Exhaustive Paths)\ndef dfs(node, visited):\n    if node in visited: return\n    visited.add(node)\n    for neighbor in adj[node]: dfs(neighbor, visited)`}
              />
              <CodeBlock 
                label="Search & Sort"
                code={`import bisect\n# Binary Search O(log N) - List MUST be sorted\nidx = bisect.bisect_left(nums, target)\nfound = idx < len(nums) and nums[idx] == target\n\n# Sorting O(N log N)\n# Custom Sort: Sort by length, then alphabetical\nwords.sort(key=lambda x: (len(x), x))`}
              />
               <CodeBlock 
                label="Key Patterns: Window & 2-Ptr"
                code={`# Sliding Window (Fixed or Variable Size)\nleft = curr = 0\nfor right in range(len(nums)):\n    curr += nums[right]\n    while curr > target: # Shrink window\n        curr -= nums[left]; left += 1\n\n# Two Pointers (Sorted Array / Palindrome)\nl, r = 0, len(nums)-1\nwhile l < r:\n    if nums[l] + nums[r] == target: return True\n    elif nums[l] + nums[r] < target: l += 1\n    else: r -= 1`}
              />
              <CodeBlock 
                label="Advanced: Intervals, Prefix, DP"
                code={`# Merge Intervals\nintervals.sort()\nmerged = [intervals[0]]\nfor start, end in intervals[1:]:\n    if start <= merged[-1][1]: # Overlap\n        merged[-1][1] = max(merged[-1][1], end)\n    else: merged.append([start, end])\n\n# Prefix Sum (Range Sum Queries)\nprefix = [0] + list(itertools.accumulate(nums))\nrange_sum = prefix[j+1] - prefix[i]\n\n# DP Memoization\n@functools.cache\ndef fib(n):\n    if n < 2: return n\n    return fib(n-1) + fib(n-2)`}
              />
            </Section>

            {/* 8. Engineering & Scalability (NEW) */}
            <Section 
              title="Engineering & Scalability" 
              icon={Server} 
              isOpen={expanded.engineering} 
              toggle={() => toggleSection('engineering')}
            >
               <CodeBlock 
                label="Parallelism & Multithreading"
                code={`from multiprocessing import Pool\nfrom concurrent.futures import ThreadPoolExecutor\n\n# 1. Multiprocessing (CPU Bound: Math, Processing)\n# Each process has own GIL, Good for heavy calc\nwith Pool(processes=4) as pool:\n    res = pool.map(heavy_func, data)\n\n# 2. Threading (I/O Bound: API Calls, DB Reads)\n# Shared memory, good for waiting on network\nwith ThreadPoolExecutor(max_workers=4) as ex:\n    ex.map(fetch_url, urls)`}
              />
              <CodeBlock 
                label="Batching & Generators"
                code={`# Generator: Process massive data without RAM crash\ndef get_batches(data, batch_size=32):\n    for i in range(0, len(data), batch_size):\n        yield data[i:i+batch_size]\n\n# Usage Loop\nfor batch in get_batches(huge_list):\n    process(batch) # Only 32 items in RAM`}
              />
               <CodeBlock
                label="Parallelism Anti-Patterns (The 'Crash' Trap)"
                code={`# 1. NESTED PARALLELISM (CPU Thrashing)\n# AVOID: Outer n_jobs=-1 AND Inner n_jobs=-1\n# FIX: Set Inner n_jobs=1 (Coarse-grained is better)\ngrid = GridSearchCV(model, params, n_jobs=1) # SAFE\nscores = cross_val_score(grid, X, y, cv=5, n_jobs=-1)\n\n# 2. RAM EXPLOSION (Serialization)\n# Python copies data to workers -> OOM Error\n# FIX: Ensure data is numpy/mmap-able (joblib handles this)\n# or use Dask for truly out-of-core distributed CV`}
              />
              <CodeBlock 
                label="GPU Offloading (PyTorch Pattern)"
                code={`import torch\n\n# Check availability\ndevice = 'cuda' if torch.cuda.is_available() else 'cpu'\n\n# Move Model & Data\nmodel.to(device)\ninputs = torch.tensor(data).to(device)\n\n# Inference\nwith torch.no_grad():\n    preds = model(inputs).cpu().numpy() # Back to CPU`}
              />
              <CodeBlock 
                label="API Deployment (FastAPI)"
                code={`from fastapi import FastAPI\napp = FastAPI()\n\n@app.post("/predict")\nasync def predict(payload: dict):\n    # Input: {"features": [1.2, 3.4]}\n    pred = model.predict([payload['features']])\n    return {"class": int(pred[0])}\n\n# Run: uvicorn main:app --reload`}
              />
               <BulletList items={[
                "<b>Cloud Compute:</b> <b>EC2/GCE</b> (Virtual Machines, full control), <b>Lambda/Functions</b> (Serverless, event-driven, short tasks).",
                "<b>Cloud Storage:</b> <b>S3/GCS</b> (Object storage for datasets/models), <b>RDS/CloudSQL</b> (Managed SQL).",
                "<b>Orchestration:</b> <b>Airflow</b> (DAGs for ETL pipelines), <b>Kubeflow</b> (ML pipelines on K8s).",
                "<b>Batching Mismatch:</b> Standard CV yields indices (e.g. <code>[0, 500]</code>), but Generators are lazy/sequential. You cannot index a generator! Use fixed validation sets or custom file-based iterators."
              ]} />
            </Section>

             {/* 9. Modeling & Validation */}
             <Section 
              title="Modeling & Validation" 
              icon={Cpu} 
              isOpen={expanded.modeling} 
              toggle={() => toggleSection('modeling')}
            >
              <CodeBlock 
                label="Confusion Matrix Display"
                code={`from sklearn.metrics import ConfusionMatrixDisplay\n\n# Modern Way (No manual heatmap needed)\nConfusionMatrixDisplay.from_estimator(\n    model, X_test, y_test, \n    cmap='Blues', \n    normalize='true' # Show percentages\n)\nplt.show()`}
              />
              <CodeBlock 
                label="Pipelines & Nested CV (Advanced)"
                code={`from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n\n# 1. Pipeline (Prevents Leakage)\npipe = make_pipeline(StandardScaler(), RandomForestClassifier())\n\n# 2. Nested CV (Inner=Select HP, Outer=Eval Model)\ninner_cv = KFold(n_splits=3, shuffle=True) # for GridSearch\nouter_cv = KFold(n_splits=5, shuffle=True) # for Final Eval\n\ngrid = GridSearchCV(pipe, params, cv=inner_cv)\nnested_score = cross_val_score(grid, X, y, cv=outer_cv)`}
              />
            </Section>

            {/* 10. Unsupervised & Time Series */}
            <Section 
              title="Unsupervised & Time Series" 
              icon={Activity} 
              isOpen={expanded.unsupervised} 
              toggle={() => toggleSection('unsupervised')}
            >
               <CodeBlock 
                label="Clustering (K-Means)"
                code={`from sklearn.cluster import KMeans\n\n# Elbow Method (Find K)\ninertia = []\nfor k in range(1, 10):\n    km = KMeans(n_clusters=k)\n    km.fit(X_scaled)\n    inertia.append(km.inertia_)\n# Plot inertia to find 'elbow'`}
              />
              <CodeBlock 
                label="Time Series Feats (Lags/Rolling)"
                code={`# Lags (Past values)\ndf['sales_lag1'] = df['sales'].shift(1)\n\n# Rolling Window (Moving Avg)\n# Note: Shift first to prevent leakage!\ndf['sales_ma7'] = df['sales'].shift(1).rolling(7).mean()`}
              />
              <CodeBlock 
                label="Trend & Seasonality (Decomposition)"
                code={`from statsmodels.tsa.seasonal import seasonal_decompose\n\n# Additive: y = Trend + Season + Resid\n# Multiplicative: y = Trend * Season * Resid\nres = seasonal_decompose(df['sales'], model='additive', period=12)\n\n# Plot components\nres.plot()\nplt.show()`}
              />
              <CodeBlock 
                label="Stationarity & Correlation (ACF/PACF)"
                code={`from statsmodels.graphics.tsaplots import plot_acf, plot_pacf\nfrom statsmodels.tsa.stattools import adfuller\n\n# 1. Check Stationarity (ADF Test)\n# If p-value > 0.05, data has unit root -> Diff it!\nres = adfuller(df['sales'].dropna())\nprint(f'P-value: {res[1]}')\n\n# 2. Plot PACF/ACF on Stationary Data\ndiff = df['sales'].diff().dropna()\nfig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 4))\n\n# PACF: Direct correlation (cuts off at lag p -> AR(p))\nplot_pacf(diff, ax=ax1, method='ywm')\n\n# ACF: Direct + Indirect (cuts off at lag q -> MA(q))\nplot_acf(diff, ax=ax2)`}
              />
            </Section>

            {/* 11. SQL Patterns */}
            <Section 
              title="SQL Patterns" 
              icon={Database} 
              isOpen={expanded.sql} 
              toggle={() => toggleSection('sql')}
            >
               <CodeBlock 
                label="Window Functions (Ranking)"
                lang="sql"
                code={`-- Top N Salary per Department\nSELECT *\nFROM (\n  SELECT \n    emp_name, dept_id, salary,\n    DENSE_RANK() OVER (\n      PARTITION BY dept_id \n      ORDER BY salary DESC\n    ) as rnk\n  FROM employees\n) t\nWHERE t.rnk <= 3;`}
              />
              <CodeBlock 
                label="Aggregation with Filter (Having)"
                lang="sql"
                code={`-- Departments with avg salary > 100k\nSELECT \n  d.dept_name,\n  COUNT(e.id) as headcount,\n  AVG(e.salary) as avg_sal\nFROM employees e\nJOIN departments d ON e.dept_id = d.id\nGROUP BY 1\n-- Filter AFTER aggregation\nHAVING AVG(e.salary) > 100000;`}
              />
               <CodeBlock 
                label="Handling Nulls (Coalesce)"
                lang="sql"
                code={`SELECT \n  product_id,\n  -- Replace NULL with default\n  COALESCE(category, 'Unknown') as safe_cat\nFROM products;`}
              />
            </Section>

            {/* 12. ML Lifecycle */}
            <Section 
              title="ML Lifecycle & Concepts" 
              icon={BookOpen} 
              isOpen={expanded.lifecycle} 
              toggle={() => toggleSection('lifecycle')}
            >
               <BulletList items={[
                "<b>Problem Definition:</b> Define business metric (KPI) vs model metric (RMSE, AUC).",
                "<b>Baseline:</b> Always establish a heuristic baseline (e.g., 'predict mean' or 'last month value') before ML.",
                "<b>Leakage:</b> Ensure no features in training were generated using target info (e.g., target encoding without CV).",
                "<b>Deployment:</b> Model Serialization (Pickle/Joblib), REST API (FastAPI/Flask), Containerization (Docker).",
                "<b>Drift Types:</b><br/>&nbsp;&nbsp;• <b>Data Drift P(X):</b> Input distribution changes (e.g., camera sensor degrades).<br/>&nbsp;&nbsp;• <b>Concept Drift P(y|X):</b> World logic changes (e.g., spam patterns evolve).<br/>&nbsp;&nbsp;• <b>Label Drift P(y):</b> Target dist changes (e.g. class imbalance shift).",
                "<b>Detection Metrics:</b><br/>&nbsp;&nbsp;• <b>PSI (Pop. Stability Index):</b> <0.1 (Stable), >0.2 (Major Drift).<br/>&nbsp;&nbsp;• <b>KL Divergence:</b> Measure difference between P and Q distributions.<br/>&nbsp;&nbsp;• <b>KS Test / Chi-Square:</b> Stat tests for continuous/categorical shift."
              ]} />
            </Section>

          </div>
        </main>

        {/* Print Styles Injection for @page which Tailwind doesn't cover */}
        <style>{`
          @media print {
            @page { margin: 0.5cm; size: auto; }
            body { -webkit-print-color-adjust: exact; }
          }
        `}</style>
      </div>
    </FontSizeContext.Provider>
  );
};

export default App;