import React, { useState } from "react";
import { Book, Heart, ArrowRight, BookOpen, MessageSquare, ChevronRight, User, Calendar, CheckSquare } from "lucide-react";
import { SACRED_BOOKS } from "../data/liturgicalData";
import { BibleBook, BibleVerse } from "../types";

export default function SacredTexts() {
  const [activeTab, setActiveTab] = useState<"bible" | "agpeya" | "community">("bible");
  const [selectedBookId, setSelectedBookId] = useState<string>("genesis");
  const [selectedVerse, setSelectedVerse] = useState<BibleVerse | null>(null);

  // Community Hub interactive state
  const [notices, setNotices] = useState([
    {
      id: 1,
      title: "Divine Liturgy of Saint Basil",
      date: "Sunday July 5, 8:00 AM",
      category: "Service",
      author: "Fr. Demetrius",
      body: "Join us as we celebrate the Divine Liturgy. Church doors open at 7:30 AM for Matins. Confessions available prior to the service by scheduling."
    },
    {
      id: 2,
      title: "Patristic Book Club: On the Incarnation",
      date: "Friday July 10, 7:00 PM",
      category: "Education",
      author: "Alexander Reader",
      body: "We are starting our reading of St. Athanasius' classic text. First session covers Chapters 1 through 3. Study materials are fully available offline on this portal."
    },
    {
      id: 3,
      title: "Parish Alms Drive & Food Distribution",
      date: "Saturday July 11, 9:00 AM",
      category: "Charity",
      author: "Helena Coordinator",
      body: "Volunteers needed to help pack and distribute groceries to local families in need in the parish neighborhood. Safe, private coordinate management."
    }
  ]);

  const [newNoticeTitle, setNewNoticeTitle] = useState("");
  const [newNoticeBody, setNewNoticeBody] = useState("");

  const handleAddNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoticeTitle || !newNoticeBody) return;
    const item = {
      id: Date.now(),
      title: newNoticeTitle,
      date: "Today, " + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      category: "Announcements",
      author: "Eparchy Administrator",
      body: newNoticeBody
    };
    setNotices([item, ...notices]);
    setNewNoticeTitle("");
    setNewNoticeBody("");
  };

  const selectedBook = SACRED_BOOKS.find(b => b.id === selectedBookId) || SACRED_BOOKS[0];

  return (
    <section id="sacred-texts-section" className="py-16 md:py-24 bg-white border-b border-eccl-border">
      <div className="max-w-[1200px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: Context Pitch and Sidebar navigation */}
        <div className="lg:col-span-4 space-y-8">
          <div className="space-y-4">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-stone-900 leading-tight">
              Sacred Texts <br />at Hand
            </h2>
            <p className="font-sans text-stone-600 text-sm md:text-base leading-relaxed">
              Switch between your primary spiritual resources with zero latency. Secure, offline-first access to tradition.
            </p>
          </div>

          {/* Nav List */}
          <div className="space-y-3">
            <button
              onClick={() => setActiveTab("bible")}
              className={`w-full flex items-center justify-between p-4 rounded text-left transition-all ${
                activeTab === "bible"
                  ? "bg-primary-crimson text-white font-semibold shadow-md"
                  : "bg-stone-50 hover:bg-stone-100 text-stone-700 border border-stone-200/60"
              }`}
            >
              <div className="flex items-center space-x-3">
                <Book className="w-5 h-5" />
                <span className="font-serif text-base">The Holy Bible</span>
              </div>
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setActiveTab("agpeya")}
              className={`w-full flex items-center justify-between p-4 rounded text-left transition-all ${
                activeTab === "agpeya"
                  ? "bg-primary-crimson text-white font-semibold shadow-md"
                  : "bg-stone-50 hover:bg-stone-100 text-stone-700 border border-stone-200/60"
              }`}
            >
              <div className="flex items-center space-x-3">
                <BookOpen className="w-5 h-5" />
                <span className="font-serif text-base">The Agpeya</span>
              </div>
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setActiveTab("community")}
              className={`w-full flex items-center justify-between p-4 rounded text-left transition-all ${
                activeTab === "community"
                  ? "bg-primary-crimson text-white font-semibold shadow-md"
                  : "bg-stone-50 hover:bg-stone-100 text-stone-700 border border-stone-200/60"
              }`}
            >
              <div className="flex items-center space-x-3">
                <MessageSquare className="w-5 h-5" />
                <span className="font-serif text-base">Community Hub</span>
              </div>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Column: Display Panel */}
        <div className="lg:col-span-8">
          
          {/* Active Reader Container */}
          <div className="bg-stone-50 rounded-lg border border-eccl-border shadow-md overflow-hidden min-h-[500px] flex flex-col justify-between">
            
            {/* 1. BIBLE READER STATE */}
            {activeTab === "bible" && (
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                <div className="space-y-6">
                  {/* Select Book bar */}
                  <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-stone-900">Cross-Translated Scriptures</h3>
                      <p className="text-xs text-stone-500 mt-0.5">Compare texts side-by-side with Patristic commentary overlays.</p>
                    </div>

                    <div className="flex items-center space-x-2">
                      <label htmlFor="bible-book-select" className="text-xs text-stone-500 font-medium">Book:</label>
                      <select
                        id="bible-book-select"
                        title="Select Scripture Book"
                        value={selectedBookId}
                        onChange={(e) => setSelectedBookId(e.target.value)}
                        className="bg-white border border-stone-300 rounded px-2.5 py-1.5 text-xs font-serif font-bold text-primary-dark focus:outline-none focus:ring-1 focus:ring-primary-crimson"
                      >
                        <option value="genesis">Genesis 1 (Creation)</option>
                        <option value="psalms">Psalm 23 (Good Shepherd)</option>
                        <option value="john">John 1 (The Logos)</option>
                      </select>
                    </div>
                  </div>

                  {/* Split column with candle cover OR active verses */}
                  {!selectedVerse ? (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                      <div className="md:col-span-7 space-y-4">
                        <span className="px-2 py-0.5 bg-primary-gold/10 text-gold-dark text-[10px] font-bold tracking-wider uppercase rounded">
                          READER FEATURE
                        </span>
                        <h4 className="font-serif text-xl font-bold text-stone-900">
                          Interactive Polyglot Study
                        </h4>
                        <p className="text-sm text-stone-600 leading-relaxed font-sans">
                          Compare the original Septuagint Greek, traditional Masoretic Hebrew, and standard English translations line-by-line. 
                        </p>
                        <div className="p-4 bg-white rounded border border-eccl-border space-y-2">
                          <p className="text-xs text-stone-400 font-bold uppercase tracking-wider font-mono">Sample verse: {selectedBook.name} 1:1</p>
                          <p className="font-serif text-sm text-primary-dark leading-normal select-all italic">&ldquo;{selectedBook.chapters[0].verses[0].english}&rdquo;</p>
                        </div>
                        <button
                          onClick={() => setSelectedVerse(selectedBook.chapters[0].verses[0])}
                          className="inline-flex items-center space-x-1.5 text-primary-crimson hover:text-primary-dark font-bold text-sm transition"
                        >
                          <span>Open Side-by-Side Verse Grid</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Hotlinked Candle Image - beautiful local generated asset */}
                      <div className="md:col-span-5 rounded overflow-hidden shadow-md border border-stone-200">
                        <img
                          src="/src/assets/images/liturgical_candle_1782777442612.jpg"
                          alt="Holy Book and Candle"
                          className="w-full h-48 md:h-64 object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                  ) : (
                    /* Active Verses list side-by-side */
                    <div className="space-y-6">
                      <div className="flex items-center justify-between text-xs border-b border-stone-100 pb-2">
                        <span className="font-mono text-stone-400 font-semibold uppercase">Polyglot Verses Matrix</span>
                        <button
                          onClick={() => setSelectedVerse(null)}
                          className="text-primary-crimson hover:text-primary-dark font-bold font-mono"
                        >
                          [Back to Cover Info]
                        </button>
                      </div>

                      <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                        {selectedBook.chapters[0].verses.map((v) => {
                          const isCurrent = selectedVerse.verseNum === v.verseNum;
                          return (
                            <div
                              key={v.verseNum}
                              onClick={() => setSelectedVerse(v)}
                              className={`p-4 rounded-lg border transition-all cursor-pointer ${
                                isCurrent
                                  ? "bg-white border-primary-gold ring-1 ring-primary-gold/20"
                                  : "bg-white border-stone-200 hover:border-primary-crimson/20"
                              }`}
                            >
                              <div className="flex items-start space-x-3">
                                <span className="font-mono text-xs font-bold bg-primary-crimson/10 text-primary-crimson px-2 py-0.5 rounded">
                                  V {v.verseNum}
                                </span>
                                <div className="space-y-3 flex-1 text-xs md:text-sm">
                                  {/* Septuagint */}
                                  <div>
                                    <span className="block text-[9px] font-bold text-stone-400 uppercase tracking-widest font-mono mb-0.5">Septuagint (Ancient Greek)</span>
                                    <p className="font-serif text-stone-900 leading-normal italic text-right md:text-left select-all">{v.septuagint}</p>
                                  </div>
                                  {/* Masoretic */}
                                  <div>
                                    <span className="block text-[9px] font-bold text-stone-400 uppercase tracking-widest font-mono mb-0.5">Masoretic (Hebrew)</span>
                                    <p className="font-serif text-stone-900 leading-normal text-right select-all" dir="rtl">{v.masoretic}</p>
                                  </div>
                                  {/* English */}
                                  <div>
                                    <span className="block text-[9px] font-bold text-stone-400 uppercase tracking-widest font-mono mb-0.5">English translation</span>
                                    <p className="font-sans text-stone-800 leading-normal font-medium select-all">{v.english}</p>
                                  </div>
                                </div>
                              </div>

                              {/* Patristic Commentary Preview */}
                              <div className="mt-3 pt-3 border-t border-stone-100/80 flex items-center justify-between text-xs">
                                <span className="text-primary-crimson font-serif font-bold italic">
                                  Commentary by {v.commentaryAuthor}
                                </span>
                                <span className="text-[11px] text-stone-400 font-mono">Click to read full analysis</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Display Commentary Popup Overlay Inline */}
                      <div className="p-4 bg-primary-crimson/5 rounded-lg border border-primary-crimson/10 space-y-1.5">
                        <span className="block text-[9px] font-bold text-primary-crimson uppercase tracking-widest font-mono">
                          PATRISTIC OVERLAY: {selectedVerse.commentaryAuthor}
                        </span>
                        <h5 className="font-serif font-bold text-sm text-stone-900">
                          On verse {selectedVerse.verseNum} &mdash; Theological Reflection
                        </h5>
                        <p className="text-xs text-stone-700 leading-relaxed font-sans select-all">
                          &ldquo;{selectedVerse.commentaryText}&rdquo;
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 2. AGPEYA READER STATE */}
            {activeTab === "agpeya" && (
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-stone-900">The Agpeya Liturgical Book</h3>
                  <p className="text-xs text-stone-500 mt-0.5">Full index of standard diurnal and nocturnal prayer cycles of the Orthodox Tradition.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-white rounded border border-eccl-border hover:border-primary-crimson transition-all cursor-pointer">
                    <h4 className="font-serif text-base font-bold text-primary-crimson">1. Prime (6 AM)</h4>
                    <p className="text-xs text-stone-500 font-medium mt-1">Commemorates the Resurrection and the dawn. Features Psalm 1, 23, 24, John 1:1-17.</p>
                  </div>
                  <div className="p-4 bg-white rounded border border-eccl-border hover:border-primary-crimson transition-all cursor-pointer">
                    <h4 className="font-serif text-base font-bold text-primary-crimson">2. Terce (9 AM)</h4>
                    <p className="text-xs text-stone-500 font-medium mt-1">Commemorates Ascent of Christ and Holy Spirit descent. Features Psalm 20, 25, 26, John 14:26-15:1.</p>
                  </div>
                  <div className="p-4 bg-white rounded border border-eccl-border hover:border-primary-crimson transition-all cursor-pointer">
                    <h4 className="font-serif text-base font-bold text-primary-crimson">3. Sext (12 PM)</h4>
                    <p className="text-xs text-stone-500 font-medium mt-1">Commemorates the Crucifixion of Christ. Features Psalm 54, 91, Matthew 5:1-12.</p>
                  </div>
                  <div className="p-4 bg-white rounded border border-eccl-border hover:border-primary-crimson transition-all cursor-pointer">
                    <h4 className="font-serif text-base font-bold text-primary-crimson">4. None (3 PM)</h4>
                    <p className="text-xs text-stone-500 font-medium mt-1">Commemorates the life-giving death of Christ. Features Psalm 86, 116, Luke 9:10-17.</p>
                  </div>
                </div>

                <div className="p-4 bg-white rounded-lg border border-primary-gold/15 space-y-2">
                  <h5 className="font-serif font-bold text-sm text-stone-900 flex items-center space-x-1.5">
                    <Heart className="w-4 h-4 text-primary-gold fill-primary-gold" />
                    <span>Traditional Introductory Prayer (The Trisagion)</span>
                  </h5>
                  <p className="text-xs text-stone-600 leading-relaxed font-sans italic select-all">
                    &ldquo;Holy God, Holy Mighty, Holy Immortal, Who have mercy upon us. Our Father Who art in heaven... Let us give thanks to the beneficent and merciful God, the Father of our Lord, God and Savior Jesus Christ...&rdquo;
                  </p>
                </div>
              </div>
            )}

            {/* 3. COMMUNITY HUB STATE */}
            {activeTab === "community" && (
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-1">
                  <h3 className="font-serif text-2xl font-bold text-stone-900">Parish Community Portal</h3>
                  <p className="text-xs text-stone-500">View upcoming liturgical schedules, educational studies, and local charity announcements.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left Column: List of notices */}
                  <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
                    {notices.map((n) => (
                      <div key={n.id} className="p-4 bg-white rounded-lg border border-eccl-border hover:border-primary-crimson transition-all">
                        <div className="flex justify-between items-start">
                          <span className="px-2 py-0.5 bg-primary-crimson/10 text-primary-crimson rounded text-[9px] font-bold uppercase tracking-wider">
                            {n.category}
                          </span>
                          <span className="text-[10px] text-stone-400 font-mono flex items-center space-x-1">
                            <Calendar className="w-3 h-3" />
                            <span>{n.date}</span>
                          </span>
                        </div>
                        <h4 className="font-serif font-bold text-sm text-stone-950 mt-1.5">{n.title}</h4>
                        <p className="text-xs text-stone-600 mt-2 font-sans select-all leading-relaxed">{n.body}</p>
                        <div className="mt-3 pt-2.5 border-t border-stone-100 flex items-center justify-between text-[10px] text-stone-400 font-mono">
                          <span className="flex items-center space-x-1">
                            <User className="w-3 h-3 text-primary-gold" />
                            <span>By: {n.author}</span>
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Right Column: Write a custom notice (administrative simulated role) */}
                  <div className="bg-white p-5 rounded-lg border border-eccl-border shadow-xs space-y-3">
                    <h4 className="font-serif font-bold text-sm text-stone-950">Add Administrative Announcement</h4>
                    <p className="text-xs text-stone-500">Publish a local bulletin update. Transactions are recorded on the zero-telemetry node instantly.</p>

                    <form onSubmit={handleAddNotice} className="space-y-3">
                      <div>
                        <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">Announcement Title</label>
                        <input
                          type="text"
                          required
                          value={newNoticeTitle}
                          onChange={(e) => setNewNoticeTitle(e.target.value)}
                          placeholder="e.g. Matins & Hymn Class"
                          className="w-full bg-stone-50 border border-stone-300 rounded text-xs px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary-crimson text-stone-900 font-medium"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-stone-500 uppercase tracking-wider mb-1">Notice Description</label>
                        <textarea
                          required
                          rows={3}
                          value={newNoticeBody}
                          onChange={(e) => setNewNoticeBody(e.target.value)}
                          placeholder="e.g. Matins practice is scheduled on Tuesday nights..."
                          className="w-full bg-stone-50 border border-stone-300 rounded text-xs px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary-crimson text-stone-900 font-sans"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2 bg-primary-crimson hover:bg-primary-dark text-white text-xs font-semibold rounded transition shadow-xs"
                      >
                        Publish Secure Bulletin Notice
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}

            {/* Footer Status Bar */}
            <div className="bg-stone-100 px-6 py-3 border-t border-stone-200/60 text-[10px] text-stone-400 font-mono flex items-center justify-between">
              <span>LOCAL DISK SECURE CACHE // NO THIRD-PARTY ENDPOINTS</span>
              <span className="flex items-center space-x-1">
                <CheckSquare className="w-3 h-3 text-emerald-600" />
                <span>100% Offline-Enabled</span>
              </span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
