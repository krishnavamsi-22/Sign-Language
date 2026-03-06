import stanza

# Initialize Stanza pipeline
en_nlp = stanza.Pipeline('en', processors={'tokenize': 'spacy'})

# Stop words to remove
STOP_WORDS = {
    "am", "are", "is", "was", "were", "be", "being", "been", 
    "have", "has", "had", "does", "did", "could", "should", 
    "would", "can", "shall", "will", "may", "might", "must", "let"
}

def preprocess_text(text):
    """Tokenize, remove stop words, and normalize text"""
    doc = en_nlp(text.strip().replace("\n", "").replace("\t", ""))
    
    words = []
    for sentence in doc.sentences:
        for word in sentence.words:
            # Skip punctuation and stop words
            if word.upos != 'PUNCT' and word.text.lower() not in STOP_WORDS:
                words.append(word.lemma if len(word.text) > 1 else word.text)
    
    return words
