'use client';

import { useState, useEffect, useRef } from 'react';

interface VideoConfig {
  theme: string;
  quote: string;
  background: string;
  music: string;
}

const themes = [
  { id: 'inspirational', name: 'Inspirational Quotes', icon: '✨' },
  { id: 'nostalgia', name: 'Good Old Days', icon: '🕰️' },
  { id: 'nature', name: 'Nature & Relaxation', icon: '🌿' },
  { id: 'faith', name: 'Faith & Prayer', icon: '🙏' },
  { id: 'family', name: 'Family Values', icon: '👨‍👩‍👧‍👦' },
  { id: 'wisdom', name: 'Life Wisdom', icon: '📖' },
];

const quotes: Record<string, string[]> = {
  inspirational: [
    "Every day is a new beginning. Take a deep breath, smile, and start again.",
    "Age is just a number. It's never too late to set another goal or dream a new dream.",
    "The best is yet to come. Keep faith and stay positive.",
    "Life is 10% what happens to you and 90% how you react to it.",
    "Happiness is not by chance, but by choice.",
  ],
  nostalgia: [
    "Remember when we used to sit on the porch and talk for hours?",
    "The good old days weren't just good, they were golden.",
    "Life was simpler when we didn't have a care in the world.",
    "Those were the days when family dinners meant the world.",
    "Remember when a handshake meant something?",
  ],
  nature: [
    "In every walk with nature, one receives far more than he seeks.",
    "Look deep into nature, and you will understand everything better.",
    "Nature does not hurry, yet everything is accomplished.",
    "The earth has music for those who listen.",
    "Adopt the pace of nature: her secret is patience.",
  ],
  faith: [
    "Faith makes all things possible. Love makes all things easy.",
    "Trust in God's timing. He's never late.",
    "Prayer is the key to heaven, but faith unlocks the door.",
    "With God, all things are possible.",
    "Let your faith be bigger than your fear.",
  ],
  family: [
    "Family is not an important thing. It's everything.",
    "The love of a family is life's greatest blessing.",
    "Family means no one gets left behind or forgotten.",
    "Home is where your story begins.",
    "A happy family is but an earlier heaven.",
  ],
  wisdom: [
    "With age comes wisdom, and with wisdom comes peace.",
    "The older I get, the more I realize the value of time.",
    "Life is short. Smile while you still have teeth.",
    "Don't count the years, make the years count.",
    "The best time to plant a tree was 20 years ago. The second best time is now.",
  ],
};

const backgrounds = [
  { id: 'sunset', name: 'Warm Sunset', gradient: 'from-orange-400 via-red-400 to-pink-500' },
  { id: 'ocean', name: 'Calm Ocean', gradient: 'from-blue-400 via-cyan-400 to-teal-500' },
  { id: 'forest', name: 'Green Forest', gradient: 'from-green-400 via-emerald-500 to-teal-600' },
  { id: 'lavender', name: 'Lavender Fields', gradient: 'from-purple-400 via-violet-400 to-indigo-500' },
  { id: 'golden', name: 'Golden Hour', gradient: 'from-yellow-400 via-amber-500 to-orange-600' },
];

