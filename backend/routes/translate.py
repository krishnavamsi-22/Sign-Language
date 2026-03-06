from flask import request, jsonify
from routes import translate_route
from youtube_service import extract_video_id, get_captions
from nlp_processor import preprocess_text
from gloss_generator import generate_gloss
from sigml_generator import generate_sigml

@translate_route.route('/translate', methods=['POST', 'OPTIONS'])
def translate():
    """Extract YouTube captions and convert to sign language"""
    if request.method == 'OPTIONS':
        return '', 200
    
    data = request.get_json(silent=True)
    if not data or 'url' not in data:
        return jsonify({"error": "No URL provided"}), 400
    
    url = data['url']
    
    try:
        # Step 1: Extract video ID
        video_id = extract_video_id(url)
        if not video_id:
            return jsonify({"error": "Invalid YouTube URL"}), 400
        
        # Step 2: Get captions
        text = get_captions(video_id)
        if not text:
            return jsonify({"error": "No captions available"}), 404
        
        # Step 3: Preprocess text
        words = preprocess_text(text)
        
        # Step 4: Generate gloss
        gloss = generate_gloss(words)
        
        # Step 5: Generate SiGML
        sigml = generate_sigml(gloss)
        
        return jsonify({
            "text": text,
            "gloss": gloss,
            "sigml": sigml
        })
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500
