export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res
      .status(405)
      .json({ success: false, message: "Method not allowed" });
  }

  const { url } = req.body || {};

  if (!url || typeof url !== "string") {
    return res.status(400).json({
      success: false,
      message: "URL Instagram tidak valid.",
    });
  }

  try {
    // Provider: Instagram Reel API (open-source, oleh VirtualPirate)
    // Endpoint publik: https://instagram-reel-api.onrender.com/?url=...
    // Catatan: hanya untuk konten publik & pastikan patuhi ToS / hak cipta Instagram.
    const apiUrl =
      "https://instagram-reel-api.onrender.com/?url=" + encodeURIComponent(url);

    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error("Gagal menghubungi provider Instagram.");
    }

    const json = await response.json();

    if (!json.download_link) {
      throw new Error(
        json.message ||
          "Provider tidak mengembalikan link video yang valid."
      );
    }

    const downloadUrl = json.download_link;

    return res.status(200).json({
      success: true,
      downloadUrl,
    });
  } catch (err) {
    console.error("IG provider error:", err);
    return res.status(500).json({
      success: false,
      message:
        err.message ||
        "Server error IGdownnder, atau provider lagi bermasalah. Coba lagi nanti.",
    });
  }
}
