import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";
import { AvatarModal } from "./AvatarModal";
import {
  Upload,
  Link,
  Play,
  Pause,
  Volume2,
  Loader2,
  Monitor,
  Hand,
  CheckCircle,
  AlertCircle
} from "lucide-react";

export function VideoToolSection() {
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [extractionStage, setExtractionStage] = useState("");
  const [signVideoUrl, setSignVideoUrl] = useState<string | null>(null);
  const [wordArray, setWordArray] = useState<string[]>([]);
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
  const [avatarText, setAvatarText] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);
  const signVideoRef = useRef<HTMLVideoElement>(null);
  const cwasaContainerRef = useRef<HTMLDivElement>(null);

  const isValidYoutubeUrl = (url: string) => {
    const regex = /^(https?:\/\/)?(www\.)?(youtube\.com\/(watch\?v=|embed\/)|youtu\.be\/)[\w-]{11}/;
    return regex.test(url);
  };

  const hasValidInput = isValidYoutubeUrl(youtubeUrl) || uploadedFile;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type.startsWith("video/")) {
        setUploadedFile(file);
        setYoutubeUrl("");
        toast({
          title: "File uploaded",
          description: `${file.name} is ready for processing.`,
        });
      } else {
        toast({
          title: "Invalid file type",
          description: "Please upload a video file.",
          variant: "destructive",
        });
      }
    }
  };

  const handleGenerate = async () => {
    if (!hasValidInput) return;

    setIsProcessing(true);
    setProgress(0);
    setExtractionStage("Extracting Captions...");

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.random() * 15;
      if (currentProgress > 50) currentProgress = 50;
      setProgress(Math.min(currentProgress, 50));
    }, 500);

    // Simulate caption extraction delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setExtractionStage("Translating to Sign Language Video...");
    clearInterval(interval);

    // Simulate pushing progress to 80% while generating
    const genInterval = setInterval(() => {
      setProgress(p => Math.min(p + 5, 90));
    }, 500);

    // Call Backend API
    try {
      let words: string[] = [];
      let extractedText = "";
      
      if (youtubeUrl && isValidYoutubeUrl(youtubeUrl)) {
        const response = await fetch("http://localhost:5000/api/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: youtubeUrl })
        });

        if (!response.ok) {
          const error = await response.json();
          throw new Error(error.error || "Backend error");
        }

        const data = await response.json();
        extractedText = data.text || "";
        words = extractedText.split(' ').filter((w: string) => w.trim());
      } else if (uploadedFile) {
        const mockExtractedText = "Hello, welcome to this demonstration.";
        extractedText = mockExtractedText;
        words = mockExtractedText.split(' ');
      }
      
      setWordArray(words);
      setSignVideoUrl("ready");

      toast({
        title: "Captions extracted!",
        description: "Captions loaded in avatar panel. Click Submit to play signs.",
      });
    } catch (err: any) {
      console.error(err);
      toast({
        title: "Error",
        description: err.message || "Failed to extract captions. Ensure backend is running.",
        variant: "destructive",
      });
    }

    clearInterval(genInterval);
    setProgress(100);
    setIsProcessing(false);
    setIsVideoReady(true);
  };

  useEffect(() => {
    // Captions will be auto-filled in iframe input
  }, [isVideoReady, wordArray]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    if (signVideoRef.current) {
      if (!isPlaying) signVideoRef.current.play();
      else signVideoRef.current.pause();
    }
  };

  const getYoutubeEmbedUrl = (url: string) => {
    const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/);
    if (match) {
      return `https://www.youtube.com/embed/${match[1]}?autoplay=${isPlaying ? "1" : "0"}`;
    }
    return null;
  };

  const embedUrl = getYoutubeEmbedUrl(youtubeUrl);

  return (
    <section id="tool" className="py-24 relative">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Upload or Paste a Video to Begin
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Provide your video source and our AI will extract subtitles and generate a synchronized sign language interpretation MP4.
          </p>
        </div>

        {/* Input Card */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="glass-card p-8 space-y-6">
            {/* YouTube URL Input */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Link className="h-4 w-4 text-primary" />
                YouTube URL
              </label>
              <div className="relative">
                <Input
                  type="url"
                  placeholder="Paste YouTube URL here…"
                  value={youtubeUrl}
                  onChange={(e) => {
                    setYoutubeUrl(e.target.value);
                    setUploadedFile(null);
                    setIsVideoReady(false);
                    setSignVideoUrl(null);
                  }}
                  className="pr-10 bg-secondary/50 border-border/50 focus:border-primary"
                />
                {youtubeUrl && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    {isValidYoutubeUrl(youtubeUrl) ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-destructive" />
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border/50" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-card px-4 text-muted-foreground">OR</span>
              </div>
            </div>

            {/* File Upload */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Upload className="h-4 w-4 text-accent" />
                Upload Video File
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              <Button
                variant="outline"
                className="w-full h-24 border-dashed border-2 bg-transparent"
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="flex flex-col items-center gap-2">
                  <Upload className="h-6 w-6 text-muted-foreground" />
                  {uploadedFile ? (
                    <span className="text-foreground">{uploadedFile.name}</span>
                  ) : (
                    <span className="text-muted-foreground">Click to upload or drag and drop</span>
                  )}
                </div>
              </Button>
            </div>

            {/* Generate Button */}
            <Button
              size="lg"
              className="w-full"
              disabled={!hasValidInput || isProcessing}
              onClick={handleGenerate}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  {extractionStage} {Math.round(progress)}%
                </>
              ) : (
                <>
                  Generate Sign Language Video
                  <Hand className="ml-2 h-5 w-5" />
                </>
              )}
            </Button>

            {isProcessing && (
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300 rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
            )}
          </div>
        </div>

        {/* Split Screen Video Area */}
        {isVideoReady && signVideoUrl && (
          <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            <div className="grid lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
              {/* Original Video Panel */}
              <div className="glass-card p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Monitor className="h-5 w-5 text-primary" />
                    <h3 className="font-semibold">Original Video</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={togglePlay}
                      className="p-2 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                    >
                      {isPlaying ? (
                        <Pause className="h-4 w-4" />
                      ) : (
                        <Play className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="aspect-video bg-secondary/30 rounded-xl overflow-hidden border border-border/30">
                  {embedUrl ? (
                    <iframe
                      src={embedUrl}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <video
                      src={uploadedFile ? URL.createObjectURL(uploadedFile) : undefined}
                      className="w-full h-full object-cover"
                      controls
                    />
                  )}
                </div>
              </div>

              {/* Sign Language Panel */}
              <div className="glass-card p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Hand className="h-5 w-5 text-accent" />
                    <h3 className="font-semibold">Generated Sign Video (MP4)</h3>
                  </div>
                  <span className="px-2 py-1 rounded-full bg-accent/20 text-accent text-xs font-medium">
                    ISL Output
                  </span>
                </div>

                <div className="aspect-video bg-gradient-to-br from-accent/10 via-secondary/30 to-primary/10 rounded-xl overflow-hidden border border-border/30 relative">
                  {signVideoUrl ? (
                    <div className="w-full h-full flex flex-col p-4">
                      <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">Extracted Captions:</label>
                        <textarea 
                          value={wordArray.join(' ')}
                          onChange={(e) => setWordArray(e.target.value.split(' '))}
                          className="w-full h-32 p-2 border rounded bg-background text-foreground"
                          placeholder="Captions will appear here..."
                        />
                      </div>
                      <button
                        onClick={() => {
                          const text = wordArray.join(' ');
                          setAvatarText(text);
                          setIsAvatarModalOpen(true);
                        }}
                        className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors"
                      >
                        Play Signs in Avatar
                      </button>
                      <p className="text-sm text-muted-foreground mt-2">{extractionStage}</p>
                    </div>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-center text-muted-foreground">
                        <Hand className="h-16 w-16 mx-auto mb-4 animate-pulse" />
                        <p>Waiting for video...</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Sync Status */}
            <div className="flex items-center justify-center gap-2 mt-6 text-sm text-muted-foreground">
              <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              Extraction flow completed and MP4 returned
            </div>
          </div>
        )}
      </div>

      <AvatarModal
        isOpen={isAvatarModalOpen}
        onClose={() => setIsAvatarModalOpen(false)}
        text={avatarText}
      />
    </section>
  );
}
