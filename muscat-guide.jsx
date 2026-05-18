import { useState, useMemo } from "react"
import { Search, MapPin, Star, Clock, X, Navigation, ChevronRight, Phone, Info } from "lucide-react"

const CATEGORIES = [
  { id: "all", label: "All Places", color: "#1A1A2E" },
  { id: "landmark", label: "Landmarks", color: "#C8860A" },
  { id: "museum", label: "Museums", color: "#6B4FA0" },
  { id: "nature", label: "Beaches & Parks", color: "#1A8C5B" },
  { id: "dining", label: "Dining & Souqs", color: "#C0392B" },
  { id: "shopping", label: "Shopping", color: "#2471A3" },
]

const ATTRACTIONS = [
  {
    id: 1,
    name: "Sultan Qaboos Grand Mosque",
    category: "landmark",
    rating: 4.8,
    ratingCount: 16073,
    lat: 23.5838077, lng: 58.38866869999999,
    hours: "Mon–Sat: 8:00 AM – 11:00 AM (visitors)",
    address: "Sultan Qaboos Rd, Muscat",
    admission: "Free",
    phone: "+968 24 505170",
    description: "One of the world's most magnificent mosques and Oman's most iconic landmark. Features the world's second-largest handwoven Persian carpet, a stunning 14-tonne chandelier, and impeccably maintained marble gardens.",
    tips: "Dress modestly — women must cover hair and wear loose clothing. Visit early morning on weekdays to avoid crowds. Non-Muslim visitors are not admitted during prayer times.",
    emoji: "🕌",
    placeId: "ChIJLbC42cX_kT4R2eXXgD5ful8",
  },
  {
    id: 2,
    name: "Al Alam Palace",
    category: "landmark",
    rating: 4.6,
    ratingCount: 6642,
    lat: 23.615908599999997, lng: 58.5946997,
    hours: "Open 24 hours (exterior only)",
    address: "Old Muscat, Muscat",
    admission: "Free (exterior viewing)",
    phone: "+968 25 886865",
    description: "The ceremonial palace of the Sultan of Oman, flanked by two historic Portuguese forts. The vivid blue-and-gold façade is one of the most photographed sights in Muscat, set against a stunning mountain and waterfront backdrop.",
    tips: "Entry inside is not permitted. Visit at sunset for the best photos. Pair with a walk to the nearby National Museum just a few minutes away.",
    emoji: "🏰",
    placeId: "ChIJcQtizAD3kT4R4xlzhbA9Rxs",
  },
  {
    id: 3,
    name: "Mutrah Corniche",
    category: "landmark",
    rating: 4.6,
    ratingCount: 5476,
    lat: 23.6203865, lng: 58.56627119999999,
    hours: "Open 24 hours",
    address: "Al Bahri Rd, Muttrah, Muscat",
    admission: "Free",
    phone: null,
    description: "A breathtaking waterfront promenade stretching along a natural harbour, framed by dramatic mountains. Perfect for sunset strolls with views of traditional dhow boats, fishing vessels, and the historic port area.",
    tips: "Visit at sunset for the golden-hour views. The Mutrah Souq is steps away. Early mornings are peaceful for a quiet walk before the heat sets in.",
    emoji: "🌊",
    placeId: "ChIJZ4CoK4_3kT4REu6b3dz8dXM",
  },
  {
    id: 4,
    name: "Mutrah Fort",
    category: "landmark",
    rating: 4.5,
    ratingCount: 4215,
    lat: 23.6205066, lng: 58.567088999999996,
    hours: "Daily: 8:00 AM – 11:00 PM",
    address: "Al Bahri Rd, Muttrah, Muscat",
    admission: "Paid entry",
    phone: null,
    description: "A centuries-old hilltop fort guarding Muscat's natural harbour. The panoramic views from the top over Mutrah Corniche, the port, and surrounding mountains are absolutely spectacular. A cozy café sits inside the fort.",
    tips: "Go at sunset for the most stunning views. Bring water — there are lots of stairs. The café at the top serves great coffee. Wear comfortable shoes.",
    emoji: "🏯",
    placeId: "ChIJ90Xj6Zr3kT4RlHPkyC-fu_U",
  },
  {
    id: 5,
    name: "Muscat Viewpoint",
    category: "landmark",
    rating: 4.4,
    ratingCount: 513,
    lat: 23.5622056, lng: 58.429689800000006,
    hours: "Open 24 hours",
    address: "Muscat, Oman",
    admission: "Free",
    phone: null,
    description: "A scenic hilltop viewpoint offering a sweeping panorama of Muscat — the sea, mountains, and city lights. Especially magical at night when the incense burner monument glows gold and the city sparkles below.",
    tips: "Best visited 30 minutes after sunset for the night view. Parking can be tight — arrive early or take a taxi. Drive carefully on the steep road.",
    emoji: "🌄",
    placeId: "ChIJLXNN__j_kT4Rca7sNddVFhs",
  },
  {
    id: 6,
    name: "National Museum of Oman",
    category: "museum",
    rating: 4.6,
    ratingCount: 4360,
    lat: 23.6116015, lng: 58.593728299999995,
    hours: "Mon–Thu, Sat–Sun: 10:00 AM – 5:00 PM | Fri: 1:30 PM – 5:00 PM",
    address: "Al Saidiya St (opposite Al Alam Palace), Muscat",
    admission: "Paid (free for students)",
    phone: "+968 22 081500",
    description: "Oman's premier museum presenting the nation's rich history and cultural identity across 14 galleries — from ancient maritime trade routes to Islamic heritage, geology, and traditional arts. Interactive and immersive.",
    tips: "Plan 1.5–2 hours. Free parking outside. Conveniently located opposite Al Alam Palace for an easy combined visit. Interactive displays make it great for families.",
    emoji: "🏛️",
    placeId: "ChIJM03GGgT3kT4Rkzu2FK_FIGE",
  },
  {
    id: 7,
    name: "Bait Al Zubair Museum",
    category: "museum",
    rating: 4.4,
    ratingCount: 2344,
    lat: 23.614449399999998, lng: 58.5895654,
    hours: "Mon–Thu, Sat–Sun: 9:00 AM – 5:00 PM | Fri: Closed",
    address: "Old Muscat, Muscat",
    admission: "Paid",
    phone: "+968 22 084700",
    description: "A beautifully curated private museum in Old Muscat showcasing Omani heritage through traditional costumes, weapons, silver jewellery, ancient maps, and fascinating ethnographic displays. Set around a lovely garden with a café.",
    tips: "A hidden gem — less crowded than the National Museum but equally rewarding. The onsite café serves Omani kawa (coffee) with dates. Great for an unhurried cultural afternoon.",
    emoji: "🏺",
    placeId: "ChIJn2P_ywf3kT4Rwr9KaEsM1Ew",
  },
  {
    id: 8,
    name: "Oil & Gas Exhibition Centre",
    category: "museum",
    rating: 4.6,
    ratingCount: 138,
    lat: 23.6250538, lng: 58.508819900000006,
    hours: "Sun–Thu: 8:00 AM – 3:00 PM | Fri–Sat: Closed",
    address: "Muscat, Oman",
    admission: "Free",
    phone: "+968 24 677834",
    description: "An engaging, interactive museum run by PDO exploring Oman's oil and gas industry — from exploration and drilling to refining and production. Models, videos, and hands-on displays make it accessible for all ages.",
    tips: "Completely free and great for families. Advance reservation recommended. A surprisingly fascinating visit even if you have no background in petroleum engineering.",
    emoji: "⚙️",
    placeId: "ChIJn2kaAWL4kT4R-odQ089Avx8",
  },
  {
    id: 9,
    name: "Bayt al Greiza",
    category: "museum",
    rating: 4.6,
    ratingCount: 31,
    lat: 23.6164347, lng: 58.5926695,
    hours: "Mon–Thu, Sat–Sun: 10:00 AM – 5:00 PM | Fri: 1:30 PM – 5:00 PM",
    address: "Old Muscat, Bab Al Muthaib St",
    admission: "Paid",
    phone: "+968 22 081500",
    description: "A stunning heritage house in Old Muscat featuring royal antiques, fine artworks (including a Picasso), and beautiful historic architecture. Showcases Sultan Qaboos's relationship with art and interior design.",
    tips: "Currently in soft launch — only select rooms are open. Ask the knowledgeable guides about the history. Located in beautiful Old Muscat, easy to combine with Al Alam Palace.",
    emoji: "🖼️",
    placeId: "ChIJIcz7ByH3kT4R9HSLjdHLV5E",
  },
  {
    id: 10,
    name: "Qurum Beach Walk",
    category: "nature",
    rating: 4.6,
    ratingCount: 463,
    lat: 23.6150388, lng: 58.45853760000001,
    hours: "Open 24 hours",
    address: "Qurum, Muscat",
    admission: "Free",
    phone: null,
    description: "A beautiful beachfront promenade lined with cafés, restaurants, and palm trees. One of Muscat's most popular spots for evening strolls, sunset watching, and beach football. The sound of the waves adds to the tranquil atmosphere.",
    tips: "Park near the Qurum Playground for easy access. Best in the evening when the breeze picks up. Cafés along the walk are perfect for a drink after your stroll.",
    emoji: "🌴",
    placeId: "ChIJM1qNoxT_kT4R3vKrhrGDLXQ",
  },
  {
    id: 11,
    name: "Ghubrah Beach Park",
    category: "nature",
    rating: 4.3,
    ratingCount: 7378,
    lat: 23.6032323, lng: 58.405308899999994,
    hours: "Open 24 hours",
    address: "Al Ghubrah, Muscat",
    admission: "Free",
    phone: null,
    description: "A popular family beach park with a lush grass lawn, children's play equipment, and a clean stretch of Arabian Sea beach. A classic Muscat weekend destination with a relaxed, community vibe.",
    tips: "More peaceful on weekday mornings. Bring a tarp and picnic. The sunset view here is lovely. There's convenient car parking right next to the beach.",
    emoji: "🏖️",
    placeId: "ChIJhwJvtZv_kT4Rhhepsjulj2w",
  },
  {
    id: 12,
    name: "Athaiba Beach Park",
    category: "nature",
    rating: 4.3,
    ratingCount: 3630,
    lat: 23.604722199999998, lng: 58.3505556,
    hours: "Open 24 hours",
    address: "Al Azaiba, Muscat",
    admission: "Free (water sports charged separately)",
    phone: "+968 9668 2584",
    description: "One of Muscat's cleanest and most spacious beach parks with shaded trees, jogging paths, children's playgrounds, and safe swimming conditions. Water sports like jet skiing are also available nearby.",
    tips: "Safe for swimming with a gradual sandy seabed. Water sports prices double on weekends. Walk along the coast to find Café Farah for a drink at the water's edge.",
    emoji: "🌊",
    placeId: "ChIJsTJUmAoAjj4R_h_PiivqALM",
  },
  {
    id: 13,
    name: "Ghubrah Lake Park",
    category: "nature",
    rating: 4.3,
    ratingCount: 2819,
    lat: 23.6009739, lng: 58.401806900000004,
    hours: "Open 24 hours",
    address: "Al Ghubrah, Muscat",
    admission: "Free",
    phone: null,
    description: "A serene lakeside park offering calm waters, beautiful sunset reflections, and peaceful seating areas. Connects to Ghubrah Beach at the far end, making it a lovely combined walking route.",
    tips: "Visit at sunset when the light reflects beautifully off the water. Bring a picnic. Walk the full trail to reach the beach for a double dose of nature.",
    emoji: "🌅",
    placeId: "ChIJVVCZy5b_kT4RV3M9eMH5pew",
  },
  {
    id: 14,
    name: "Al Mouj Beach Park",
    category: "nature",
    rating: 4.5,
    ratingCount: 666,
    lat: 23.6251478, lng: 58.27424,
    hours: "Daily: 5:00 AM – 11:00 PM",
    address: "Al Mouj, Muscat (near airport)",
    admission: "Free (community access)",
    phone: "+968 24 534400",
    description: "A beautifully maintained beachfront park within the luxurious Al Mouj marina community. Features volleyball courts, swings, lush greenery, and a stunning private beach feel. Close to the airport and Seeb area.",
    tips: "Located in Al Mouj residential community near the airport. The marina area has great restaurants and shops nearby. Very clean and less crowded than public beaches.",
    emoji: "⛵",
    placeId: "ChIJHZpw49P9jT4RveURSnD6vTs",
  },
  {
    id: 15,
    name: "Mutrah Souq",
    category: "dining",
    rating: 4.4,
    ratingCount: 29585,
    lat: 23.6204018, lng: 58.56449999999999,
    hours: "Mon–Thu, Sat–Sun: 9:00 AM – 11:00 PM | Fri: 4:00 PM – 10:00 PM",
    address: "Mutrah Corniche, Muscat",
    admission: "Free",
    phone: "+968 9827 7478",
    description: "One of the oldest and most atmospheric traditional souqs in the Arab world. Winding alleyways filled with the scent of frankincense, spices, and oud perfumes, offering silver jewellery, handicrafts, antiques, and Omani souvenirs.",
    tips: "Haggling is expected and part of the experience. Explore the back alleys for better prices. Visit the shops behind the main lane for more authentic finds. Closed Friday afternoons.",
    emoji: "🛒",
    placeId: "ChIJL7iog4X3kT4RwF2LPI3S6hQ",
  },
  {
    id: 16,
    name: "Bait Al Luban Restaurant",
    category: "dining",
    rating: 4.3,
    ratingCount: 3263,
    lat: 23.624616099999997, lng: 58.5612945,
    hours: "Daily: 12:00 PM – 11:00 PM",
    address: "Mutrah Corniche, Muscat 130",
    admission: "Restaurant (moderate pricing)",
    phone: "+968 24 711842",
    description: "The definitive Omani dining experience — set in a 150-year-old heritage building on Mutrah Corniche with a breathtaking balcony overlooking the sea and harbour. Specialises in authentic Omani shuwa, makboos, and traditional stews.",
    tips: "Reserve a balcony table in advance for the view. Must-try: Omani Shuwa (slow-cooked lamb). For adventurous eaters, try the Awal (traditional dried shark). Arrive early for dinner.",
    emoji: "🍽️",
    placeId: "ChIJh_rzw473kT4RdQEPuQTY0zo",
  },
  {
    id: 17,
    name: "Dukanah Cafe",
    category: "dining",
    rating: 4.2,
    ratingCount: 2057,
    lat: 23.580451699999998, lng: 58.399246299999994,
    hours: "Daily: 7:00 AM – 11:00 PM",
    address: "Muscat, Oman",
    admission: "Café (moderate pricing)",
    phone: "+968 9900 0204",
    description: "An authentically designed café inspired by traditional Omani homes, offering a rich Omani breakfast experience with cooked chickpeas, omelette, beans, lentils, cheese in olive oil, and local breads alongside Arabic coffee.",
    tips: "A single Omani breakfast set is enough for two people. The décor is stunning — great for photos. Come for breakfast rather than lunch for the best experience.",
    emoji: "☕",
    placeId: "ChIJocFnx7b_kT4Rf7ydQRNhz7c",
  },
  {
    id: 18,
    name: "Thy Yard",
    category: "dining",
    rating: 4.7,
    ratingCount: 1316,
    lat: 23.5563242, lng: 58.400748199999995,
    hours: "Daily: 7:00 AM – 2:00 AM",
    address: "Bousher, Muscat",
    admission: "Food court (varied pricing)",
    phone: "+968 9431 3182",
    description: "Muscat's most beloved open-air food yard with diverse culinary options including American BBQ, Iranian cuisine, and Middle Eastern grills. Great ambience, live music, cabinet games, and a buzzing social atmosphere.",
    tips: "Popular with locals — go early on weekends to get a spot. The Mmari Smoke House brisket comes highly recommended. Open very late for night owls.",
    emoji: "🍖",
    placeId: "ChIJN3EW5BL_kT4RcEe7HDkQyXk",
  },
  {
    id: 19,
    name: "Oman Avenues Mall",
    category: "shopping",
    rating: 4.5,
    ratingCount: 24971,
    lat: 23.5899204, lng: 58.4114216,
    hours: "Mon–Wed, Sun: 10:00 AM – 10:00 PM | Thu–Sat: 10:00 AM – 11:00 PM",
    address: "Sultan Qaboos St, Muscat",
    admission: "Free (shopping mall)",
    phone: "+968 22 005400",
    description: "One of Muscat's largest and most popular shopping destinations, home to major anchors including IKEA, Lulu Hypermarket, a wide range of international brands, extensive dining options, and family entertainment.",
    tips: "Parking is ample but gets crowded on weekends — go early. Great for a full day out with the family. Connects seamlessly with Muscat Grand Mall next door.",
    emoji: "🛍️",
    placeId: "ChIJ6bhSMKT_kT4RruG3I9MBaJM",
  },
  {
    id: 20,
    name: "City Centre Muscat",
    category: "shopping",
    rating: 4.5,
    ratingCount: 19929,
    lat: 23.5996602, lng: 58.2488221,
    hours: "Mon–Fri: 10:00 AM – 10:00 PM | Sat–Sun: 10:00 AM – 12:00 AM",
    address: "Al Seeb, Muscat",
    admission: "Free (shopping mall)",
    phone: "+968 800 78786",
    description: "A premier mall with over 200 international and local brands, a massive Carrefour hypermarket, 36-option food court, Magic Planet entertainment, VOX Cinemas, and a state-of-the-art family entertainment hub.",
    tips: "Closest major mall to the airport — perfect for last-minute shopping. VOX Cinema is excellent. The food court variety is impressive. Opens later on weekends.",
    emoji: "🏬",
    placeId: "ChIJI76BOpf9jT4RBTyg1Qg1Ano",
  },
  {
    id: 21,
    name: "Muscat Grand Mall",
    category: "shopping",
    rating: 4.3,
    ratingCount: 15940,
    lat: 23.5896598, lng: 58.4125277,
    hours: "Mon–Wed, Sun: 10:00 AM – 10:00 PM | Thu–Sat: 10:00 AM – 11:00 PM",
    address: "Dauhat Al Adab St, Muscat 113",
    admission: "Free (shopping mall)",
    phone: "+968 22 000000",
    description: "A clean, modern, and well-organised mall in central Muscat offering fashion, electronics, beauty, a play area for children, and numerous dining and coffee options. A comfortable and reliable shopping destination.",
    tips: "Less crowded than Avenues Mall but shares a parking area. Good selection of perfume and cosmetic shops. Great for a relaxed shopping trip without overwhelming crowds.",
    emoji: "🏪",
    placeId: "ChIJhwb7DKb_kT4Rl-UA5JqKhio",
  },
]

