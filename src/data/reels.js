/**
 * =========================================================================
 * VERVESPEC REELS & SHOWCASES DATA
 * =========================================================================
 * Future-ready! Right now these cards preview upcoming VerveSpec formats.
 *
 * When you publish a real Instagram Reel (or YouTube Short), simply replace
 * an item below — or add a new object to the top of `REELS`:
 *
 *   {
 *     id: 'my-first-reel',
 *     category: 'AI',                        // 'AI' | 'Tech' | 'Software' | 'Hardware'
 *     status: 'live',                        // 'live' or 'upcoming'
 *     title: 'Your Reel Title',
 *     hook: 'Short 1-line hook shown on the card.',
 *     description: 'Longer context shown in the preview modal.',
 *     duration: '0:42',
 *     platform: 'Instagram Reel',            // or 'YouTube Short'
 *     accent: '#5BCFC4',
 *     accentSecondary: '#8F40E7',
 *     thumbnailUrl: '/reels/my-thumb.jpg',   // Optional: drop image in /public/reels/
 *     videoUrl: '/reels/my-preview.mp4',     // Optional: short looping MP4 preview
 *     externalUrl: 'https://www.instagram.com/reel/YOUR_REEL_ID/',
 *     embedUrl: 'https://www.instagram.com/reel/YOUR_REEL_ID/embed', // Optional
 *   }
 * =========================================================================
 */

export const REEL_CATEGORIES = ['All', 'AI', 'Tech', 'Software', 'Hardware']

export const REELS = [
  {
    id: 'ai-tool-decoder',
    category: 'AI',
    status: 'upcoming',
    slot: 'REEL 01',
    title: '60-Second AI Tool Decoder',
    hook: 'What it actually does — minus the launch hype.',
    description:
      'A crisp visual breakdown turning a brand-new AI tool into a clear, practical story using AI-generated scenes and concise narration.',
    duration: '0:45 – 1:00',
    platform: 'Instagram Reel',
    lens: 'Explain',
    accent: '#5BCFC4',
    accentSecondary: '#49A7DD',
    thumbnailUrl: '',
    videoUrl: '',
    externalUrl: 'https://instagram.com/vervespec',
    embedUrl: '',
  },
  {
    id: 'present-pulse',
    category: 'Tech',
    status: 'upcoming',
    slot: 'REEL 02',
    title: 'This Week in Tech: What Matters',
    hook: 'The biggest shifts happening right now, distilled.',
    description:
      'Fast-paced coverage of the updates reshaping AI, software, and consumer tech today — designed to be saved and shared.',
    duration: '0:35 – 0:55',
    platform: 'Instagram Reel',
    lens: 'Present',
    accent: '#8F40E7',
    accentSecondary: '#49A7DD',
    thumbnailUrl: '',
    videoUrl: '',
    externalUrl: 'https://instagram.com/vervespec',
    embedUrl: '',
  },
  {
    id: 'hardware-beyond-specs',
    category: 'Hardware',
    status: 'upcoming',
    slot: 'REEL 03',
    title: 'Beyond the Spec Sheet: Hardware',
    hook: 'Turning raw silicon numbers into real-world impact.',
    description:
      'Visual hardware storytelling covering next-gen chips, edge-AI devices, and creator gear — showing how specs translate to daily power.',
    duration: '0:40 – 1:00',
    platform: 'Instagram Reel',
    lens: 'Explain',
    accent: '#FC6B5A',
    accentSecondary: '#F5A462',
    thumbnailUrl: '',
    videoUrl: '',
    externalUrl: 'https://instagram.com/vervespec',
    embedUrl: '',
  },
  {
    id: 'software-future-roadmap',
    category: 'Software',
    status: 'upcoming',
    slot: 'REEL 04',
    title: 'Future Roadmap Spotlight',
    hook: 'Where today’s software platforms are headed next.',
    description:
      'Exploring upcoming features, agentic workflows, and bold product plans shaping the next chapter of software and digital tools.',
    duration: '0:45 – 1:00',
    platform: 'IG Reel · YT Soon',
    lens: 'Future',
    accent: '#EBD290',
    accentSecondary: '#FC6B5A',
    thumbnailUrl: '',
    videoUrl: '',
    externalUrl: 'https://instagram.com/vervespec',
    embedUrl: '',
  },
]
