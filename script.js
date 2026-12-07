// Paste the presentation recording URL below. Supported: YouTube, Vimeo, or a
// relative path to an MP4/WebM file (for example, "assets/videos/presentation.mp4").
const PRESENTATION_VIDEO_URL = "";

const videoSlot = document.getElementById("presentation-video");

if (videoSlot && PRESENTATION_VIDEO_URL.trim()) {
  const input = PRESENTATION_VIDEO_URL.trim();
  let url;

  try {
    url = new URL(input, document.baseURI);
  } catch {
    url = null;
  }

  if (url && ["http:", "https:"].includes(url.protocol)) {
    const host = url.hostname.toLowerCase();
    let embed = null;

    if (host === "youtube.com" || host === "www.youtube.com" || host === "m.youtube.com" || host === "youtu.be") {
      const id = host === "youtu.be" ? url.pathname.slice(1) :
        url.pathname.startsWith("/embed/") ? url.pathname.split("/")[2] : url.searchParams.get("v");
      if (id && /^[a-zA-Z0-9_-]{11}$/.test(id)) {
        embed = document.createElement("iframe");
        embed.src = `https://www.youtube-nocookie.com/embed/${id}`;
      }
    } else if (host === "vimeo.com" || host === "www.vimeo.com" || host === "player.vimeo.com") {
      const id = url.pathname.split("/").filter(Boolean).pop();
      if (id && /^\d+$/.test(id)) {
        embed = document.createElement("iframe");
        embed.src = `https://player.vimeo.com/video/${id}`;
      }
    } else if (/\.(mp4|webm)$/i.test(url.pathname)) {
      embed = document.createElement("video");
      embed.src = url.href;
      embed.controls = true;
      embed.preload = "metadata";
    }

    if (embed) {
      if (embed.tagName === "IFRAME") {
        embed.title = "CS 566 project presentation video";
        embed.loading = "lazy";
        embed.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        embed.allowFullscreen = true;
        embed.referrerPolicy = "strict-origin-when-cross-origin";
      }
      videoSlot.replaceChildren(embed);
    }
  }
}
