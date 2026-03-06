# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Backend Setup (2 minutes)
```bash
cd backend
setup.bat          # Windows
# OR
./setup.sh         # macOS/Linux
```

### Step 2: Start Backend (30 seconds)
```bash
venv\Scripts\activate    # Windows
source venv/bin/activate # macOS/Linux
python app.py
```
✅ Backend running on http://localhost:5000

### Step 3: Frontend Setup (1 minute)
```bash
cd frontend
npm install
```

### Step 4: Start Frontend (30 seconds)
```bash
npm run dev
```
✅ Frontend running on http://localhost:5173

### Step 5: Test (1 minute)
1. Open http://localhost:5173
2. Paste YouTube URL: `https://youtube.com/watch?v=jNQXAC9IVRw`
3. Click "Generate Sign Language Video"
4. Watch the avatar sign!

---

## 🔥 API Quick Reference

### Translate YouTube Video
```bash
POST http://localhost:5000/api/translate
Content-Type: application/json

{
  "url": "https://youtube.com/watch?v=VIDEO_ID"
}
```

### Translate Text
```bash
POST http://localhost:5000/api/generate
Content-Type: application/json

{
  "text": "Hello world"
}
```

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Backend won't start | Run `pip install -r requirements.txt` |
| "No module named 'spacy'" | Run `pip install spacy` |
| "No captions available" | Try a different YouTube video |
| Frontend can't connect | Check backend is running on port 5000 |
| Avatar not loading | Check browser console for errors |

---

## 📁 Key Files

| File | Purpose |
|------|---------|
| `backend/app.py` | Main Flask server |
| `backend/routes/translate.py` | YouTube translation API |
| `backend/routes/generate.py` | Text translation API |
| `frontend/src/components/VideoToolSection.tsx` | Main UI component |

---

## ✅ Testing Checklist

- [ ] Backend starts without errors
- [ ] Frontend loads in browser
- [ ] YouTube URL validation works
- [ ] Caption extraction succeeds
- [ ] Avatar animates signs
- [ ] Error messages display correctly

---

## 🎯 Common YouTube Videos for Testing

These videos have captions and work well:

1. **"Me at the zoo"** (First YouTube video)
   - URL: `https://youtube.com/watch?v=jNQXAC9IVRw`

2. **TED Talks** (Always have captions)
   - Example: `https://youtube.com/watch?v=UyyjU8fzEYU`

3. **Official Music Videos** (Usually have lyrics)
   - Example: `https://youtube.com/watch?v=kJQP7kiw5Fk`

---

## 💡 Pro Tips

1. **Use videos with clear captions** - Auto-generated captions work but may have errors
2. **Check backend logs** - Errors are printed to console
3. **Test with short videos first** - Easier to debug
4. **Keep browser console open** - Frontend errors appear there

---

## 📞 Need Help?

1. Check `INTEGRATION_GUIDE.md` for detailed documentation
2. Run `python test_api.py` to verify backend
3. Check browser console for frontend errors
4. Verify both servers are running

---

## 🎉 Success Indicators

✅ Backend shows: `Running on http://0.0.0.0:5000`
✅ Frontend shows: `Local: http://localhost:5173`
✅ No errors in terminal
✅ Avatar appears and animates
✅ Original video plays side-by-side

---

**You're all set! Start translating YouTube videos to sign language! 🎬👋**
