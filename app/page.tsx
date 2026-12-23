
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase, hasSupabaseConfig } from "@/lib/supabase";

type Game = {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
};

type Product = {
  id: string;
  game_id: string;
  name: string;
  price: number;
  details: string | null;
};

const fallbackGames: Game[] = [
  { id: "ff", name: "Free Fire", slug: "free-fire", description: "เติมเพชร Free Fire", icon: "🔥" },
  { id: "rov", name: "ROV", slug: "rov", description: "เติมคูปอง ROV", icon: "⚔️" },
  { id: "pubg", name: "PUBG Mobile", slug: "pubg-mobile", description: "เติม UC PUBG Mobile", icon: "🎯" },
  { id: "ml", name: "Mobile Legends", slug: "mobile-legends", description: "เติมเพชร MLBB", icon: "🛡️" },
];

export default function Home() {
  const [games, setGames] = useState<Game[]>(fallbackGames);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      if (hasSupabaseConfig()) {
        const [{ data: g }, { data: p }] = await Promise.all([
          supabase.from("games").select("*").eq("active", true).order("sort_order"),
          supabase.from("products").select("*").eq("active", true).order("price"),
        ]);

        if (g?.length) setGames(g as Game[]);
        if (p) setProducts(p as Product[]);
      }

      setLoading(false);
    })();
  }, []);

  return (
    <>
      <header className="topbar">
        <div className="wrap nav">
          <Link className="brand" href="/">
            <span>♡</span> BONNIE SHOP
          </Link>

          <nav className="navlinks">
            <a href="#games">เลือกเกม</a>
            <Link href="/track">ตรวจสอบออเดอร์</Link>
            <Link href="/admin">สำหรับแอดมิน</Link>
          </nav>

          <Link className="btn" href="/track">
            เช็กออเดอร์ ♡
          </Link>
        </div>
      </header>

      <main className="wrap">
        <section className="hero">
          <div>
            <div className="eyebrow">♡ WELCOME TO BONNIE SHOP ♡</div>

            <h1>
              เติมเกมง่าย ๆ
              <br />
              <span style={{ color: "#e4ae32" }}>ในราคาน่ารัก</span>
            </h1>

            <p>
              ยินดีต้อนรับสู่ Bonnie Shop ร้านเติมเกมออนไลน์
              เลือกเกมที่ชอบ เลือกแพ็กเกจที่ใช่
              พร้อมบริการด้วยความใส่ใจทุกออเดอร์เลยนะคะ ♡
            </p>

            <a className="btn" href="#games">
              เลือกเกมที่ต้องการ ✨
            </a>

            <div style={{ marginTop: 22, color: "#b49a70", fontSize: 13 }}>
              🍯 ราคาน่ารัก　♡　บริการใส่ใจ　♡　สั่งซื้อง่าย
            </div>
          </div>

          <div className="hero-art">
            <small>🌼 BONNIE'S LITTLE GAME SHOP 🌼</small>

            <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
              <div style={{ fontSize: 85, lineHeight: 1.4 }}>🐻</div>
              <strong style={{ display: "block", margin: "auto" }}>
                เติมไว
                <br />
                ใส่ใจทุกออเดอร์
              </strong>
              <div style={{ fontSize: 28, marginTop: 10 }}>♡ ✨ 🌼</div>
            </div>

            <small>FREE FIRE · ROV · PUBG · MLBB</small>
          </div>
        </section>

        <section className="section" id="games">
          <div className="sectionhead">
            <div>
              <div className="eyebrow">♡ OUR GAMES ♡</div>
              <h2>เลือกเกมที่ต้องการเติม 🎮</h2>
              <div className="muted" style={{ fontSize: 13 }}>
                เลือกเกมที่ชอบ แล้วไปเลือกแพ็กเกจได้เลย
              </div>
            </div>
          </div>

          <div className="grid">
            {games.map((g) => (
              <article className="game" key={g.id}>
                <div className="gameicon">{g.icon || "🎮"}</div>
                <h3>{g.name}</h3>
                <p>{g.description}</p>
                <Link
                  className="btn"
                  style={{ display: "block", textAlign: "center" }}
                  href={`/order/${g.slug}`}
                >
                  เลือกแพ็กเกจ ♡
                </Link>
              </article>
            ))}
          </div>
        </section>

        {products.length > 0 && (
          <section className="section">
            <div className="sectionhead">
              <div>
                <div className="eyebrow">♡ BEST SELLER ♡</div>
                <h2>แพ็กเกจแนะนำ 🌟</h2>
              </div>
            </div>

            <div className="grid">
              {products.slice(0, 4).map((p) => (
                <article className="game" key={p.id}>
                  <div className="gameicon">💎</div>
                  <h3>{p.name}</h3>
                  <p>{p.details}</p>
                  <strong style={{ color: "#d49b24", fontSize: 18 }}>
                    {p.price.toLocaleString("th-TH")} บาท
                  </strong>
                </article>
              ))}
            </div>
          </section>
        )}

        <div className="notice">
          🌼 หมายเหตุ: การเติมเกมดำเนินการโดยแอดมินหลังตรวจสอบการชำระเงินแล้ว
          กรุณาตรวจสอบ UID และข้อมูลผู้เล่นให้ถูกต้องก่อนยืนยันคำสั่งซื้อนะคะ ♡
        </div>

        <div style={{ textAlign: "center", padding: "35px 0 15px", color: "#b49a70" }}>
          <div style={{ fontSize: 25 }}>🌼 ♡ 🐻 ♡ 🌼</div>
          <div style={{ fontSize: 13, marginTop: 8 }}>
            Thank you for choosing Bonnie Shop!
          </div>
        </div>
      </main>

      <footer className="footer">
        <div
          className="wrap"
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <span>© {new Date().getFullYear()} BONNIE SHOP ♡</span>
          <span>MADE WITH LOVE 🌼</span>
        </div>
      </footer>
    </>
  );
}
