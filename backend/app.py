import os
import torch

# PyTorch compatibility patch
_original_load = torch.load
def _patched_load(*args, **kwargs):
    kwargs['weights_only'] = False
    return _original_load(*args, **kwargs)
torch.load = _patched_load

import stanza
from flask import Flask, jsonify, request, send_file, make_response
from flask_cors import CORS
from routes import translate_route, generate_route

# Initialize Stanza
if not os.path.exists('stanza_resources/en'):
    stanza.download('en', model_dir='stanza_resources')

app = Flask(__name__, static_folder='static', static_url_path='')
CORS(app)

# Register routes
app.register_blueprint(translate_route, url_prefix='/api')
app.register_blueprint(generate_route, url_prefix='/api')

@app.route('/SignFiles/<path:filename>')
def serve_sign_files(filename):
    file_path = f'static/SignFiles/{filename}'
    if not os.path.exists(file_path):
        return make_response("Not found", 404)
    return send_file(file_path)

if __name__ == "__main__":
    app.run(host='0.0.0.0', port=5000, debug=True)
