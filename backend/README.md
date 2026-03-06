# YouTube Caption → Sign Language Avatar Translator

A full-stack application that extracts YouTube video captions and translates them into sign language animations using a 3D CWASA avatar.

## System Architecture

```
User Input (YouTube URL)
    ↓
Backend: Caption Extraction (youtube-transcript-api)
    ↓
NLP Processing (spaCy + Stanza)
    ↓
Gloss Generation
    ↓
SiGML Generation
    ↓
CWASA 3D Avatar Animation
```

## Tech Stack

### Frontend
- React 18.3 + TypeScript 5.8
- Vite 5.4
- Tailwind CSS 3.4
- shadcn/ui
- React Router 6.30
- TanStack Query

### Backend
- Python 3.x
- Flask 3.0.3
- spaCy (tokenization)
- Stanza (NLP parsing)
- NLTK (tree processing)
- PyTorch
- youtube-transcript-api

### Sign Language System
- CWASA (CWA Signing Avatar)
- JAS Avatar System
- SiGML (Signing Gesture Markup Language)

## Installation

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
```

3. Activate virtual environment:
```bash
# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate
```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Download spaCy model:
```bash
python -m spacy download en_core_web_sm
```

6. Run the backend:
```bash
python app.py
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## API Endpoints

### POST /api/translate
Extract YouTube captions and convert to sign language.

**Request:**
```json
{
  "url": "https://youtube.com/watch?v=VIDEO_ID"
}
```

**Response:**
```json
{
  "text": "life is a beautiful journey",
  "gloss": ["life", "beautiful", "journey"],
  "sigml": "<sigml>\n  <hns_sign gloss=\"LIFE\"/>\n  <hns_sign gloss=\"BEAUTIFUL\"/>\n  <hns_sign gloss=\"JOURNEY\"/>\n</sigml>"
}
```

### POST /api/generate
Convert text directly to sign language (for uploaded videos).

**Request:**
```json
{
  "text": "Hello world"
}
```

**Response:**
```json
{
  "1": "hello",
  "2": "world"
}
```

## Backend Module Structure

```
backend/
├── app.py                  # Main Flask application
├── routes/
│   ├── __init__.py        # Blueprint registration
│   ├── translate.py       # /api/translate endpoint
│   └── generate.py        # /api/generate endpoint
├── youtube_service.py     # YouTube caption extraction
├── nlp_processor.py       # Text preprocessing with spaCy
├── gloss_generator.py     # Sign language gloss generation
├── sigml_generator.py     # SiGML XML generation
├── words.txt              # Available sign language vocabulary
├── static/
│   └── SignFiles/         # SiGML files for avatar
└── requirements.txt
```

## Processing Pipeline

### 1. Caption Extraction
- Extract video ID from YouTube URL
- Fetch transcript using youtube-transcript-api
- Merge caption segments into continuous text

### 2. Text Preprocessing
- Tokenize using spaCy
- Remove stop words (am, is, are, was, were, etc.)
- Lemmatize words
- Remove punctuation

### 3. NLP Parsing
- Use Stanza for constituency parsing
- Analyze sentence structure
- Reorder words for sign language grammar

### 4. Gloss Generation
- Convert words to uppercase tokens
- Split unknown words into letters
- Check against available sign vocabulary

### 5. SiGML Generation
- Generate XML markup for each sign
- Format: `<hns_sign gloss="WORD"/>`

### 6. CWASA Avatar Playback
- Load SiGML files from backend
- Animate 3D avatar in real-time
- Synchronize with original video

## Error Handling

The system handles:
- Invalid YouTube URLs
- Videos without captions
- Empty transcripts
- Missing sign language files
- Backend connection errors

## Usage

1. Open the application in your browser
2. Paste a YouTube URL or upload a video file
3. Click "Generate Sign Language Video"
4. Watch the CWASA avatar perform sign language interpretation
5. Original video plays side-by-side with sign language output

## Example Flow

**Input:** `https://youtube.com/watch?v=dQw4w9WgXcQ`

**Extracted Text:** "Life is a beautiful journey"

**After Preprocessing:** "life beautiful journey"

**Gloss:** ["LIFE", "BEAUTIFUL", "JOURNEY"]

**SiGML:**
```xml
<sigml>
  <hns_sign gloss="LIFE"/>
  <hns_sign gloss="BEAUTIFUL"/>
  <hns_sign gloss="JOURNEY"/>
</sigml>
```

**Output:** 3D avatar signs each word sequentially

## Development Notes

- Frontend UI is complete and should not be modified
- Only backend logic and API integration code should be changed
- CWASA avatar requires SiGML files in `static/SignFiles/`
- Words not in vocabulary are fingerspelled letter-by-letter

## License

See LICENSE.txt
