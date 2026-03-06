import os

def load_valid_words():
    """Load available sign language words from words.txt"""
    words_file = os.path.join(os.path.dirname(__file__), 'words.txt')
    if os.path.exists(words_file):
        with open(words_file, 'r') as f:
            return set(line.strip().lower() for line in f if line.strip())
    return set()

def has_valid_sigml_file(word):
    """Check if SiGML file exists and is not empty"""
    sigml_path = os.path.join(os.path.dirname(__file__), f'static/SignFiles/{word.upper()}.sigml')
    if os.path.exists(sigml_path):
        try:
            with open(sigml_path, 'r') as f:
                content = f.read().strip()
                # Check if file has actual content and contains hns_sign
                is_valid = len(content) > 0 and 'hns_sign' in content
                if not is_valid:
                    print(f"Invalid SiGML for {word}: empty or no hns_sign")
                return is_valid
        except Exception as e:
            print(f"Error reading SiGML for {word}: {e}")
            return False
    print(f"SiGML file not found for {word}")
    return False

VALID_WORDS = load_valid_words()

def generate_gloss(words):
    """Convert words to gloss tokens, skipping words without valid SiGML files"""
    gloss = []
    for word in words:
        word_lower = word.lower().strip()
        if not word_lower:
            continue
        
        if word_lower in VALID_WORDS and has_valid_sigml_file(word_lower):
            gloss.append(word_lower)
        else:
            # Try individual letters if word not in dictionary
            for letter in word_lower:
                if letter.isalpha() and has_valid_sigml_file(letter):
                    gloss.append(letter)
    
    print(f"Generated gloss: {gloss}")
    return gloss