const CAT_COLORS = {
  landmark: { bg: "#FEF3C7", text: "#92400E", dot: "#F59E0B" },
  museum: { bg: "#EDE9FE", text: "#5B21B6", dot: "#7C3AED" },
  nature: { bg: "#D1FAE5", text: "#065F46", dot: "#059669" },
  dining: { bg: "#FEE2E2", text: "#991B1B", dot: "#DC2626" },
  shopping: { bg: "#DBEAFE", text: "#1E40AF", dot: "#2563EB" },
}

const CAT_LABELS = {
  landmark: "Landmark",
  museum: "Museum",
  nature: "Nature",
  dining: "Dining & Market",
  shopping: "Shopping",
}

function StarRating({ rating }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
      {[1, 2, 3, 4, 5].map(i => (
        <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill={i <= Math.round(rating) ? "#F59E0B" : "none"} stroke={i <= Math.round(rating) ? "#F59E0B" : "#D1D5DB"} strokeWidth="1.5">
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
    </div>
  )
}

function Badge({ category }) {
  const c = CAT_COLORS[category]
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, background: c.bg, color: c.text, borderRadius: 99, padding: "3px 10px", fontSize: 11, fontWeight: 600, letterSpacing: 0.3 }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: c.dot, display: "inline-block" }} />
      {CAT_LABELS[category]}
    </span>
  )
}

