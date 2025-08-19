"use client"

import { useState, useEffect, useRef } from "react"
import axios from "axios"

export default function PromotionalCard() {
  const [banners, setBanners] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [loading, setLoading] = useState(true)
  const [imageLoading, setImageLoading] = useState({})
  const intervalRef = useRef(null)

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const { data } = await axios.get("https://689dd239ce755fe6978a1fbc.mockapi.io/api/v1/promotions")
        setBanners(
          data.length
            ? data.map((p) => ({
                id: p.id,
                title: p.title || "Buy one get one FREE",
                subtitle: p.description || "Limited time offer",
                image: p.image,
                alt: p.alt || p.title || "Promotional banner",
                link: p.link || p.url,
              }))
            : [
                {
                  id: 1,
                  title: "Buy one get one FREE",
                  subtitle: "Limited time offer",
                  image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400",
                  alt: "Coffee promotion",
                  link: null,
                },
              ],
        )
      } catch {
        setBanners([
          {
            id: 1,
            title: "Buy one get one FREE",
            subtitle: "Limited time offer",
            image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400",
            alt: "Coffee promotion",
            link: null,
          },
        ])
      }
      setLoading(false)
    }
    fetchBanners()
  }, [])

  useEffect(() => {
    if (banners.length > 1) {
      intervalRef.current = setInterval(() => setCurrentIndex((prev) => (prev + 1) % banners.length), 30000)
      return () => clearInterval(intervalRef.current)
    }
  }, [banners.length])

  const handleImage = (bannerId, type) => setImageLoading((prev) => ({ ...prev, [bannerId]: type === "start" }))

  if (loading)
    return (
      <div
        style={{
          width: "100%",
          height: "160px",
          background: "#f3f4f6",
          borderRadius: "16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: "32px",
            height: "32px",
            border: "3px solid #e5e7eb",
            borderTop: "3px solid #D97706",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
          }}
        ></div>
        <style jsx>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    )

  const banner = banners[currentIndex]

  return (
    <div
      className={`promo-banner ${banner.link ? "clickable" : ""}`}
      onClick={() => banner.link && window.open(banner.link, "_blank", "noopener,noreferrer")}
    >
      <div
        className="banner-bg"
        style={{
          backgroundImage: `url(${banner.image || "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400"})`,
        }}
      />

      <div className="banner-content">
        <div className="text-section">
          <div className="promo-label">Promo</div>
          <h2 className="promo-title">{banner.title}</h2>
          <p className="promo-subtitle">{banner.subtitle}</p>
        </div>

        <div className="coffee-image">
          {imageLoading[banner.id] && <div className="image-skeleton"></div>}
          <img
            src={banner.image || "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400"}
            alt={banner.alt}
            onLoad={() => handleImage(banner.id, "load")}
            onLoadStart={() => handleImage(banner.id, "start")}
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400"
              handleImage(banner.id, "load")
            }}
            style={{ display: imageLoading[banner.id] ? "none" : "block" }}
          />
        </div>
      </div>

      <style jsx>{`
        .promo-banner { position: relative; width: 100%; height: 160px; border-radius: 16px; overflow: hidden; box-shadow: 0 8px 20px rgba(0,0,0,0.15); background: linear-gradient(135deg, #8B4513 0%, #A0522D 30%, #CD853F 70%, #DEB887 100%); transition: transform 0.2s ease; }
        .promo-banner.clickable { cursor: pointer; }
        .promo-banner.clickable:hover { transform: translateY(-2px); box-shadow: 0 12px 24px rgba(0,0,0,0.2); }
        .banner-bg { position: absolute; top: 0; right: 0; width: 60%; height: 100%; background-size: cover; background-position: center; opacity: 0.3; }
        .banner-content { display: flex; align-items: center; padding: 20px; height: 100%; position: relative; z-index: 2; color: white; }
        .text-section { flex: 1; }
        .promo-label { background: #ef4444; padding: 6px 16px; border-radius: 20px; font-size: 13px; font-weight: bold; margin-bottom: 12px; width: fit-content; box-shadow: 0 4px 12px rgba(239,68,68,0.4); }
        .promo-title { font-size: 24px; font-weight: 900; margin-bottom: 6px; line-height: 1.1; letter-spacing: 2px; word-spacing: 6px; text-shadow: 0 3px 6px rgba(0,0,0,0.4); }
        .promo-subtitle { color: rgba(255,255,255,0.95); font-size: 14px; letter-spacing: 1px; text-shadow: 0 2px 4px rgba(0,0,0,0.3); }
        .coffee-image { position: relative; width: 100px; height: 100px; border-radius: 50%; overflow: hidden; margin-left: 16px; border: 3px solid rgba(255,255,255,0.2); }
        .coffee-image img { width: 100%; height: 100%; object-fit: cover; }
        .image-skeleton { position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%); background-size: 200% 100%; animation: shimmer 1.5s infinite; }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        @media (max-width: 768px) { .promo-banner { height: 140px; } .promo-title { font-size: 20px; } .coffee-image { width: 80px; height: 80px; } .banner-content { padding: 16px; } }
        @media (max-width: 480px) { .promo-banner { height: 120px; } .promo-title { font-size: 18px; } .coffee-image { width: 70px; height: 70px; } .banner-content { padding: 12px; } }
      `}</style>
    </div>
  )
}
