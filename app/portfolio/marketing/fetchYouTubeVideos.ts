import { MarketingProject, marketingProjectsData } from "./data";

function parseDurationToSeconds(duration: string): number {
  const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return 0;
  const hours = parseInt(match[1] || "0", 10);
  const minutes = parseInt(match[2] || "0", 10);
  const seconds = parseInt(match[3] || "0", 10);
  return hours * 3600 + minutes * 60 + seconds;
}

interface YouTubePlaylistItem {
  snippet?: {
    title?: string;
    description?: string;
    publishedAt?: string;
    resourceId?: {
      videoId?: string;
    };
  };
}

interface YouTubeVideoDetail {
  id: string;
  contentDetails?: {
    duration?: string;
  };
}

interface ChannelConfig {
  id: string;
  label: string;
}

type YouTubeProjectWithDate = MarketingProject & { publishedAt: string };

// 📺 একটি নির্দিষ্ট চ্যানেল থেকে সব ভিডিও আনার হেল্পার ফাংশন
async function fetchVideosFromChannel(
  channel: ChannelConfig,
  apiKey: string,
): Promise<YouTubeProjectWithDate[]> {
  const uploadsPlaylistId = channel.id.replace(/^UC/, "UU");
  let allPlaylistItems: YouTubePlaylistItem[] = [];
  let nextPageToken = "";

  do {
    const playlistUrl = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${uploadsPlaylistId}&maxResults=50&pageToken=${nextPageToken}&key=${apiKey}`;
    const res = await fetch(playlistUrl, { next: { revalidate: 3600 } });

    if (!res.ok) break;
    const data = await res.json();

    if (data.items) {
      allPlaylistItems = [...allPlaylistItems, ...data.items];
    }
    nextPageToken = data.nextPageToken || "";
  } while (nextPageToken);

  if (allPlaylistItems.length === 0) return [];

  const videoIds = allPlaylistItems
    .map((item) => item.snippet?.resourceId?.videoId)
    .filter((id): id is string => Boolean(id));

  const durationMap: Record<string, number> = {};

  for (let i = 0; i < videoIds.length; i += 50) {
    const batchIds = videoIds.slice(i, i + 50).join(",");
    const detailsUrl = `https://www.googleapis.com/youtube/v3/videos?part=contentDetails&id=${batchIds}&key=${apiKey}`;
    const detailsRes = await fetch(detailsUrl, { next: { revalidate: 3600 } });

    if (detailsRes.ok) {
      const detailsData = await detailsRes.json();
      detailsData.items?.forEach((v: YouTubeVideoDetail) => {
        durationMap[v.id] = parseDurationToSeconds(
          v.contentDetails?.duration || "",
        );
      });
    }
  }

  return allPlaylistItems
    .map((item): YouTubeProjectWithDate | null => {
      const snippet = item.snippet;
      const videoId = snippet?.resourceId?.videoId;
      if (!videoId || snippet?.title === "Private video") return null;

      const seconds = durationMap[videoId] || 0;
      const isShort =
        (seconds > 0 && seconds <= 60) ||
        snippet?.title?.toLowerCase().includes("#shorts") ||
        snippet?.description?.toLowerCase().includes("#shorts");

      const cleanTitle = (snippet?.title || `${channel.label} Video`)
        .replace(/#shorts/gi, "")
        .trim();

      return {
        id: `yt-${videoId}`,
        title: cleanTitle,
        clientName: channel.label,
        category: "own",
        adType: isShort ? "reels-shorts" : "brand-promo",
        description:
          snippet?.description?.split("\n")[0]?.slice(0, 120) ||
          `Official ${channel.label} showcase & promo`,
        youtubeId: videoId,
        aspectRatio: isShort ? "vertical" : "landscape",
        tags: isShort
          ? ["YouTube Shorts", channel.label]
          : ["Brand Video", channel.label],
        publishedAt: snippet?.publishedAt || "",
      };
    })
    .filter((item): item is YouTubeProjectWithDate => item !== null);
}

export async function getAllMarketingProjects(): Promise<MarketingProject[]> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  const digitalChannelId = process.env.YOUTUBE_DIGITAL_CHANNEL_ID;
  const computerChannelId = process.env.YOUTUBE_COMPUTER_CHANNEL_ID;

  const channels: ChannelConfig[] = [];
  if (digitalChannelId) {
    channels.push({ id: digitalChannelId, label: "Grow Tech Digital" });
  }
  if (computerChannelId) {
    channels.push({ id: computerChannelId, label: "Grow Tech Computer" });
  }

  if (!apiKey || channels.length === 0) {
    return marketingProjectsData;
  }

  try {
    // 🚀 দুটো চ্যানেল থেকে একসাথে (Parallel) ভিডিও আনা
    const results = await Promise.all(
      channels.map((channel) => fetchVideosFromChannel(channel, apiKey)),
    );

    // সব ভিডিও একসাথে করে নতুন থেকে পুরনো অনুযায়ী সাজানো (Newest first)
    const combinedYtVideos: MarketingProject[] = results
      .flat()
      .sort(
        (a, b) =>
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
      )
      .map(({ publishedAt, ...project }) => {
        void publishedAt;
        return project;
      });

    const manualIds = new Set(marketingProjectsData.map((p) => p.youtubeId));
    const uniqueYtVideos = combinedYtVideos.filter(
      (v) => !manualIds.has(v.youtubeId),
    );

    return [...uniqueYtVideos, ...marketingProjectsData];
  } catch {
    return marketingProjectsData;
  }
}