function AttractionCard({ place, onClick }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onClick={() => onClick(place)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#fff",
        borderRadius: 16,
        border: hovered ? "1.5px solid #C8860A" : "1.5px solid #E5E7EB",
        cursor: "pointer",
        transition: "all 0.2s ease",
        transform: hovered ? "translateY(-3px)" : "none",
        boxShadow: hovered ? "0 8px 24px rgba(200,134,10,0.13)" : "0 1px 4px rgba(0,0,0,0.05)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ background: CAT_COLORS[place.category].bg, padding: "22px 20px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 38 }}>{place.emoji}</span>
        <Badge category={place.category} />
      </div>
      <div style={{ padding: "16px 18px 18px", flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
        <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#111827", lineHeight: 1.35, fontFamily: "Georgia, serif" }}>{place.name}</h3>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <StarRating rating={place.rating} />
          <span style={{ fontSize: 13, fontWeight: 700, color: "#92400E" }}>{place.rating}</span>
          <span style={{ fontSize: 12, color: "#9CA3AF" }}>({place.ratingCount.toLocaleString()})</span>
        </div>
        <p style={{ margin: 0, fontSize: 13, color: "#6B7280", lineHeight: 1.55, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
          {place.description}
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: "auto", paddingTop: 4 }}>
          <Clock size={12} color="#9CA3AF" />
          <span style={{ fontSize: 11.5, color: "#9CA3AF", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{place.hours}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 6, borderTop: "1px solid #F3F4F6" }}>
          <span style={{ fontSize: 12, color: "#374151", fontWeight: 500 }}>Admission: {place.admission}</span>
          <ChevronRight size={15} color="#C8860A" />
        </div>
      </div>
    </div>
  )
}

