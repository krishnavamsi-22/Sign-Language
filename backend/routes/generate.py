from flask import request, jsonify
from routes import generate_route
from nlp_processor import preprocess_text
from gloss_generator import generate_gloss

@generate_route.route('/generate', methods=['POST', 'OPTIONS'])
def generate():
    """Generate sign language from text input"""
    if request.method == 'OPTIONS':
        return '', 200
    
    data = request.get_json(silent=True)
    text = data.get('text', '') if data else ''
    
    if not text:
        return jsonify({"error": "No text provided"}), 400
    
    try:
        # Preprocess and generate gloss
        words = preprocess_text(text)
        gloss = generate_gloss(words)
        
        # Return as dict with indices (for compatibility with existing frontend)
        result = {str(i+1): word for i, word in enumerate(gloss)}
        
        # Uppercase single letters
        for key in result:
            if len(result[key]) == 1:
                result[key] = result[key].upper()
        
        return jsonify(result)
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500
