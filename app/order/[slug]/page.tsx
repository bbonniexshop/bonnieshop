 "use client";
import { useEffect,useState } from "react";
import Link from "next/link";
import { useParams,useRouter } from "next/navigation";
import {supabase,hasSupabaseConfig} from "@/lib/supabase";
type Game={id:string;name:string;slug:string;icon:string};
type Product={id:string;name:string;price:number;details:string|null};
const names:Record<string,string>={"free-fire":"Free Fire","rov":"ROV","pubg-mobile":"PUBG Mobile","mobile-legends":"Mobile Legends"};
export default function OrderPage(){
 const params=useParams<{slug:string}>(); const router=useRouter();
 const [game,setGame]=useState<Game|null>(null);const [products,setProducts]=useState<Product[]>([]);
 const [selected,setSelected]=useState("");const [uid,setUid]=useState("");const [server,setServer]=useState("");const [contact,setContact]=useState("");const [note,setNote]=useState("");const [busy,setBusy]=useState(false);const [message,setMessage]=useState("");
 useEffect(()=>{(async()=>{if(hasSupabaseConfig()){const {data:g}=await supabase.from("games").select("*").eq("slug",params.slug).eq("active",true).maybeSingle();if(g){setGame(g);const {data:p}=await supabase.from("products").select("*").eq("game_id",g.id).eq("active",true).order("price");setProducts(p||[]);}}})()},[params.slug]);
 async function submit(){setMessage("");if(!hasSupabaseConfig()){setMessage("กรุณาตั้งค่า Supabase ก่อนเปิดรับออเดอร์");return;}if(!game||!selected||!uid.trim()||!contact.trim()){setMessage("กรุณากรอกข้อมูลให้ครบและเลือกแพ็กเกจ");return;}setBusy(true);
 const product=products.find(p=>p.id===selected);if(!product){setBusy(false);return;}
 const orderNo="BN"+Date.now().toString().slice(-9);
 const {error}=await supabase.from("orders").insert({order_no:orderNo,game_id:game.id,product_id:product.id,product_name:product.name,amount:product.price,player_uid:uid.trim(),player_server:server.trim()||null,contact:contact.trim(),customer_note:note.trim()||null,status:"pending"});
 setBusy(false);if(error){setMessage("ส่งคำสั่งซื้อไม่สำเร็จ: "+error.message);return;}router.push(`/track?order=${orderNo}`);
 }
 return <><header className="topbar"><div className="wrap nav"><Link className="brand" href="/"><span>B</span>BONNIE SHOP</Link><Link href="/">← กลับหน้าร้าน</Link></div></header><main className="wrap"><section className="panel"><div className="eyebrow">CREATE ORDER</div><h1 style={{margin:"5px 0 4px"}}>สั่งเติมเกม {names[params.slug]||""}</h1><p className="muted" style={{fontSize:13}}>กรอกข้อมูลผู้เล่นให้ถูกต้องก่อนยืนยันคำสั่งซื้อ</p>
 {!hasSupabaseConfig()&&<div className="alert">ยังไม่ได้เชื่อมต่อ Supabase — ตั้งค่าไฟล์ .env.local และรัน SQL ก่อน</div>}
 <div className="field"><label>แพ็กเกจที่ต้องการ</label><select value={selected} onChange={e=>setSelected(e.target.value)}><option value="">เลือกแพ็กเกจ</option>{products.map(p=><option key={p.id} value={p.id}>{p.name} — {p.price} บาท</option>)}</select>{products.length===0&&<small className="muted">ยังไม่มีแพ็กเกจสำหรับเกมนี้ หรือยังไม่ได้ตั้งค่าฐานข้อมูล</small>}</div>
 <div className="row2"><div className="field"><label>UID / Player ID *</label><input value={uid} onChange={e=>setUid(e.target.value)} placeholder="กรอก UID ของคุณ"/></div><div className="field"><label>Server / Zone (ถ้ามี)</label><input value={server} onChange={e=>setServer(e.target.value)} placeholder="เช่น 1234"/></div></div>
 <div className="field"><label>ช่องทางติดต่อ *</label><input value={contact} onChange={e=>setContact(e.target.value)} placeholder="LINE ID / เบอร์โทร"/></div>
 <div className="field"><label>หมายเหตุเพิ่มเติม</label><textarea rows={3} value={note} onChange={e=>setNote(e.target.value)} placeholder="รายละเอียดเพิ่มเติม (ถ้ามี)"/></div>
 {message&&<div className="alert error">{message}</div>}<button className="btn" style={{width:"100%"}} disabled={busy} onClick={submit}>{busy?"กำลังส่ง...":"ยืนยันคำสั่งซื้อ"}</button>
 <p className="muted" style={{fontSize:12,marginTop:12}}>หลังส่งคำสั่งซื้อ ระบบจะแสดงเลขออเดอร์ จากนั้นแอดมินจะติดต่อเพื่อแจ้งวิธีชำระเงิน</p></section></main></>;
}