function DetailPanel({ place, onClose }) {
  if (!place) return null
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(17,24,39,0.55)", zIndex: 999,
      display: "flex", alignItems: "flex-end", justifyContent: "flex-end",
    }} onClick={onClose}>
      <div style={{
        background: "#FAFAF7", width: "min(440px, 100vw)", height: "100vh",
        overflowY: "auto", boxShadow: "-8px 0 40px rgba(0,0,0,0.15)",
        display: "flex", flexDirection: "column",
      }} onClick={e => e.stopPropagation()}>
        <div style={{ background: CAT_COLORS[place.category].bg, padding: "28px 24px 20px", position: "relative" }}>
          <button onClick={onClose} style={{
            position: "absolute", top: 16, right: 16, background: "rgba(255,255,255,0.8)",
            border: "none", borderRadius: "50%", width: 36, height: 36, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <X size={18} color="#374151" />
          </button>
          <div style={{ fontSize: 52, marginBottom: 10 }}>{place.emoji}</div>
          <Badge category={place.category} />
          <h2 style={{ margin: "10px 0 6px", fontSize: 22, fontWeight: 800, color: "#111827", fontFamily: "Georgia, serif", lineHeight: 1.3 }}>{place.name}</h2>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <StarRating rating={place.rating} />
            <span style={{ fontWeight: 700, color: "#92400E" }}>{place.rating}</span>
            <span style={{ fontSize: 13, color: "#6B7280" }}>· {place.ratingCount.toLocaleString()} reviews</span>
          </div>
        </div>

        <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ background: "#fff", borderRadius: 12, padding: "16px", border: "1px solid #E5E7EB" }}>
            <h4 style={{ margin: "0 0 8px", fontSize: 12, textTransform: "uppercase", letterSpacing: 1, color: "#9CA3AF", fontWeight: 700 }}>About</h4>
            <p style={{ margin: 0, fontSize: 14, color: "#374151", lineHeight: 1.7 }}>{place.description}</p>
          </div>

          <div style={{ background: "#fff", borderRadius: 12, padding: "16px", border: "1px solid #E5E7EB" }}>
            <h4 style={{ margin: "0 0 12px", fontSize: 12, textTransform: "uppercase", letterSpacing: 1, color: "#9CA3AF", fontWeight: 700 }}>Visitor Info</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { icon: <Clock size={15} color="#C8860A" />, label: "Hours", value: place.hours },
                { icon: <MapPin size={15} color="#C8860A" />, label: "Address", value: place.address },
                { icon: <Info size={15} color="#C8860A" />, label: "Admission", value: place.admission },
                ...(place.phone ? [{ icon: <Phone size={15} color="#C8860A" />, label: "Phone", value: place.phone }] : []),
              ].map((row, i) => (
                <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <div style={{ marginTop: 2, flexShrink: 0 }}>{row.icon}</div>
                  <div>
                    <div style={{ fontSize: 11, color: "#9CA3AF", fontWeight: 600, marginBottom: 1 }}>{row.label}</div>
                    <div style={{ fontSize: 13.5, color: "#374151" }}>{row.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: "#FFFBEB", borderRadius: 12, padding: "16px", border: "1px solid #FDE68A" }}>
            <h4 style={{ margin: "0 0 8px", fontSize: 12, textTransform: "uppercase", letterSpacing: 1, color: "#92400E", fontWeight: 700 }}>💡 Insider Tips</h4>
            <p style={{ margin: 0, fontSize: 13.5, color: "#78350F", lineHeight: 1.65 }}>{place.tips}</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" style={{
              display: "flex", alignItems: "center", justifyContent: "center", gap: 7,
              background: "#1A1A2E", color: "#fff", borderRadius: 10, padding: "12px 16px",
              textDecoration: "none", fontWeight: 600, fontSize: 14, transition: "opacity 0.15s",
            }}>
              <MapPin size={16} /> View on Map
            </a>
            <a href={directionsUrl} target="_blank" rel="noopener noreferrer" style={{
              display: "flex", alignItems: "center", justifyContent: "center", gap: 7,
              background: "#C8860A", color: "#fff", borderRadius: 10, padding: "12px 16px",
              textDecoration: "none", fontWeight: 600, fontSize: 14, transition: "opacity 0.15s",
            }}>
              <Navigation size={16} /> Directions
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function MuscatGuide() {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("all")
  const [selected, setSelected] = useState(null)

  const filtered = useMemo(() => {
    return ATTRACTIONS.filter(a => {
      const matchCat = category === "all" || a.category === category
      const q = search.toLowerCase()
      const matchSearch = !q || a.name.toLowerCase().includes(q) || a.description.toLowerCase().includes(q)
      return matchCat && matchSearch
    })
  }, [search, category])

  const stats = useMemo(() => ({
    landmarks: ATTRACTIONS.filter(a => a.category === "landmark").length,
    museums: ATTRACTIONS.filter(a => a.category === "museum").length,
    nature: ATTRACTIONS.filter(a => a.category === "nature").length,
    dining: ATTRACTIONS.filter(a => a.category === "dining").length,
    shopping: ATTRACTIONS.filter(a => a.category === "shopping").length,
  }), [])

  return (
    <div style={{ minHeight: "100vh", background: "#F9F7F4", fontFamily: "'Segoe UI', sans-serif" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1A1A2E 0%, #16213E 50%, #0F3460 100%)", padding: "36px 28px 28px", color: "#fff" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <span style={{ fontSize: 32 }}>🇴🇲</span>
            <div>
              <div style={{ fontSize: 11, letterSpacing: 2.5, color: "#C8860A", fontWeight: 700, textTransform: "uppercase", marginBottom: 2 }}>Sultanate of Oman</div>
              <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800, fontFamily: "Georgia, serif", letterSpacing: -0.5 }}>Muscat City Guide</h1>
            </div>
          </div>
          <p style={{ margin: "8px 0 24px", color: "#9CA3AF", fontSize: 14, lineHeight: 1.6, maxWidth: 540 }}>
            Discover the jewel of Arabia — {ATTRACTIONS.length} curated attractions from ancient forts and grand mosques to pristine beaches and authentic souqs.
          </p>
          {/* Stats row */}
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
            {[
              { label: "Landmarks", count: stats.landmarks, emoji: "🏰" },
              { label: "Museums", count: stats.museums, emoji: "🏛️" },
              { label: "Beaches & Parks", count: stats.nature, emoji: "🌴" },
              { label: "Dining", count: stats.dining, emoji: "🍽️" },
              { label: "Shopping", count: stats.shopping, emoji: "🛍️" },
            ].map(s => (
              <div key={s.label} style={{ background: "rgba(255,255,255,0.08)", borderRadius: 10, padding: "8px 14px", display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 18 }}>{s.emoji}</span>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: "#F59E0B" }}>{s.count}</div>
                  <div style={{ fontSize: 11, color: "#9CA3AF" }}>{s.label}</div>
                </div>
              </div>
            ))}
          </div>
          {/* Search */}
          <div style={{ position: "relative", maxWidth: 480 }}>
            <Search size={17} color="#9CA3AF" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search attractions, beaches, museums..."
              style={{
                width: "100%", boxSizing: "border-box", background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.15)", borderRadius: 12, padding: "12px 16px 12px 42px",
                color: "#fff", fontSize: 14, outline: "none",
              }}
            />
          </div>
        </div>
      </div>

      {/* Category Filters */}
      <div style={{ background: "#fff", borderBottom: "1px solid #E5E7EB", padding: "0 28px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", gap: 4, overflowX: "auto", paddingBottom: 1 }}>
          {CATEGORIES.map(cat => {
            const active = category === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                style={{
                  background: "none", border: "none", cursor: "pointer", padding: "14px 16px",
                  fontSize: 13.5, fontWeight: active ? 700 : 500, whiteSpace: "nowrap",
                  color: active ? cat.color : "#6B7280",
                  borderBottom: active ? `2.5px solid ${cat.color}` : "2.5px solid transparent",
                  transition: "all 0.15s",
                }}
              >
                {cat.label}
                <span style={{
                  marginLeft: 7, background: active ? cat.color : "#F3F4F6",
                  color: active ? "#fff" : "#6B7280", borderRadius: 99, padding: "1px 7px", fontSize: 11, fontWeight: 700,
                }}>
                  {cat.id === "all" ? ATTRACTIONS.length : ATTRACTIONS.filter(a => a.category === cat.id).length}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Results count */}
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "18px 28px 10px" }}>
        <p style={{ margin: 0, fontSize: 13, color: "#9CA3AF" }}>
          Showing <strong style={{ color: "#374151" }}>{filtered.length}</strong> {filtered.length === 1 ? "place" : "places"}
          {search && <> matching "<strong style={{ color: "#374151" }}>{search}</strong>"</>}
          {category !== "all" && <> in <strong style={{ color: "#374151" }}>{CATEGORIES.find(c => c.id === category)?.label}</strong></>}
        </p>
      </div>

      {/* Grid */}
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 28px 60px" }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0", color: "#9CA3AF" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
            <p style={{ margin: 0, fontSize: 16 }}>No places found. Try a different search.</p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 18 }}>
            {filtered.map(place => (
              <AttractionCard key={place.id} place={place} onClick={setSelected} />
            ))}
          </div>
        )}
      </div>

      {/* Travel Tips Footer */}
      <div style={{ background: "#1A1A2E", color: "#fff", padding: "36px 28px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <h3 style={{ margin: "0 0 18px", fontSize: 17, fontFamily: "Georgia, serif", color: "#C8860A" }}>🌟 Essential Muscat Travel Tips</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>
            {[
              { icon: "🌡️", tip: "Best time to visit: October–March. Summers (May–Sept) can exceed 40°C." },
              { icon: "👗", tip: "Dress modestly in public — shoulders and knees covered. Especially at mosques." },
              { icon: "🤝", tip: "Omanis are exceptionally hospitable. Accept offers of kawa (coffee) and dates graciously." },
              { icon: "🚗", tip: "Renting a car is the easiest way to get around Muscat, which is a spread-out city." },
              { icon: "💰", tip: "Oman uses the Omani Rial (OMR). Credit cards widely accepted at hotels and malls." },
              { icon: "📸", tip: "Always ask permission before photographing people. Avoid photographing military sites." },
            ].map((t, i) => (
              <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span style={{ fontSize: 20, flexShrink: 0 }}>{t.icon}</span>
                <p style={{ margin: 0, fontSize: 13, color: "#9CA3AF", lineHeight: 1.6 }}>{t.tip}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detail Panel */}
      <DetailPanel place={selected} onClose={() => setSelected(null)} />
    </div>
  )
}
