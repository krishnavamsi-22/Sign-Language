# System Architecture Diagram

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                           USER INTERFACE                             │
│                     (React + TypeScript + Vite)                      │
│                                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │ YouTube URL  │  │ File Upload  │  │ Video Player │              │
│  │    Input     │  │   Component  │  │   Component  │              │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘              │
│         │                  │                  │                       │
│         └──────────────────┴──────────────────┘                      │
│                            │                                          │
│                    ┌───────▼────────┐                                │
│                    │ VideoToolSection│                               │
│                    │   Component     │                               │
│                    └───────┬────────┘                                │
└────────────────────────────┼──────────────────────────────────────┘
                             │
                             │ HTTP POST
                             │
┌────────────────────────────▼──────────────────────────────────────┐
│                        BACKEND API                                  │
│                      (Flask + Python)                               │
│                                                                     │
│  ┌─────────────────────────────────────────────────────────────┐  │
│  │                      app.py (Main)                           │  │
│  │  - CORS Configuration                                        │  │
│  │  - Blueprint Registration                                    │  │
│  │  - Static File Serving                                       │  │
│  └────────────────────┬────────────────────────────────────────┘  │
│                       │                                             │
│         ┌─────────────┴─────────────┐                              │
│         │                           │                               │
│  ┌──────▼──────┐            ┌──────▼──────┐                       │
│  │/api/translate│            │/api/generate│                       │
│  │  (YouTube)   │            │   (Text)    │                       │
│  └──────┬───────┘            └──────┬──────┘                       │
│         │                           │                               │
│         │                           │                               │
└─────────┼───────────────────────────┼───────────────────────────┘
          │                           │
          │                           │
┌─────────▼───────────────────────────▼───────────────────────────┐
│                    PROCESSING PIPELINE                            │
│                                                                   │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ 1. CAPTION EXTRACTION (youtube_service.py)                  │ │
│  │    - Extract Video ID                                       │ │
│  │    - Fetch Transcript (youtube-transcript-api)              │ │
│  │    - Merge Caption Segments                                 │ │
│  └────────────────────────┬───────────────────────────────────┘ │
│                           │                                       │
│  ┌────────────────────────▼───────────────────────────────────┐ │
│  │ 2. NLP PROCESSING (nlp_processor.py)                        │ │
│  │    - Tokenization (Stanza + spaCy)                          │ │
│  │    - Stop Word Removal                                      │ │
│  │    - Lemmatization                                          │ │
│  │    - Punctuation Filtering                                  │ │
│  └────────────────────────┬───────────────────────────────────┘ │
│                           │                                       │
│  ┌────────────────────────▼───────────────────────────────────┐ │
│  │ 3. GLOSS GENERATION (gloss_generator.py)                    │ │
│  │    - Load Vocabulary (words.txt)                            │ │
│  │    - Map Words to Signs                                     │ │
│  │    - Fingerspell Unknown Words                              │ │
│  └────────────────────────┬───────────────────────────────────┘ │
│                           │                                       │
│  ┌────────────────────────▼───────────────────────────────────┐ │
│  │ 4. SIGML GENERATION (sigml_generator.py)                    │ │
│  │    - Generate XML Markup                                    │ │
│  │    - Format for CWASA Avatar                                │ │
│  │    - Uppercase Gloss Tokens                                 │ │
│  └────────────────────────┬───────────────────────────────────┘ │
│                           │                                       │
└───────────────────────────┼───────────────────────────────────┘
                            │
                            │ JSON Response
                            │ {text, gloss, sigml}
                            │
┌───────────────────────────▼───────────────────────────────────┐
│                    FRONTEND RENDERING                           │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │ 1. Parse Response                                         │ │
│  │    - Extract gloss array                                  │ │
│  │    - Filter punctuation                                   │ │
│  └────────────────────────┬─────────────────────────────────┘ │
│                           │                                     │
│  ┌────────────────────────▼─────────────────────────────────┐ │
│  │ 2. Load SiGML Files                                       │ │
│  │    - Fetch from /SignFiles/<word>.sigml                   │ │
│  │    - One file per gloss token                             │ │
│  └────────────────────────┬─────────────────────────────────┘ │
│                           │                                     │
│  ┌────────────────────────▼─────────────────────────────────┐ │
│  │ 3. CWASA Avatar Animation                                 │ │
│  │    - Initialize 3D Avatar                                 │ │
│  │    - Play SiGML Sequentially                              │ │
│  │    - 1 second per sign                                    │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow Diagram

