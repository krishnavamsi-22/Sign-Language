#!/bin/bash

echo "========================================"
echo "YouTube Caption to Sign Language Setup"
echo "========================================"
echo ""

echo "[1/5] Creating virtual environment..."
python3 -m venv venv
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to create virtual environment"
    exit 1
fi

echo "[2/5] Activating virtual environment..."
source venv/bin/activate

echo "[3/5] Installing Python dependencies..."
pip install -r requirements.txt
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install dependencies"
    exit 1
fi

echo "[4/5] Downloading spaCy model..."
python -m spacy download en_core_web_sm

echo "[5/5] Downloading Stanza resources..."
python -c "import stanza; stanza.download('en', model_dir='stanza_resources')"

echo ""
echo "========================================"
echo "Setup Complete!"
echo "========================================"
echo ""
echo "To start the backend server, run:"
echo "  source venv/bin/activate"
echo "  python app.py"
echo ""
