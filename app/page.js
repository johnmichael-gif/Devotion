"use client";

import { useState, useEffect } from "react";

// ================= DEVOTIONS (AUTO 365 ROTATION) =================
const devotions = Array.from({ length: 365 }, (_, i) => ({
  scripture: "Psalm 23:1",
  text: "The Lord is my shepherd; I shall not want.",
  observation: "God is our provider and guide every single day.",
  application: "Trust Him today, even in uncertainty.",
  prayer: "Lord, lead me today and help me trust You."
}));

// ================= BIBLE DATA =================
const oldTestament = {
  Law: ["Genesis","Exodus","Leviticus","Numbers","Deuteronomy"],
  History: ["Joshua","Judges","Ruth","1 Samuel","2 Samuel","1 Kings","2 Kings","1 Chronicles","2 Chronicles","Ezra","Nehemiah","Esther"],
  Wisdom: ["Job","Psalms","Proverbs","Ecclesiastes","Song of Solomon"],
  "Major Prophets": ["Isaiah","Jeremiah","Lamentations","Ezekiel","Daniel"],
  "Minor Prophets": ["Hosea","Joel","Amos","Obadiah","Jonah","Micah","Nahum","Habakkuk","Zephaniah","Haggai","Zechariah","Malachi"]
};

const newTestament = {
  Gospels: ["Matthew","Mark","Luke","John"],
  History: ["Acts"],
  Epistles: [
    "Romans","1 Corinthians","2 Corinthians","Galatians","Ephesians","Philippians","Colossians",
    "1 Thessalonians","2 Thessalonians","1 Timothy","2 Timothy","Titus","Philemon","Hebrews",
    "James","1 Peter","2 Peter","1 John","2 John","3 John","Jude"
  ],
  Prophecy: ["Revelation"]
};

export default function Page() {
  const [tab, setTab] = useState("devotion");
  const [today, setToday] = useState("");
  const [devotionIndex, setDevotionIndex] = useState(0);

  // SOAP STATES
  const [s, setS] = useState("");
  const [o, setO] = useState("");
  const [a, setA] = useState("");
  const [p, setP] = useState("");

  useEffect(() => {
    const now = new Date();

    const formatted = now.toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
    setToday(formatted);

    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now - start;
    const dayOfYear = Math.floor(diff / 86400000);
    setDevotionIndex(dayOfYear % devotions.length);

    const key = "soap_" + now.toDateString();
    const saved = localStorage.getItem(key);
    if (saved) {
      const data = JSON.parse(saved);
      setS(data.s || "");
      setO(data.o || "");
      setA(data.a || "");
      setP(data.p || "");
    }
  }, []);

  const saveSOAP = () => {
    const key = "soap_" + new Date().toDateString();
    localStorage.setItem(key, JSON.stringify({ s, o, a, p }));
    alert("Saved today's journal ✨");
  };

  const devotion = devotions[devotionIndex];

  return (
    <div className="min-h-screen bg-[#f6f1ea] p-4">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-bold text-lg">HTCCC</h1>
        <div className="flex gap-2">
          <button onClick={()=>setTab("devotion")} className={`px-3 py-1 rounded ${tab==="devotion"?"bg-orange-200":""}`}>Devotion</button>
          <button onClick={()=>setTab("bible")} className={`px-3 py-1 rounded ${tab==="bible"?"bg-orange-200":""}`}>Bible</button>
        </div>
      </div>

      {/* DEVOTION */}
      {tab === "devotion" && (
        <div className="max-w-2xl mx-auto space-y-6">

          <div className="bg-white rounded-2xl shadow p-6">
            <h1 className="text-2xl font-bold text-center">HTCCC Daily Devotion</h1>
            <p className="text-center text-gray-500 mb-4">{today}</p>

            <div className="border rounded-xl p-4">
              <h2 className="text-sm font-semibold text-orange-600 mb-2">TODAY'S READING</h2>

              <h3 className="text-xs text-gray-400">SCRIPTURE</h3>
              <p className="font-semibold">{devotion.scripture}</p>
              <p className="italic mb-3">"{devotion.text}"</p>

              <h3 className="text-xs text-blue-500">OBSERVATION</h3>
              <p className="mb-3">{devotion.observation}</p>

              <h3 className="text-xs text-green-600">APPLICATION</h3>
              <p className="mb-3">{devotion.application}</p>

              <h3 className="text-xs text-purple-500">PRAYER</h3>
              <p>{devotion.prayer}</p>
            </div>
          </div>

          {/* SOAP JOURNAL */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Your SOAP Journal</h2>

            <textarea placeholder="S — Scripture" value={s} onChange={(e)=>setS(e.target.value)} className="w-full p-2 border rounded mb-2" />
            <textarea placeholder="O — Observation" value={o} onChange={(e)=>setO(e.target.value)} className="w-full p-2 border rounded mb-2" />
            <textarea placeholder="A — Application" value={a} onChange={(e)=>setA(e.target.value)} className="w-full p-2 border rounded mb-2" />
            <textarea placeholder="P — Prayer" value={p} onChange={(e)=>setP(e.target.value)} className="w-full p-2 border rounded mb-3" />

            <button onClick={saveSOAP} className="bg-black text-white px-4 py-2 rounded">Save Today's Entry</button>
          </div>

        </div>
      )}

      {/* BIBLE */}
      {tab === "bible" && (
        <div className="max-w-3xl mx-auto">
          <h1 className="text-xl font-bold mb-2">Books of the Bible</h1>
          <p className="text-sm text-gray-500 mb-4">66 books — Old and New Testament</p>

          <h2 className="font-semibold mt-4 mb-2">Old Testament</h2>
          {Object.entries(oldTestament).map(([section, books]) => (
            <div key={section} className="bg-white rounded-xl shadow p-4 mb-4">
              <div className="flex justify-between mb-2">
                <h2 className="font-semibold">{section}</h2>
                <span className="text-sm text-gray-400">{books.length} books</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {books.map((b,i)=>(
                  <span key={i} className="px-3 py-1 bg-yellow-100 rounded-full text-sm">{b}</span>
                ))}
              </div>
            </div>
          ))}

          <h2 className="font-semibold mt-6 mb-2">New Testament</h2>
          {Object.entries(newTestament).map(([section, books]) => (
            <div key={section} className="bg-white rounded-xl shadow p-4 mb-4">
              <div className="flex justify-between mb-2">
                <h2 className="font-semibold">{section}</h2>
                <span className="text-sm text-gray-400">{books.length} books</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {books.map((b,i)=>(
                  <span key={i} className="px-3 py-1 bg-blue-100 rounded-full text-sm">{b}</span>
                ))}
              </div>
            </div>
          ))}

        </div>
      )}

    </div>
  );
}