```
┌──────────┐
│ YouTube  │
│   URL    │
└────┬─────┘
     │
     ▼
┌─────────────────────────────────────────┐
│ "https://youtube.com/watch?v=VIDEO_ID"  │
└────┬────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────────┐
│ Extract Video ID: "VIDEO_ID"            │
└────┬────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────────┐
│ Fetch Captions:                         │
│ "Life is a beautiful journey"           │
└────┬────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────────┐
│ Tokenize & Clean:                       │
│ ["Life", "is", "a", "beautiful",        │
│  "journey"]                              │
└────┬────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────────┐
│ Remove Stop Words:                      │
│ ["Life", "beautiful", "journey"]        │
└────┬────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────────┐
│ Lemmatize:                              │
│ ["life", "beautiful", "journey"]        │
└────┬────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────────┐
│ Generate Gloss:                         │
│ ["life", "beautiful", "journey"]        │
└────┬────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────────┐
│ Generate SiGML:                         │
│ <sigml>                                 │
│   <hns_sign gloss="LIFE"/>              │
│   <hns_sign gloss="BEAUTIFUL"/>         │
│   <hns_sign gloss="JOURNEY"/>           │
│ </sigml>                                │
└────┬────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────────┐
│ Return JSON:                            │
│ {                                       │
│   "text": "Life is a beautiful journey",│
│   "gloss": ["life","beautiful","journey"]│
│   "sigml": "<sigml>...</sigml>"         │
│ }                                       │
└────┬────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────────┐
│ Frontend Receives & Parses              │
└────┬────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────────┐
│ Load SiGML Files:                       │
│ - /SignFiles/life.sigml                 │
│ - /SignFiles/beautiful.sigml            │
│ - /SignFiles/journey.sigml              │
└────┬────────────────────────────────────┘
     │
     ▼
┌─────────────────────────────────────────┐
│ CWASA Avatar Animates:                  │
│ 1. Signs "LIFE"                         │
│ 2. Signs "BEAUTIFUL"                    │
│ 3. Signs "JOURNEY"                      │
└─────────────────────────────────────────┘
```

## Module Dependency Graph

```
                    ┌──────────┐
                    │  app.py  │
                    └────┬─────┘
                         │
         ┌───────────────┼───────────────┐
         │               │               │
    ┌────▼────┐    ┌────▼────┐    ┌────▼────┐
    │ routes/ │    │ static/ │    │ utils.py│
    │__init__│    │SignFiles│    └─────────┘
    └────┬────┘    └─────────┘
         │
    ┌────┴────┐
    │         │
┌───▼───┐ ┌──▼────┐
│translate│ │generate│
│  .py   │ │  .py  │
└───┬────┘ └───┬───┘
    │          │
    └────┬─────┘
         │
    ┌────▼──────────────────────┐
    │                           │
┌───▼────────┐      ┌──────────▼─────┐
│youtube_    │      │nlp_processor.py│
│service.py  │      └──────────┬─────┘
└────────────┘                 │
                    ┌──────────▼─────┐
                    │gloss_generator │
                    │     .py        │
                    └──────────┬─────┘
                               │
                    ┌──────────▼─────┐
                    │sigml_generator │
                    │     .py        │
                    └────────────────┘
```

## Request/Response Flow

```
CLIENT                    BACKEND                    PROCESSING
  │                         │                            │
  │  POST /api/translate    │                            │
  ├────────────────────────>│                            │
  │  {url: "youtube.com"}   │                            │
  │                         │                            │
  │                         │  extract_video_id()        │
  │                         ├───────────────────────────>│
  │                         │<───────────────────────────┤
  │                         │  video_id: "VIDEO_ID"      │
  │                         │                            │
  │                         │  get_captions()            │
  │                         ├───────────────────────────>│
  │                         │<───────────────────────────┤
  │                         │  text: "Life is..."        │
  │                         │                            │
  │                         │  preprocess_text()         │
  │                         ├───────────────────────────>│
  │                         │<───────────────────────────┤
  │                         │  words: ["life", ...]      │
  │                         │                            │
  │                         │  generate_gloss()          │
  │                         ├───────────────────────────>│
  │                         │<───────────────────────────┤
  │                         │  gloss: ["life", ...]      │
  │                         │                            │
  │                         │  generate_sigml()          │
  │                         ├───────────────────────────>│
  │                         │<───────────────────────────┤
  │                         │  sigml: "<sigml>..."       │
  │                         │                            │
  │  200 OK                 │                            │
  │<────────────────────────┤                            │
  │  {text, gloss, sigml}   │                            │
  │                         │                            │
  │  GET /SignFiles/life.sigml                           │
  ├────────────────────────>│                            │
  │<────────────────────────┤                            │
  │  <sigml>...</sigml>     │                            │
  │                         │                            │
```

## Error Handling Flow

```
┌─────────────┐
│ User Input  │
└──────┬──────┘
       │
       ▼
┌──────────────────┐
│ Validate URL     │
└──────┬───────────┘
       │
       ├─── Invalid ──> Return 400 "Invalid YouTube URL"
       │
       ▼ Valid
┌──────────────────┐
│ Extract Video ID │
└──────┬───────────┘
       │
       ├─── Failed ──> Return 400 "Invalid YouTube URL"
       │
       ▼ Success
┌──────────────────┐
│ Fetch Captions   │
└──────┬───────────┘
       │
       ├─── No Captions ──> Return 404 "No captions available"
       │
       ├─── API Error ──> Return 500 "Failed to fetch captions"
       │
       ▼ Success
┌──────────────────┐
│ Process Text     │
└──────┬───────────┘
       │
       ├─── Error ──> Return 500 "Processing error"
       │
       ▼ Success
┌──────────────────┐
│ Return Response  │
└──────────────────┘
```

## Technology Stack Layers

```
┌─────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                    │
│  React 18.3 │ TypeScript 5.8 │ Tailwind CSS │ shadcn/ui │
└─────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────┐
│                    APPLICATION LAYER                     │
│         Flask 3.0.3 │ Python 3.x │ Flask-CORS           │
└─────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────┐
│                    PROCESSING LAYER                      │
│  Stanza 1.8.2 │ spaCy │ NLTK │ youtube-transcript-api   │
└─────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────┐
│                    RENDERING LAYER                       │
│         CWASA Avatar │ JAS System │ SiGML               │
└─────────────────────────────────────────────────────────┘
```
