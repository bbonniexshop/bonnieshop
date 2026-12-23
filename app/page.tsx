 "use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase, hasSupabaseConfig } from "@/lib/supabase";

type Game = {id:string;name:string;slug:string;description:string;icon:string};
type Product = {id:string;game_id:string;name:string;price:number;details:string|null};
const fallbackGames:Game[]=[
 {id:"ff",name:"Free Fire",slug:"free-fire",description:"เพชร Free Fire",icon:"🔥"},
 {id:"rov",name:"ROV",slug:"rov",description:"คูปอง ROV",icon:"⚔️"},
 {id:"pubg",name:"PUBG Mobile",slug:"pubg-mobile",description:"UC PUBG Mobile",icon:"🎯"},
 {id:"ml",name:"Mobile Legends",slug:"mobile-legends",description:"เพชร MLBB",icon:"🛡️"}
];
export default function Home(){
 const [games,setGames]=useState<Game[]>(fallbackGames);
 const [products,setProducts]=useState<Product[]>([]);
 const [loading,setLoading]=useState(true);
 useEffect(()=>{(async()=>{
  if(hasSupabaseConfig()){
   const [{data:g},{data:p}]=await Promise.all([
    supabase.from("games").select("*").eq("active",true).order("sort_order"),
    supabase.from("products").select("*").eq("active",true).order("price")
   ]);
   if(g?.length)setGames(g as Game[]); if(p)setProducts(p as Product[]);
  }
  setLoading(false);
 })()},[]);
 return <><header className="topbar"><div className="wrap nav"><Link className="brand" href="/"><span>B</span>BONNIE SHOP</Link><nav className="navlinks"><a href="#games">เลือกเกม</a><Link href="/track">ตรวจสอบออเดอร์</Link><Link href="/admin">สำหรับแอดมิน</Link></nav><Link className="btn" href="/track">เช็กออเดอร์</Link></div></header>
 <main className="wrap"><section className="hero"><div><div className="eyebrow">GAME TOP-UP STORE</div><h1>เติมเกมง่ายๆ<br/>ในสไตล์ของคุณ</h1><p>Bonnie Shop ร้านเติมเกมออนไลน์ เลือกแพ็กเกจที่ต้องการ กรอกข้อมูลผู้เล่น และส่งคำสั่งซื้อได้ในไม่กี่ขั้นตอน</p><a className="btn" href="#games">เลือกเกมที่ต้องการ →</a></div><div className="hero-art"><small>WELCOME TO BONNIE SHOP</small><strong>เติมไว<br/>ใส่ใจทุกออเดอร์</strong><small>FREE FIRE · ROV · PUBG · MLBB</small></div></section>
 <section className="section" id="games"><div className="sectionhead"><div><div className="eyebrow">OUR GAMES</div><h2>เลือกเกมที่ต้องการเติม</h2><div className="muted" style={{fontSize:13}}>เลือกเกมเพื่อดูแพ็กเกจและราคา</div></div></div>
 <div className="grid">{games.map(g=><article className="game" key={g.id}><div className="gameicon">{g.icon||"🎮"}</div><h3>{g.name}</h3><p>{g.description}</p><Link className="btn" style={{display:"block",textAlign:"center"}} href={`/order/${g.slug}`}>เลือกแพ็กเกจ</Link></article>)}</div></section>
 {products.length>0&&<section className="section"><div className="sectionhead"><div><div className="eyebrow">POPULAR PACKAGES</div><h2>แพ็กเกจแนะนำ</h2></div></div><div className="grid">{products.slice(0,4).map(p=><article className="game" key={p.id}><div className="gameicon">💎</div><h3>{p.name}</h3><p>{p.details}</p><strong>{p.price.toLocaleString("th-TH")} บาท</strong></article>)}</div></section>}
 <div className="notice">หมายเหตุ: การเติมเกมดำเนินการโดยแอดมินหลังตรวจสอบการชำระเงินแล้ว กรุณาตรวจสอบ UID และข้อมูลผู้เล่นให้ถูกต้องก่อนยืนยันคำสั่งซื้อ</div></main>
 <footer className="footer"><div className="wrap" style={{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap"}}><span>© {new Date().getFullYear()} BONNIE SHOP</span><span>GAME TOP-UP STORE</span></div></footer></>;
}
