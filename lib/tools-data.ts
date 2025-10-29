export interface Tool {
  name: string;
  desc: string;
  tags: string[];
  avatar: string;
  rating: number;
  category: string;
}

export const ALL_TOOLS: Tool[] = [
  // NLP & Language Models (40 tools)
  {
    name: "ChatGPT",
    desc: "Advanced conversational AI for natural language tasks",
    tags: ["NLP", "Chat", "Writing"],
    avatar: "🤖",
    rating: 4.9,
    category: "nlp"
  },
  {
    name: "GPT-4",
    desc: "Most capable language model with advanced reasoning",
    tags: ["NLP", "Research", "Analysis"],
    avatar: "🧠",
    rating: 4.9,
    category: "nlp"
  },
  {
    name: "Claude",
    desc: "Anthropic's AI assistant for deep conversations",
    tags: ["Chat", "AI", "Assistant"],
    avatar: "💬",
    rating: 4.8,
    category: "chatbots"
  },
  {
    name: "Gemini",
    desc: "Google's multimodal AI for text, images, and code",
    tags: ["NLP", "Multimodal", "AI"],
    avatar: "✨",
    rating: 4.7,
    category: "nlp"
  },
  {
    name: "Perplexity AI",
    desc: "AI-powered search engine with source citations",
    tags: ["Search", "Research", "NLP"],
    avatar: "🔍",
    rating: 4.6,
    category: "nlp"
  },
  {
    name: "Jasper AI",
    desc: "AI writing assistant for marketing and content",
    tags: ["Writing", "Marketing", "Content"],
    avatar: "✍️",
    rating: 4.6,
    category: "creative"
  },
  {
    name: "Copy.ai",
    desc: "AI copywriting tool for marketing content",
    tags: ["Copywriting", "Marketing", "Content"],
    avatar: "📝",
    rating: 4.5,
    category: "creative"
  },
  {
    name: "Writesonic",
    desc: "AI writer for blogs, ads, and social media",
    tags: ["Writing", "Content", "Marketing"],
    avatar: "🖊️",
    rating: 4.5,
    category: "creative"
  },
  {
    name: "QuillBot",
    desc: "Paraphrasing and grammar checking AI tool",
    tags: ["Writing", "Grammar", "Paraphrasing"],
    avatar: "📖",
    rating: 4.4,
    category: "nlp"
  },
  {
    name: "Grammarly",
    desc: "AI-powered writing assistant and grammar checker",
    tags: ["Writing", "Grammar", "Editing"],
    avatar: "✅",
    rating: 4.7,
    category: "nlp"
  },
  {
    name: "DeepL",
    desc: "Neural machine translation with natural accuracy",
    tags: ["Translation", "Language", "NLP"],
    avatar: "🌐",
    rating: 4.8,
    category: "nlp"
  },
  {
    name: "Otter.ai",
    desc: "AI meeting assistant with real-time transcription",
    tags: ["Transcription", "Meetings", "Notes"],
    avatar: "🦦",
    rating: 4.6,
    category: "productivity"
  },
  {
    name: "Notion AI",
    desc: "AI-powered workspace for notes and productivity",
    tags: ["Productivity", "Notes", "AI"],
    avatar: "📋",
    rating: 4.7,
    category: "productivity"
  },
  {
    name: "HuggingChat",
    desc: "Open-source conversational AI platform",
    tags: ["Chat", "Open Source", "AI"],
    avatar: "🤗",
    rating: 4.5,
    category: "chatbots"
  },
  {
    name: "You.com",
    desc: "AI search engine with conversational interface",
    tags: ["Search", "AI", "Chat"],
    avatar: "🔎",
    rating: 4.4,
    category: "nlp"
  },
  {
    name: "Writerly",
    desc: "AI writing platform for teams and enterprises",
    tags: ["Writing", "Team", "Enterprise"],
    avatar: "📄",
    rating: 4.5,
    category: "creative"
  },
  {
    name: "Wordtune",
    desc: "AI writing companion for rewriting and clarity",
    tags: ["Writing", "Rewriting", "Clarity"],
    avatar: "✏️",
    rating: 4.5,
    category: "nlp"
  },
  {
    name: "Rytr",
    desc: "AI writing assistant for blogs and emails",
    tags: ["Writing", "Content", "Email"],
    avatar: "📧",
    rating: 4.4,
    category: "creative"
  },
  {
    name: "Simplified",
    desc: "All-in-one AI content creation platform",
    tags: ["Content", "Design", "Marketing"],
    avatar: "🎯",
    rating: 4.6,
    category: "creative"
  },
  {
    name: "ContentBot",
    desc: "AI content automation for bloggers and marketers",
    tags: ["Content", "Automation", "Blogging"],
    avatar: "🤖",
    rating: 4.3,
    category: "creative"
  },

  // Image Generation (40 tools)
  {
    name: "Midjourney",
    desc: "AI art generator creating stunning visual artwork",
    tags: ["Image", "Art", "Design"],
    avatar: "🎨",
    rating: 4.8,
    category: "image-generation"
  },
  {
    name: "DALL-E 3",
    desc: "Generate realistic images from text descriptions",
    tags: ["Image", "Creative", "AI Art"],
    avatar: "🖼️",
    rating: 4.7,
    category: "image-generation"
  },
  {
    name: "Stable Diffusion",
    desc: "Open-source image generation with incredible detail",
    tags: ["Image", "Open Source", "Art"],
    avatar: "🌟",
    rating: 4.6,
    category: "image-generation"
  },
  {
    name: "Leonardo.ai",
    desc: "AI art generator for game assets and creative work",
    tags: ["Image", "Gaming", "Art"],
    avatar: "🎮",
    rating: 4.7,
    category: "image-generation"
  },
  {
    name: "Playground AI",
    desc: "Free AI image generator with editing tools",
    tags: ["Image", "Free", "Editing"],
    avatar: "🎪",
    rating: 4.5,
    category: "image-generation"
  },
  {
    name: "Canva AI",
    desc: "Design anything with AI-powered creative tools",
    tags: ["Design", "Creative", "Graphics"],
    avatar: "🎨",
    rating: 4.7,
    category: "creative"
  },
  {
    name: "Adobe Firefly",
    desc: "Generative AI integrated into Adobe Creative Cloud",
    tags: ["Image", "Adobe", "Creative"],
    avatar: "🔥",
    rating: 4.6,
    category: "image-generation"
  },
  {
    name: "Artbreeder",
    desc: "Collaborative AI art creation and remixing",
    tags: ["Image", "Collaborative", "Art"],
    avatar: "🧬",
    rating: 4.4,
    category: "image-generation"
  },
  {
    name: "NightCafe",
    desc: "AI art generator with multiple algorithms",
    tags: ["Image", "Art", "Creative"],
    avatar: "☕",
    rating: 4.5,
    category: "image-generation"
  },
  {
    name: "Craiyon",
    desc: "Free AI image generator formerly DALL-E mini",
    tags: ["Image", "Free", "Simple"],
    avatar: "🖍️",
    rating: 4.2,
    category: "image-generation"
  },
  {
    name: "DreamStudio",
    desc: "Stable Diffusion interface with advanced controls",
    tags: ["Image", "Advanced", "AI"],
    avatar: "💭",
    rating: 4.5,
    category: "image-generation"
  },
  {
    name: "Blue Willow",
    desc: "Free AI image generator on Discord",
    tags: ["Image", "Free", "Discord"],
    avatar: "🌸",
    rating: 4.3,
    category: "image-generation"
  },
  {
    name: "Photosonic",
    desc: "AI image generator from Writesonic",
    tags: ["Image", "Art", "Creative"],
    avatar: "📸",
    rating: 4.4,
    category: "image-generation"
  },
  {
    name: "Pixray",
    desc: "Customizable AI art generator with API access",
    tags: ["Image", "API", "Customizable"],
    avatar: "🎭",
    rating: 4.3,
    category: "image-generation"
  },
  {
    name: "Fotor AI",
    desc: "AI photo editor and art generator",
    tags: ["Image", "Photo", "Editing"],
    avatar: "📷",
    rating: 4.5,
    category: "image-generation"
  },
  {
    name: "Starryai",
    desc: "AI art generator app for mobile and web",
    tags: ["Image", "Mobile", "Art"],
    avatar: "⭐",
    rating: 4.4,
    category: "image-generation"
  },
  {
    name: "Deep Dream Generator",
    desc: "AI art with neural network visualizations",
    tags: ["Image", "Neural", "Art"],
    avatar: "🌀",
    rating: 4.2,
    category: "image-generation"
  },
  {
    name: "Picsart AI",
    desc: "AI-powered photo editing and creation",
    tags: ["Image", "Photo", "Editing"],
    avatar: "🎨",
    rating: 4.6,
    category: "image-generation"
  },
  {
    name: "Remove.bg",
    desc: "AI background removal in seconds",
    tags: ["Image", "Background", "Editing"],
    avatar: "🗑️",
    rating: 4.7,
    category: "image-generation"
  },
  {
    name: "Clipdrop",
    desc: "AI tools for removing, swapping, and enhancing images",
    tags: ["Image", "Editing", "Tools"],
    avatar: "📎",
    rating: 4.5,
    category: "image-generation"
  },

  // Code Assistant (40 tools)
  {
    name: "GitHub Copilot",
    desc: "AI pair programmer helping you write code faster",
    tags: ["Code", "Programming", "Dev"],
    avatar: "💻",
    rating: 4.8,
    category: "code-assistant"
  },
  {
    name: "Cursor",
    desc: "AI-first code editor built for productivity",
    tags: ["Code", "Editor", "AI"],
    avatar: "⌨️",
    rating: 4.7,
    category: "code-assistant"
  },
  {
    name: "Tabnine",
    desc: "AI code completion that learns your patterns",
    tags: ["Code", "IDE", "Autocomplete"],
    avatar: "🔤",
    rating: 4.5,
    category: "code-assistant"
  },
  {
    name: "Codeium",
    desc: "Free AI-powered code completion",
    tags: ["Code", "Free", "Completion"],
    avatar: "💡",
    rating: 4.6,
    category: "code-assistant"
  },
  {
    name: "Amazon CodeWhisperer",
    desc: "AI coding companion from AWS",
    tags: ["Code", "AWS", "AI"],
    avatar: "☁️",
    rating: 4.5,
    category: "code-assistant"
  },
  {
    name: "Replit Ghostwriter",
    desc: "AI pair programmer in Replit IDE",
    tags: ["Code", "IDE", "Collaboration"],
    avatar: "👻",
    rating: 4.6,
    category: "code-assistant"
  },
  {
    name: "CodeT5",
    desc: "Open-source code generation model",
    tags: ["Code", "Open Source", "Generation"],
    avatar: "🔧",
    rating: 4.4,
    category: "code-assistant"
  },
  {
    name: "Sourcegraph Cody",
    desc: "AI coding assistant with codebase understanding",
    tags: ["Code", "Search", "AI"],
    avatar: "🔍",
    rating: 4.5,
    category: "code-assistant"
  },
  {
    name: "Mintlify",
    desc: "AI documentation writer for code",
    tags: ["Code", "Documentation", "Writing"],
    avatar: "📚",
    rating: 4.4,
    category: "code-assistant"
  },
  {
    name: "CodeGPT",
    desc: "GPT-powered code assistant for VS Code",
    tags: ["Code", "VS Code", "GPT"],
    avatar: "🤖",
    rating: 4.3,
    category: "code-assistant"
  },
  {
    name: "Mutable.ai",
    desc: "AI-powered code generation and refactoring",
    tags: ["Code", "Refactoring", "AI"],
    avatar: "🔄",
    rating: 4.5,
    category: "code-assistant"
  },
  {
    name: "Figstack",
    desc: "AI to explain and translate code",
    tags: ["Code", "Explanation", "Translation"],
    avatar: "📖",
    rating: 4.3,
    category: "code-assistant"
  },
  {
    name: "Bito AI",
    desc: "AI assistant for developers in IDE",
    tags: ["Code", "IDE", "Assistant"],
    avatar: "🛠️",
    rating: 4.4,
    category: "code-assistant"
  },
  {
    name: "AskCodi",
    desc: "AI code assistant for multiple languages",
    tags: ["Code", "Multi-language", "Assistant"],
    avatar: "❓",
    rating: 4.3,
    category: "code-assistant"
  },
  {
    name: "CodeSquire",
    desc: "AI code writing assistant for data science",
    tags: ["Code", "Data Science", "AI"],
    avatar: "📊",
    rating: 4.4,
    category: "code-assistant"
  },
  {
    name: "Blackbox AI",
    desc: "AI-powered code autocomplete and search",
    tags: ["Code", "Search", "Autocomplete"],
    avatar: "⬛",
    rating: 4.3,
    category: "code-assistant"
  },
  {
    name: "CodeWP",
    desc: "AI code generator for WordPress",
    tags: ["Code", "WordPress", "Generator"],
    avatar: "📝",
    rating: 4.2,
    category: "code-assistant"
  },
  {
    name: "Stenography",
    desc: "Automatic code documentation with AI",
    tags: ["Code", "Documentation", "Automatic"],
    avatar: "📝",
    rating: 4.3,
    category: "code-assistant"
  },
  {
    name: "Duet AI",
    desc: "Google's AI collaborator for developers",
    tags: ["Code", "Google", "Collaboration"],
    avatar: "🎭",
    rating: 4.5,
    category: "code-assistant"
  },
  {
    name: "Codiga",
    desc: "AI code review and analysis tool",
    tags: ["Code", "Review", "Analysis"],
    avatar: "🔍",
    rating: 4.4,
    category: "code-assistant"
  },

  // Video Editing (30 tools)
  {
    name: "Runway ML",
    desc: "AI video editing suite for creators and filmmakers",
    tags: ["Video", "Editing", "Creative"],
    avatar: "🎬",
    rating: 4.6,
    category: "video-editing"
  },
  {
    name: "Descript",
    desc: "Edit videos as easily as editing text documents",
    tags: ["Video", "Audio", "Transcription"],
    avatar: "📹",
    rating: 4.7,
    category: "video-editing"
  },
  {
    name: "Synthesia",
    desc: "AI video generation with virtual avatars",
    tags: ["Video", "Avatar", "Generation"],
    avatar: "👤",
    rating: 4.6,
    category: "video-editing"
  },
  {
    name: "Pictory",
    desc: "Turn scripts and articles into videos",
    tags: ["Video", "Script", "Automation"],
    avatar: "🎥",
    rating: 4.5,
    category: "video-editing"
  },
  {
    name: "InVideo",
    desc: "AI video creation and editing platform",
    tags: ["Video", "Creation", "Editing"],
    avatar: "📺",
    rating: 4.6,
    category: "video-editing"
  },
  {
    name: "Fliki",
    desc: "Text to video with AI voices and visuals",
    tags: ["Video", "Text-to-Video", "AI"],
    avatar: "🎞️",
    rating: 4.5,
    category: "video-editing"
  },
  {
    name: "Kapwing",
    desc: "Online video editor with AI features",
    tags: ["Video", "Online", "Editing"],
    avatar: "✂️",
    rating: 4.5,
    category: "video-editing"
  },
  {
    name: "Lumen5",
    desc: "AI-powered video creation from text content",
    tags: ["Video", "Content", "AI"],
    avatar: "🌟",
    rating: 4.4,
    category: "video-editing"
  },
  {
    name: "Veed.io",
    desc: "Simple online video editor with AI tools",
    tags: ["Video", "Online", "Simple"],
    avatar: "🎬",
    rating: 4.6,
    category: "video-editing"
  },
  {
    name: "Elai.io",
    desc: "AI video generator with custom avatars",
    tags: ["Video", "Avatar", "Generator"],
    avatar: "🤖",
    rating: 4.5,
    category: "video-editing"
  },
  {
    name: "HeyGen",
    desc: "AI spokesperson video generator",
    tags: ["Video", "Spokesperson", "AI"],
    avatar: "🗣️",
    rating: 4.6,
    category: "video-editing"
  },
  {
    name: "Opus Clip",
    desc: "AI-powered video clipping from long content",
    tags: ["Video", "Clipping", "Short Form"],
    avatar: "✂️",
    rating: 4.5,
    category: "video-editing"
  },
  {
    name: "Vidyo.ai",
    desc: "Auto-create short clips from long videos",
    tags: ["Video", "Short Form", "Automation"],
    avatar: "📱",
    rating: 4.4,
    category: "video-editing"
  },
  {
    name: "Shuffll",
    desc: "AI video production platform for businesses",
    tags: ["Video", "Business", "Production"],
    avatar: "🎯",
    rating: 4.3,
    category: "video-editing"
  },
  {
    name: "Colossyan",
    desc: "AI video creator with synthetic actors",
    tags: ["Video", "Synthetic", "Actors"],
    avatar: "🎭",
    rating: 4.4,
    category: "video-editing"
  },
  {
    name: "Deepbrain AI",
    desc: "AI video generator with realistic avatars",
    tags: ["Video", "Avatar", "Realistic"],
    avatar: "🧠",
    rating: 4.5,
    category: "video-editing"
  },
  {
    name: "Rephrase.ai",
    desc: "Text-to-video with personalized avatars",
    tags: ["Video", "Text-to-Video", "Personalized"],
    avatar: "🎥",
    rating: 4.4,
    category: "video-editing"
  },
  {
    name: "Waymark",
    desc: "AI video creation for local businesses",
    tags: ["Video", "Business", "Marketing"],
    avatar: "📍",
    rating: 4.3,
    category: "video-editing"
  },
  {
    name: "Peech",
    desc: "AI video editing for content teams",
    tags: ["Video", "Team", "Editing"],
    avatar: "🍑",
    rating: 4.4,
    category: "video-editing"
  },
  {
    name: "GliaCloud",
    desc: "Auto video creation from articles",
    tags: ["Video", "Articles", "Automation"],
    avatar: "☁️",
    rating: 4.2,
    category: "video-editing"
  },

  // Audio Processing (30 tools)
  {
    name: "ElevenLabs",
    desc: "Generate realistic voices with advanced AI synthesis",
    tags: ["Audio", "Voice", "TTS"],
    avatar: "🎙️",
    rating: 4.8,
    category: "audio-processing"
  },
  {
    name: "Murf AI",
    desc: "Professional AI voiceovers in multiple languages",
    tags: ["Audio", "Voice", "Narration"],
    avatar: "🗣️",
    rating: 4.5,
    category: "audio-processing"
  },
  {
    name: "Speechify",
    desc: "Text-to-speech app for reading content aloud",
    tags: ["Audio", "TTS", "Reading"],
    avatar: "📖",
    rating: 4.6,
    category: "audio-processing"
  },
  {
    name: "Resemble AI",
    desc: "AI voice generator and voice cloning",
    tags: ["Audio", "Voice Clone", "AI"],
    avatar: "🔊",
    rating: 4.5,
    category: "audio-processing"
  },
  {
    name: "Play.ht",
    desc: "Realistic text-to-speech with AI voices",
    tags: ["Audio", "TTS", "AI"],
    avatar: "▶️",
    rating: 4.6,
    category: "audio-processing"
  },
  {
    name: "Descript Overdub",
    desc: "Create AI voice clone for editing audio",
    tags: ["Audio", "Voice Clone", "Editing"],
    avatar: "🎤",
    rating: 4.7,
    category: "audio-processing"
  },
  {
    name: "Listnr",
    desc: "AI voice generator for podcasts and videos",
    tags: ["Audio", "Podcast", "Voice"],
    avatar: "🎧",
    rating: 4.4,
    category: "audio-processing"
  },
  {
    name: "WellSaid Labs",
    desc: "Enterprise AI voice studio",
    tags: ["Audio", "Enterprise", "Voice"],
    avatar: "🏢",
    rating: 4.5,
    category: "audio-processing"
  },
  {
    name: "Lovo AI",
    desc: "AI voice generator and text-to-speech",
    tags: ["Audio", "Voice", "TTS"],
    avatar: "❤️",
    rating: 4.4,
    category: "audio-processing"
  },
  {
    name: "Podcastle",
    desc: "AI-powered podcast recording and editing",
    tags: ["Audio", "Podcast", "Recording"],
    avatar: "🏰",
    rating: 4.6,
    category: "audio-processing"
  },
  {
    name: "Cleanvoice",
    desc: "AI removes filler words and noise from podcasts",
    tags: ["Audio", "Podcast", "Cleaning"],
    avatar: "🧹",
    rating: 4.5,
    category: "audio-processing"
  },
  {
    name: "Adobe Podcast",
    desc: "AI audio enhancement for podcasters",
    tags: ["Audio", "Podcast", "Enhancement"],
    avatar: "🎙️",
    rating: 4.6,
    category: "audio-processing"
  },
  {
    name: "Krisp",
    desc: "AI noise cancellation for calls and recordings",
    tags: ["Audio", "Noise Cancel", "Calls"],
    avatar: "🔇",
    rating: 4.7,
    category: "audio-processing"
  },
  {
    name: "Aiva",
    desc: "AI music composition for videos and games",
    tags: ["Audio", "Music", "Composition"],
    avatar: "🎵",
    rating: 4.4,
    category: "audio-processing"
  },
  {
    name: "Soundraw",
    desc: "AI music generator for content creators",
    tags: ["Audio", "Music", "Generator"],
    avatar: "🎶",
    rating: 4.5,
    category: "audio-processing"
  },
  {
    name: "Boomy",
    desc: "Create and monetize AI-generated music",
    tags: ["Audio", "Music", "Monetization"],
    avatar: "💥",
    rating: 4.3,
    category: "audio-processing"
  },
  {
    name: "Mubert",
    desc: "AI music generation for streaming",
    tags: ["Audio", "Music", "Streaming"],
    avatar: "🎼",
    rating: 4.4,
    category: "audio-processing"
  },
  {
    name: "Voicemod",
    desc: "Real-time AI voice changer and effects",
    tags: ["Audio", "Voice", "Effects"],
    avatar: "🎭",
    rating: 4.5,
    category: "audio-processing"
  },
  {
    name: "Altered",
    desc: "Professional AI voice changer for media",
    tags: ["Audio", "Voice Change", "Media"],
    avatar: "🎬",
    rating: 4.3,
    category: "audio-processing"
  },
  {
    name: "Lalal.ai",
    desc: "AI-powered stem separation and noise removal",
    tags: ["Audio", "Separation", "Cleaning"],
    avatar: "🎹",
    rating: 4.6,
    category: "audio-processing"
  },

  // Data Analytics (30 tools)
  {
    name: "Tableau GPT",
    desc: "AI-powered data analytics and visualization",
    tags: ["Data", "Analytics", "BI"],
    avatar: "📊",
    rating: 4.6,
    category: "data-analytics"
  },
  {
    name: "Julius AI",
    desc: "Chat with your data and get instant insights",
    tags: ["Data", "Analysis", "Chat"],
    avatar: "💼",
    rating: 4.4,
    category: "data-analytics"
  },
  {
    name: "DataRobot",
    desc: "Enterprise AI platform for predictive analytics",
    tags: ["Data", "Predictive", "Enterprise"],
    avatar: "🤖",
    rating: 4.5,
    category: "data-analytics"
  },
  {
    name: "MonkeyLearn",
    desc: "No-code text analytics and AI",
    tags: ["Data", "Text", "No-Code"],
    avatar: "🐵",
    rating: 4.4,
    category: "data-analytics"
  },
  {
    name: "H2O.ai",
    desc: "Open-source AI and machine learning platform",
    tags: ["Data", "ML", "Open Source"],
    avatar: "💧",
    rating: 4.5,
    category: "data-analytics"
  },
  {
    name: "RapidMiner",
    desc: "Data science platform for analytics teams",
    tags: ["Data", "Science", "Analytics"],
    avatar: "⚡",
    rating: 4.4,
    category: "data-analytics"
  },
  {
    name: "Alteryx",
    desc: "Analytics automation platform with AI",
    tags: ["Data", "Automation", "Analytics"],
    avatar: "🔧",
    rating: 4.5,
    category: "data-analytics"
  },
  {
    name: "Polymer",
    desc: "AI-powered data visualization tool",
    tags: ["Data", "Visualization", "AI"],
    avatar: "🎨",
    rating: 4.3,
    category: "data-analytics"
  },
  {
    name: "Columns.ai",
    desc: "AI data visualization from natural language",
    tags: ["Data", "Visualization", "NLP"],
    avatar: "📈",
    rating: 4.2,
    category: "data-analytics"
  },
  {
    name: "Coefficient",
    desc: "Live data connector for Google Sheets",
    tags: ["Data", "Sheets", "Integration"],
    avatar: "📑",
    rating: 4.4,
    category: "data-analytics"
  },
  {
    name: "Akkio",
    desc: "No-code AI for business analytics",
    tags: ["Data", "No-Code", "Business"],
    avatar: "🎯",
    rating: 4.3,
    category: "data-analytics"
  },
  {
    name: "Obviously AI",
    desc: "No-code AI for predictive analytics",
    tags: ["Data", "Predictive", "No-Code"],
    avatar: "🔮",
    rating: 4.4,
    category: "data-analytics"
  },
  {
    name: "Pecan AI",
    desc: "Predictive analytics without data scientists",
    tags: ["Data", "Predictive", "Automated"],
    avatar: "🥜",
    rating: 4.3,
    category: "data-analytics"
  },
  {
    name: "Grasp",
    desc: "AI-powered insights from customer feedback",
    tags: ["Data", "Feedback", "Insights"],
    avatar: "🤝",
    rating: 4.2,
    category: "data-analytics"
  },
  {
    name: "Anodot",
    desc: "AI anomaly detection and forecasting",
    tags: ["Data", "Anomaly", "Forecasting"],
    avatar: "🔍",
    rating: 4.4,
    category: "data-analytics"
  },
  {
    name: "Tellius",
    desc: "AI-powered decision intelligence platform",
    tags: ["Data", "Intelligence", "Decisions"],
    avatar: "💡",
    rating: 4.3,
    category: "data-analytics"
  },
  {
    name: "ThoughtSpot",
    desc: "AI-powered analytics and business intelligence",
    tags: ["Data", "BI", "Analytics"],
    avatar: "💭",
    rating: 4.5,
    category: "data-analytics"
  },
  {
    name: "Qlik Sense",
    desc: "AI-augmented analytics platform",
    tags: ["Data", "Analytics", "AI"],
    avatar: "📊",
    rating: 4.4,
    category: "data-analytics"
  },
  {
    name: "Sisense",
    desc: "Embedded analytics with AI insights",
    tags: ["Data", "Embedded", "Analytics"],
    avatar: "🔗",
    rating: 4.3,
    category: "data-analytics"
  },
  {
    name: "Dataiku",
    desc: "Collaborative data science platform",
    tags: ["Data", "Science", "Collaborative"],
    avatar: "🤝",
    rating: 4.5,
    category: "data-analytics"
  },

  // Chatbots (20 tools)
  {
    name: "Intercom",
    desc: "Customer service automation with AI chatbots",
    tags: ["Chat", "Customer", "Support"],
    avatar: "💬",
    rating: 4.6,
    category: "chatbots"
  },
  {
    name: "Drift",
    desc: "Conversational marketing and sales platform",
    tags: ["Chat", "Marketing", "Sales"],
    avatar: "🚀",
    rating: 4.5,
    category: "chatbots"
  },
  {
    name: "Tidio",
    desc: "Live chat and AI chatbot for websites",
    tags: ["Chat", "Website", "Support"],
    avatar: "🤖",
    rating: 4.5,
    category: "chatbots"
  },
  {
    name: "ManyChat",
    desc: "Chat marketing for Instagram and Facebook",
    tags: ["Chat", "Social", "Marketing"],
    avatar: "📱",
    rating: 4.4,
    category: "chatbots"
  },
  {
    name: "Chatfuel",
    desc: "No-code chatbot builder for messengers",
    tags: ["Chat", "No-Code", "Messenger"],
    avatar: "⚡",
    rating: 4.3,
    category: "chatbots"
  },
  {
    name: "Landbot",
    desc: "No-code chatbot builder for websites",
    tags: ["Chat", "No-Code", "Website"],
    avatar: "🤖",
    rating: 4.5,
    category: "chatbots"
  },
  {
    name: "Botsonic",
    desc: "Custom AI chatbot trained on your data",
    tags: ["Chat", "Custom", "Training"],
    avatar: "🔊",
    rating: 4.4,
    category: "chatbots"
  },
  {
    name: "ChatBase",
    desc: "Build AI chatbot from your documents",
    tags: ["Chat", "Documents", "AI"],
    avatar: "📚",
    rating: 4.3,
    category: "chatbots"
  },
  {
    name: "CustomGPT",
    desc: "Create custom ChatGPT for your business",
    tags: ["Chat", "Custom", "GPT"],
    avatar: "🎯",
    rating: 4.4,
    category: "chatbots"
  },
  {
    name: "Voiceflow",
    desc: "Design and deploy AI agents and chatbots",
    tags: ["Chat", "Design", "Deploy"],
    avatar: "🎨",
    rating: 4.5,
    category: "chatbots"
  },
  {
    name: "Botpress",
    desc: "Open-source chatbot building platform",
    tags: ["Chat", "Open Source", "Platform"],
    avatar: "🔧",
    rating: 4.4,
    category: "chatbots"
  },
  {
    name: "Kommunicate",
    desc: "Customer support automation platform",
    tags: ["Chat", "Support", "Automation"],
    avatar: "📞",
    rating: 4.3,
    category: "chatbots"
  },
  {
    name: "Aivo",
    desc: "AI-powered customer experience platform",
    tags: ["Chat", "Customer", "Experience"],
    avatar: "💼",
    rating: 4.4,
    category: "chatbots"
  },
  {
    name: "Ada",
    desc: "Automated customer service platform",
    tags: ["Chat", "Customer", "Automation"],
    avatar: "🤖",
    rating: 4.5,
    category: "chatbots"
  },
  {
    name: "LivePerson",
    desc: "Conversational AI for customer engagement",
    tags: ["Chat", "Engagement", "AI"],
    avatar: "👥",
    rating: 4.4,
    category: "chatbots"
  },
  {
    name: "Yellow.ai",
    desc: "Enterprise conversational AI platform",
    tags: ["Chat", "Enterprise", "AI"],
    avatar: "💛",
    rating: 4.3,
    category: "chatbots"
  },
  {
    name: "Rasa",
    desc: "Open-source framework for AI assistants",
    tags: ["Chat", "Open Source", "Framework"],
    avatar: "🔧",
    rating: 4.5,
    category: "chatbots"
  },
  {
    name: "Kore.ai",
    desc: "Enterprise conversational AI platform",
    tags: ["Chat", "Enterprise", "Platform"],
    avatar: "🏢",
    rating: 4.4,
    category: "chatbots"
  },
  {
    name: "Zendesk AI",
    desc: "AI-powered customer service solutions",
    tags: ["Chat", "Support", "AI"],
    avatar: "💬",
    rating: 4.5,
    category: "chatbots"
  },
  {
    name: "Freshchat",
    desc: "Modern messaging for sales and support",
    tags: ["Chat", "Sales", "Support"],
    avatar: "🌱",
    rating: 4.4,
    category: "chatbots"
  },

  // Productivity (20 tools)
  {
    name: "Motion",
    desc: "AI calendar that manages your time automatically",
    tags: ["Productivity", "Calendar", "Automation"],
    avatar: "📅",
    rating: 4.6,
    category: "productivity"
  },
  {
    name: "Mem",
    desc: "Self-organizing AI workspace",
    tags: ["Productivity", "Notes", "AI"],
    avatar: "🧠",
    rating: 4.5,
    category: "productivity"
  },
  {
    name: "Reclaim.ai",
    desc: "Smart calendar app for time management",
    tags: ["Productivity", "Calendar", "Time"],
    avatar: "⏰",
    rating: 4.6,
    category: "productivity"
  },
  {
    name: "Superhuman",
    desc: "Fastest email experience with AI features",
    tags: ["Productivity", "Email", "Speed"],
    avatar: "⚡",
    rating: 4.7,
    category: "productivity"
  },
  {
    name: "Clockwise",
    desc: "AI-powered time management and scheduling",
    tags: ["Productivity", "Scheduling", "Time"],
    avatar: "🕐",
    rating: 4.5,
    category: "productivity"
  },
  {
    name: "Magical",
    desc: "Automate repetitive tasks with AI",
    tags: ["Productivity", "Automation", "Tasks"],
    avatar: "✨",
    rating: 4.6,
    category: "productivity"
  },
  {
    name: "BeeDone",
    desc: "AI-powered task management and productivity",
    tags: ["Productivity", "Tasks", "Management"],
    avatar: "🐝",
    rating: 4.3,
    category: "productivity"
  },
  {
    name: "Taskade",
    desc: "AI-powered team productivity tool",
    tags: ["Productivity", "Team", "Collaboration"],
    avatar: "✅",
    rating: 4.5,
    category: "productivity"
  },
  {
    name: "Xembly",
    desc: "AI chief of staff for scheduling and notes",
    tags: ["Productivity", "Assistant", "Scheduling"],
    avatar: "🤵",
    rating: 4.4,
    category: "productivity"
  },
  {
    name: "Trevor AI",
    desc: "AI scheduling assistant for focused work",
    tags: ["Productivity", "Scheduling", "Focus"],
    avatar: "🎯",
    rating: 4.3,
    category: "productivity"
  },
  {
    name: "Glasp",
    desc: "Social web highlighter with AI summaries",
    tags: ["Productivity", "Reading", "Highlights"],
    avatar: "📑",
    rating: 4.4,
    category: "productivity"
  },
  {
    name: "Compose AI",
    desc: "AI-powered autocompletion for writing",
    tags: ["Productivity", "Writing", "Autocomplete"],
    avatar: "⌨️",
    rating: 4.5,
    category: "productivity"
  },
  {
    name: "Elephas",
    desc: "Personal AI writing assistant for Mac",
    tags: ["Productivity", "Writing", "Mac"],
    avatar: "🐘",
    rating: 4.4,
    category: "productivity"
  },
  {
    name: "Raycast",
    desc: "Productivity tool with AI commands",
    tags: ["Productivity", "Mac", "Commands"],
    avatar: "🚀",
    rating: 4.7,
    category: "productivity"
  },
  {
    name: "Tactiq",
    desc: "AI meeting notes and transcription",
    tags: ["Productivity", "Meetings", "Notes"],
    avatar: "📝",
    rating: 4.5,
    category: "productivity"
  },
  {
    name: "Fireflies.ai",
    desc: "AI notetaker for meetings",
    tags: ["Productivity", "Meetings", "AI"],
    avatar: "🔥",
    rating: 4.6,
    category: "productivity"
  },
  {
    name: "Grain",
    desc: "AI-powered meeting recording and notes",
    tags: ["Productivity", "Meetings", "Recording"],
    avatar: "🌾",
    rating: 4.5,
    category: "productivity"
  },
  {
    name: "Fathom",
    desc: "Free AI meeting assistant",
    tags: ["Productivity", "Meetings", "Free"],
    avatar: "🎤",
    rating: 4.6,
    category: "productivity"
  },
  {
    name: "Sembly AI",
    desc: "Smart meeting assistant with insights",
    tags: ["Productivity", "Meetings", "Insights"],
    avatar: "🤖",
    rating: 4.4,
    category: "productivity"
  },
  {
    name: "Airgram",
    desc: "AI meeting assistant for teams",
    tags: ["Productivity", "Meetings", "Team"],
    avatar: "✈️",
    rating: 4.3,
    category: "productivity"
  }
];