export default function VideoGenerator() {
  const [selectedTheme, setSelectedTheme] = useState('inspirational');
  const [customQuote, setCustomQuote] = useState('');
  const [selectedBackground, setSelectedBackground] = useState('sunset');
  const [isGenerating, setIsGenerating] = useState(false);
  const [previewQuote, setPreviewQuote] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    updatePreview();
  }, [selectedTheme, selectedBackground, customQuote]);

  const updatePreview = () => {
    const quote = customQuote || getRandomQuote(selectedTheme);
    setPreviewQuote(quote);
    drawPreview(quote);
  };

  const getRandomQuote = (theme: string) => {
    const themeQuotes = quotes[theme] || quotes.inspirational;
    return themeQuotes[Math.floor(Math.random() * themeQuotes.length)];
  };

  const drawPreview = (quote: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size for Facebook video (1080x1080 square)
    canvas.width = 1080;
    canvas.height = 1080;

    // Get gradient colors
    const bg = backgrounds.find(b => b.id === selectedBackground) || backgrounds[0];
    const gradientMap: Record<string, string[]> = {
      sunset: ['#fb923c', '#f87171', '#ec4899'],
      ocean: ['#60a5fa', '#22d3ee', '#14b8a6'],
      forest: ['#4ade80', '#10b981', '#0d9488'],
      lavender: ['#a78bfa', '#8b5cf6', '#6366f1'],
      golden: ['#facc15', '#f59e0b', '#ea580c'],
    };

    const colors = gradientMap[bg.id] || gradientMap.sunset;

    // Create gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, colors[0]);
    gradient.addColorStop(0.5, colors[1]);
    gradient.addColorStop(1, colors[2]);

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add subtle pattern overlay
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    for (let i = 0; i < 100; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const size = Math.random() * 3;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw quote with better typography
    ctx.fillStyle = 'white';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
    ctx.shadowBlur = 20;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 5;

    // Large font for readability (older audience)
    const fontSize = 72;
    ctx.font = `bold ${fontSize}px Georgia, serif`;

    // Word wrap
    const maxWidth = canvas.width - 160;
    const words = quote.split(' ');
    const lines: string[] = [];
    let currentLine = '';

    words.forEach(word => {
      const testLine = currentLine + (currentLine ? ' ' : '') + word;
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    });
    if (currentLine) lines.push(currentLine);

    // Draw text centered
    const lineHeight = fontSize * 1.4;
    const totalHeight = lines.length * lineHeight;
    const startY = (canvas.height - totalHeight) / 2 + fontSize / 2;

    lines.forEach((line, index) => {
      ctx.fillText(line, canvas.width / 2, startY + index * lineHeight);
    });

    // Add decorative elements
    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.lineWidth = 3;

    // Top decoration
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 - 150, 150);
    ctx.lineTo(canvas.width / 2 + 150, 150);
    ctx.stroke();

    // Bottom decoration
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 - 150, canvas.height - 150);
    ctx.lineTo(canvas.width / 2 + 150, canvas.height - 150);
    ctx.stroke();
  };

  const generateVideo = async () => {
    setIsGenerating(true);

    try {
      const canvas = canvasRef.current;
      if (!canvas) return;

      // Create a longer video by capturing frames with slight animations
      const frames: string[] = [];
      const frameCount = 150; // 5 seconds at 30fps

      for (let i = 0; i < frameCount; i++) {
        const ctx = canvas.getContext('2d');
        if (!ctx) break;

        // Redraw with slight animation (fade in/out effect)
        const progress = i / frameCount;
        const opacity = progress < 0.1 ? progress * 10 : progress > 0.9 ? (1 - progress) * 10 : 1;

        // Clear and redraw
        drawPreview(previewQuote);

        // Apply opacity effect
        ctx.globalAlpha = opacity;

        // Capture frame
        frames.push(canvas.toDataURL('image/png'));
      }

      // Since we can't create actual video files in browser without complex libraries,
      // we'll download the preview image instead
      const link = document.createElement('a');
      link.download = `facebook-video-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();

      alert('Preview image downloaded! For actual video generation, you can:\n\n1. Upload this image to video editing software\n2. Use online tools like Canva or InVideo\n3. Set it as a 5-10 second static video with background music');

    } catch (error) {
      console.error('Error generating video:', error);
      alert('Error generating video. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const randomize = () => {
    const randomTheme = themes[Math.floor(Math.random() * themes.length)].id;
    const randomBg = backgrounds[Math.floor(Math.random() * backgrounds.length)].id;
    setSelectedTheme(randomTheme);
    setSelectedBackground(randomBg);
    setCustomQuote('');
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Controls */}
        <div className="space-y-6">
          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-3">
              Choose a Theme
            </label>
            <div className="grid grid-cols-2 gap-3">
              {themes.map(theme => (
                <button
                  key={theme.id}
                  onClick={() => {
                    setSelectedTheme(theme.id);
                    setCustomQuote('');
                  }}
                  className={`p-4 rounded-lg border-2 transition-all text-left ${
                    selectedTheme === theme.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                >
                  <span className="text-2xl mb-2 block">{theme.icon}</span>
                  <span className="text-sm font-medium text-gray-700">{theme.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-3">
              Custom Quote (Optional)
            </label>
            <textarea
              value={customQuote}
              onChange={(e) => setCustomQuote(e.target.value)}
              placeholder="Enter your own quote or leave blank for random..."
              className="w-full p-4 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none resize-none"
              rows={4}
            />
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-3">
              Background Style
            </label>
            <div className="space-y-2">
              {backgrounds.map(bg => (
                <button
                  key={bg.id}
                  onClick={() => setSelectedBackground(bg.id)}
                  className={`w-full p-4 rounded-lg border-2 transition-all flex items-center gap-3 ${
                    selectedBackground === bg.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${bg.gradient}`} />
                  <span className="font-medium text-gray-700">{bg.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={randomize}
              className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-4 px-6 rounded-lg transition-colors"
            >
              🎲 Randomize
            </button>
            <button
              onClick={generateVideo}
              disabled={isGenerating}
              className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-4 px-6 rounded-lg transition-colors"
            >
              {isGenerating ? '⏳ Generating...' : '⬇️ Download Image'}
            </button>
          </div>
        </div>

        {/* Preview */}
        <div>
          <label className="block text-lg font-semibold text-gray-700 mb-3">
            Preview (1080x1080)
          </label>
          <div className="bg-gray-100 rounded-lg p-4">
            <canvas
              ref={canvasRef}
              className="w-full h-auto rounded-lg shadow-lg"
              style={{ maxHeight: '600px' }}
            />
          </div>
          <p className="text-sm text-gray-500 mt-3 text-center">
            Perfect size for Facebook posts
          </p>
        </div>
      </div>

      {/* Instructions */}
      <div className="mt-8 p-6 bg-blue-50 rounded-lg border-2 border-blue-200">
        <h3 className="font-bold text-lg text-blue-900 mb-2">📱 How to Create Full Videos:</h3>
        <ol className="list-decimal list-inside space-y-2 text-blue-800">
          <li>Download your preview image using the button above</li>
          <li>Visit Canva.com or InVideo.io (both have free plans)</li>
          <li>Upload the image and set duration to 5-10 seconds</li>
          <li>Add gentle background music (nature sounds, soft piano)</li>
          <li>Export and upload to Facebook!</li>
        </ol>
        <p className="mt-3 text-sm text-blue-700">
          💡 Tip: Post consistently (2-3 times per day) for best engagement from older audiences
        </p>
      </div>
    </div>
  );
}
