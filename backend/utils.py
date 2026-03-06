import os

def validate_youtube_url(url):
    """Validate if URL is a valid YouTube URL"""
    import re
    patterns = [
        r'(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})',
    ]
    for pattern in patterns:
        if re.search(pattern, url):
            return True
    return False

def file_exists(filepath):
    """Check if file exists"""
    return os.path.exists(filepath)

def load_text_file(filepath):
    """Load text file and return lines as list"""
    if not file_exists(filepath):
        return []
    with open(filepath, 'r') as f:
        return [line.strip() for line in f if line.strip()]

def save_text_file(filepath, content):
    """Save content to text file"""
    with open(filepath, 'w') as f:
        f.write(content)
