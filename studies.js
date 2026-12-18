window.studies=[
  {
    "slug": "phishlens",
    "title": "PhishLens",
    "tag": "Fintech · Fraud detection",
    "repo": "phishlens",
    "color": "#67e6c6",
    "line": "When should a payment app raise the alarm?",
    "intro": "A bank message lands just as you’re about to pay. PhishLens checks the link and shows why it looks suspicious, so you can judge the warning before you act.",
    "gap": "Every false alarm costs a little trust.",
    "problem": "A model can look accurate by recognising sites it has already seen. That tells us very little about the next unfamiliar link in a bank or UPI message.",
    "solution": "I used short sequences of characters to capture patterns in URLs and combined them with gradient boosting and a PyTorch neural network. I kept entire sites out of training to measure how the classifier handled unfamiliar domains.",
    "facts": [
      [
        "19,303",
        "links from unseen sites"
      ],
      [
        "83.4%",
        "of phishing links detected"
      ],
      [
        "1.11%",
        "of genuine links flagged"
      ]
    ],
    "unit": "Held-out URL evaluation · Detection and false alarms use different denominators.",
    "demo": "How many warnings would be wrong?",
    "explain": "Imagine 10,000 links. Change the share that are phishing and watch the alerts change. This illustration holds the measured rates fixed. Actual performance can vary with the traffic.",
    "tools": [
      "Python",
      "PyTorch",
      "Gradient boosting",
      "Character n-grams"
    ],
    "application": "Character n-grams helped the model recognise patterns within a link. Domain-level testing showed how often those patterns carried over to new sites.",
    "images": [
      "phishlens.png",
      "evidence.png"
    ],
    "takeaway": "When phishing is rare, genuine links can account for most warnings even with a small false-positive rate. That’s why I look at both counts before deciding how strongly to word an alert."
  },
  {
    "slug": "fintech",
    "title": "FinTech Intelligence OS",
    "tag": "Financial modelling",
    "color": "#77dca2",
    "line": "What changes a financial decision?",
    "intro": "FinTech Intelligence OS brings portfolio analysis, credit risk and fraud detection into one offline workspace. A shared set of inputs makes it easier to follow a result back to its assumptions.",
    "gap": "It’s easy to lose the assumptions between notebooks.",
    "problem": "A portfolio backtest, a fraud model and a cash flow analysis answer different questions. Comparing their results gets harder when each needs a new input format, a new setup and a different way to inspect the output.",
    "solution": "I brought 15 modules into one Streamlit workspace with shared navigation and CSV exports. A synthetic dataset makes every demo runnable offline. Optional connectors bring in market prices, filings and economic data.",
    "facts": [
      [
        "15",
        "modules in one workspace"
      ],
      [
        "14",
        "financial statement ratios"
      ],
      [
        "5",
        "exchanges in the arbitrage study"
      ]
    ],
    "unit": "Local build · Educational models",
    "demo": "Explore the modules",
    "explain": "Switch between the three groups to see what’s available. The project is local while I prepare the public repository.",
    "tools": [
      "Python",
      "Streamlit",
      "FastAPI",
      "SQLite",
      "SHAP"
    ],
    "images": [],
    "takeaway": "Transaction fees can reverse an apparent arbitrage opportunity. Showing the assumptions beside each calculation lets someone check whether a result survives real costs.",
    "application": "I used Python for the calculations and Streamlit to make the inputs editable. A separate FastAPI endpoint exposes the loan eligibility model to other applications."
  },
  {
    "slug": "kairos",
    "title": "Kairos",
    "tag": "Android · Payments",
    "repo": "Kairos",
    "color": "#cb9aff",
    "line": "What happens when a payment gets stuck?",
    "intro": "Kairos lets students earn tutoring credits by teaching a classmate. My part was making the wallet show which credits a student can spend, which are reserved and which have settled.",
    "gap": "A pending payment can look like a failed one.",
    "problem": "If a checkout closes before confirmation arrives, a learner might pay twice. A tutoring exchange also needs to keep reserved time separate from the credits a student can still spend.",
    "solution": "I co-developed Kairos and built the wallet and ledger screens, integrated Razorpay checkout and added a status check for pending payments. Session credits are reserved at booking and only settled after confirmation.",
    "facts": [
      [
        "120",
        "starting demo credits"
      ],
      [
        "60",
        "minutes in a sample session"
      ],
      [
        "2",
        "confirmations for settlement"
      ]
    ],
    "unit": "Demo wallet and session rules",
    "demo": "Follow a credit through the ledger",
    "explain": "Try reserving a one-hour session, then cancel or complete it. The example uses simulated credits. No payment is collected.",
    "tools": [
      "Kotlin",
      "Jetpack Compose",
      "Firebase",
      "Razorpay"
    ],
    "images": [
      "01_explore.png",
      "12_dark_mode.png",
      "02_matching.png"
    ],
    "phone": true,
    "takeaway": "A pending payment is a real state. Giving it a status check means a learner can find out what happened before trying again.",
    "application": "Kotlin and Firebase let me display wallet changes as sessions move from booking to settlement. Razorpay’s status check gives users a way to resolve a pending checkout."
  },
  {
    "slug": "global-supply-chain",
    "title": "Global Supply Chain",
    "tag": "Maritime intelligence",
    "repo": "GlobalSupplychain",
    "color": "#3aded1",
    "line": "What does a blocked route mean for trade risk?",
    "intro": "Global Supply Chain brings shipping news, traffic and route planning onto one map so a team can explore a disruption while the story is still developing.",
    "gap": "The headline and the route live in different tools.",
    "problem": "A report about a chokepoint gives a planner a location, but leaves three questions open. Is vessel traffic changing? Which goods are exposed? Is a longer detour worth considering?",
    "solution": "The system groups related stories, checks them against traffic signals and estimates disruption risk at five passages. A* search compares routes on a maritime graph, and a rules engine can explain the signals when the language model is unavailable.",
    "facts": [
      [
        "5",
        "maritime chokepoints"
      ],
      [
        "12",
        "news feeds checked"
      ],
      [
        "16",
        "nodes in the route graph"
      ]
    ],
    "unit": "Scope of the research prototype",
    "demo": "Explore the monitored passages",
    "explain": "Select a passage to explore which shipping risks it exposes. The examples are illustrative and use no live traffic data.",
    "tools": [
      "Python",
      "FastAPI",
      "A* search",
      "K-means",
      "Bayesian inference",
      "Gemini"
    ],
    "images": [
      "01_command_center.png",
      "02_chokepoint_analysis.png",
      "07_map_routes_astar.png"
    ],
    "takeaway": "A risk score earns its place when a planner can trace the evidence and compare an alternative. The dashboard keeps those steps together.",
    "application": "Clustering groups related news so repeated coverage is easier to spot. A* search gives planners a detour to compare with the original passage."
  },
  {
    "slug": "craterscope",
    "title": "CraterScope",
    "tag": "Computer vision · Research",
    "repo": "craterscope",
    "color": "#ff9667",
    "line": "Can a classical detector make an AI model faster?",
    "intro": "CraterScope 1.0 used classical image processing to find potholes. In 2.0, we tested whether pairing those techniques with AI could cut processing time and increase detection precision.",
    "gap": "A second detector has to earn its time.",
    "problem": "A classical filter can look for texture, edges and contours before an AI model examines the road. If the filter passes nearly every frame along, it adds work to the pipeline. If it rejects too many, potholes disappear from the results.",
    "solution": "Across more than 3,000 road images, we investigated when to run the AI model, where in a frame to look and how much resolution to keep. We compared processing time with detection quality, including false positives and missed potholes.",
    "facts": [
      [
        "3,000+",
        "road images tested across the research"
      ],
      [
        "2",
        "approaches combined, classical vision and AI"
      ],
      [
        "3",
        "choices tested, timing, crop and resolution"
      ]
    ],
    "unit": "CraterScope 2.0 · Conference submission · Research scope",
    "demo": "Move the crop boundary",
    "explain": "Move the crop line to see what the detector would lose. The slider changes the area shown, not the measured precision or speed.",
    "tools": [
      "OpenCV",
      "Python",
      "YOLO11n",
      "Streamlit"
    ],
    "images": [
      "craterscope.png",
      "03_intermediate_stages_A.png"
    ],
    "takeaway": "In the RDD2022 India crop experiment, the lower 60% of the image contained 98.7% of the labelled potholes. That made cropping worth investigating. The result alone doesn’t establish a speed or precision gain.",
    "application": "OpenCV made it possible to inspect each filtering step. Comparing those steps with YOLO detections helped us study the cost of a missed pothole."
  },
  {
    "slug": "donna",
    "title": "Donna",
    "tag": "Calendar automation",
    "repo": "donna",
    "color": "#a697ff",
    "line": "A calendar that can explain itself.",
    "intro": "A deadline moves. Your whole week shifts. Donna finds a new place for the work, shows what will change and leaves the decision with you.",
    "gap": "A blank slot is only half the answer.",
    "problem": "The calendar can tell you when you’re free. It can’t tell you whether the last hour after a day of meetings is a good time to review a financial model. Moving work by hand means rechecking every commitment and deadline.",
    "solution": "Donna plans around energy and deadlines. It gives each proposed change a reason and offers a way back. That last step matters when an agent can rearrange a day you’ve already promised to other people.",
    "facts": [
      [
        "90",
        "minutes of focused work"
      ],
      [
        "3",
        "available windows"
      ],
      [
        "1",
        "move to review"
      ]
    ],
    "unit": "Illustrative planning example",
    "demo": "Reschedule a focus block",
    "explain": "The example moves a 90-minute review to a quieter morning. Try the change, then undo it. This preview uses a sample day and never reads your calendar.",
    "tools": [
      "JavaScript",
      "Google Calendar",
      "Cloudflare Workers",
      "Passkeys"
    ],
    "images": [],
    "takeaway": "The key design decision was to make a calendar change reversible. You should be able to see what the agent did and recover the original plan in one step.",
    "application": "Connecting Google Calendar to a reversible scheduling rule made it possible to preview a change before writing it to a real calendar."
  }
];
window.archiveStudy={
  "slug": "retroavatarquest",
  "title": "RetroAvatarQuest",
  "tag": "Machine learning · Games",
  "repo": "Avatarquest",
  "color": "#ff81c0",
  "line": "From a 3D scan to a playable character.",
  "intro": "A small neural network, a side-view sprite and a proximity sensor bring a scanned character into a retro platform game.",
  "gap": "A 3D mesh isn’t ready to jump.",
  "problem": "A scan gives you geometry. A platformer needs a character that reads clearly at a small size, responds to input and collides with the level. Manually marking up every mesh would make each new character a separate art project.",
  "solution": "A CPU pipeline learns from CAPE data, labels body regions and extracts joints. The game loads the resulting sprite. Keyboard input and an Arduino proximity sensor offer two ways to steer.",
  "facts": [
    [
      "3",
      "pipeline output files"
    ],
    [
      "2",
      "control methods"
    ],
    [
      "60",
      "frames per second target"
    ]
  ],
  "unit": "Implementation details · Frame rate is a target",
  "demo": "Try the jump",
  "explain": "Tap the scene or press Space with the scene focused. This browser interaction uses the project sprite to demonstrate a jump. The full game runs in Pygame.",
  "tools": [
    "Python",
    "PyTorch",
    "Pygame",
    "Arduino",
    "GLB"
  ],
  "images": [
    "mesh.jpeg",
    "avatar.webp"
  ],
  "phone": true,
  "takeaway": "Separating the avatar pipeline from the game loop keeps the expensive mesh processing out of gameplay. The game can load a new sprite without retraining a model at launch.",
  "application": "Learning to label a 3D scan in PyTorch helped me turn a mesh into a character that can move in a lightweight Pygame scene."
};
