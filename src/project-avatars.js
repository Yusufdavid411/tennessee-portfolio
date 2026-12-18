// Real group avatars cropped from the supplied Telegram screenshots, not member photos.
const capturedAvatars = new Set(["bullx","copium","erioh","furfication","ggk","kol","live-token","mission-burn","mystery","owl","promise","pup","raiders","toby","toy-story","valor","winners"]);
export const groupAvatar = (id) => capturedAvatars.has(id) ? './assets/project-avatars/' + id + '.webp' : null;
