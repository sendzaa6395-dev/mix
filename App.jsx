import { useState, useEffect, useRef, createContext, useContext } from "react";

/* ─── GOOGLE FONTS ───────────────────────────────────────────── */
const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');*{box-sizing:border-box;margin:0;padding:0}`;

/* ─── THEME CONTEXT ──────────────────────────────────────────── */
const ThemeCtx = createContext();
const AuthCtx = createContext();

function useTheme() { return useContext(ThemeCtx); }
function useAuth() { return useContext(AuthCtx); }

/* ─── THEMES ─────────────────────────────────────────────────── */
const LIGHT = {
  bg: "#faf9f7",
  bgAlt: "#f0e9df",
  bgDark: "#1c1917",
  text: "#1a1a1a",
  textSub: "#4a4540",
  muted: "#6b6560",
  accent: "#c8a97e",
  accentHover: "#b8965e",
  card: "#ffffff",
  cardHover: "#fdfcfb",
  border: "#e8e3dc",
  borderLight: "#f0ece6",
  inputBg: "#ffffff",
  navBg: "rgba(250,249,247,0.95)",
  drawerBg: "#ffffff",
  shadow: "rgba(0,0,0,0.08)",
  shadowMd: "rgba(0,0,0,0.14)",
  shadowLg: "rgba(0,0,0,0.22)",
  warm: "#f0e9df",
  mode: "light",
};
const DARK = {
  bg: "#0f0e0c",
  bgAlt: "#1c1917",
  bgDark: "#0a0908",
  text: "#f0ede8",
  textSub: "#c8c2ba",
  muted: "#8a8078",
  accent: "#c8a97e",
  accentHover: "#d8b98e",
  card: "#1c1917",
  cardHover: "#222018",
  border: "#2a2724",
  borderLight: "#242220",
  inputBg: "#242220",
  navBg: "rgba(15,14,12,0.95)",
  drawerBg: "#1c1917",
  shadow: "rgba(0,0,0,0.3)",
  shadowMd: "rgba(0,0,0,0.45)",
  shadowLg: "rgba(0,0,0,0.6)",
  warm: "#1c1917",
  mode: "dark",
};

const FD = "'Cormorant Garamond', Georgia, serif";
const FB = "'DM Sans', Helvetica, sans-serif";

/* ─── DATA ───────────────────────────────────────────────────── */
const PRODUCTS = [
  { id:1,  name:"Sant Antoni",  price:225, category:"แว่นตา",      tag:"ใหม่",      img:"https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80", desc:"สไตล์ Mediterranean เลนส์ UV400 กรอบอะซิเตทน้ำหนักเบา" },
  { id:2,  name:"Valentina",    price:189, category:"แว่นตา",      tag:"ขายดี",     img:"https://images.unsplash.com/photo-1508296695146-257a814070b4?w=500&q=80", desc:"ดีไซน์ oversized สำหรับผู้หญิงที่ต้องการความโดดเด่น" },
  { id:4,  name:"Ibiza",        price:210, category:"แว่นตา",      tag:"ลิมิเต็ด", img:"https://images.unsplash.com/photo-1577803645773-f96470509666?w=500&q=80", desc:"Limited edition สีพิเศษ แรงบันดาลใจจากเกาะ Ibiza" },
  { id:5,  name:"Capri Tote",   price:195, category:"กระเป๋า",     tag:"ใหม่",      img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80", desc:"กระเป๋าหนังแท้ tote bag ทรงคลาสสิก ใช้ได้ทุกโอกาส" },
  { id:6,  name:"Portofino",    price:340, category:"กระเป๋า",     tag:"",          img:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500&q=80", desc:"Shoulder bag premium leather handcrafted อิตาลี" },
  { id:7,  name:"Riviera Mini", price:265, category:"กระเป๋า",     tag:"ขายดี",     img:"https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=500&q=80", desc:"Mini crossbody bag หนังแท้ สายโซ่ทอง ดีไซน์ elegant" },
  { id:8,  name:"Bella Clutch", price:155, category:"กระเป๋า",     tag:"ใหม่",      img:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&q=80", desc:"Clutch bag งานปาร์ตี้ หรือออกงานกลางคืน ดีไซน์ minimalist" },
  { id:9,  name:"Monaco Bucket",price:310, category:"กระเป๋า",     tag:"",          img:"https://th.bing.com/th/id/OIP.OsiiODO9c1cMdzFH6vFKNQAAAA?w=160&h=183&c=7&r=0&o=7&dpr=1.4&pid=1.7&rm=3", desc:"Bucket bag หนัง full grain ใส่ของได้เยอะ สไตล์ฝรั่งเศส" },
  { id:10, name:"Amalfi Bangle", price:275, category:"เครื่องประดับ",tag:"ขายดี",  img:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&q=80", desc:"สร้อยข้อมือทองชุบ 18K ดีไซน์ minimal" },
  { id:11, name:"Positano Ear",  price:185, category:"เครื่องประดับ",tag:"",        img:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500&q=80", desc:"ต่างหูทองชุบ หลากหลายสไตล์" },
  { id:12, name:"Sorrento Ring", price:140, category:"เครื่องประดับ",tag:"ใหม่",    img:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&q=80", desc:"แหวนเงินแท้ฝังหินพลอยธรรมชาติ สไตล์ boho chic" },
  { id:13, name:"Napoli Necklace",price:230,category:"เครื่องประดับ",tag:"ลิมิเต็ด",img:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&q=80", desc:"สร้อยคอทองชุบ 18K จี้รูปพระจันทร์ ดีไซน์ลิมิเต็ด" },
  { id:14, name:"Palermo Anklet",price:98,  category:"เครื่องประดับ",tag:"",        img:"https://th.bing.com/th/id/OIP.CZRFCuIPZSaiC4vF_2gnngHaH5?w=179&h=191&c=7&r=0&o=7&dpr=1.4&pid=1.7&rm=3", desc:"สร้อยข้อเท้าทองชุบ เบาบาง ใส่สบาย เหมาะซัมเมอร์" },
  { id:15, name:"Siena Linen Dress", price:320, category:"เสื้อผ้า", tag:"ใหม่",   img:"https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500&q=80", desc:"ชุดเดรสลินินเนื้อนุ่ม ทรง A-line เหมาะทุกโอกาส สีธรรมชาติ" },
  { id:16, name:"Florence Blouse",   price:185, category:"เสื้อผ้า", tag:"ขายดี",  img:"https://th.bing.com/th/id/OIP.pLS_yDyXih5yvZVzyKNCQgAAAA?w=188&h=290&c=7&r=0&o=7&dpr=1.4&pid=1.7&rm=3", desc:"เสื้อบลาวส์ผ้า cotton ดีไซน์ off-shoulder สไตล์ Mediterranean" },
  { id:17, name:"Verona Wide Pants", price:265, category:"เสื้อผ้า", tag:"",        img:"https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&q=80", desc:"กางเกงขากว้าง high-waist ผ้า crepe นุ่มลื่น ใส่สบายทั้งวัน" },
  { id:18, name:"Ravello Co-ord",    price:420, category:"เสื้อผ้า", tag:"ลิมิเต็ด",img:"https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500&q=80", desc:"เซ็ตเสื้อ+กางเกงขาสั้น ผ้าลายดอก สไตล์รีสอร์ท" },
  { id:19, name:"Cinque Midi Skirt", price:195, category:"เสื้อผ้า", tag:"ใหม่",   img:"https://media.neimanmarcus.com/f_auto,q_auto:low,ar_4:5,c_fill,dpr_2.0,w_456/01/nm_4790086_100303_m", desc:"กระโปรงมิดี้ ผ้า silk-blend ดีไซน์ wrap สีพาสเทล" },
  { id:20, name:"Bellagio Blazer",   price:495, category:"เสื้อผ้า", tag:"ขายดี",  img:"https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=500&q=80", desc:"เบลเซอร์โอเวอร์ไซส์ ผ้า wool blend ดูดีทุกโอกาส" },
  { id:21, name:"Aix Mules",         price:245, category:"รองเท้า",  tag:"ใหม่",   img:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&q=80", desc:"รองเท้า mules หนังแท้ ส้นเตี้ย เดินสบาย ดีไซน์คลาสสิก" },
  { id:22, name:"Santorini Sandals",  price:175, category:"รองเท้า",  tag:"ขายดี",  img:"https://images.unsplash.com/photo-1603487742131-4160ec999306?w=500&q=80", desc:"รองเท้าแตะหนัง gladiator สไตล์กรีก เหมาะหน้าร้อน" },
  { id:23, name:"Milano Heels",       price:385, category:"รองเท้า",  tag:"ลิมิเต็ด",img:"https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=500&q=80", desc:"รองเท้าส้นสูงหนังแท้ ดีไซน์อิตาลี สวมใส่งานค่ำคืน" },
  { id:24, name:"Toscana Loafers",    price:310, category:"รองเท้า",  tag:"",        img:"https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=500&q=80", desc:"รองเท้า loafers หนังแท้ สุดคลาสสิก ใส่ได้ทั้งลำลองและทางการ" },
  { id:25, name:"Liguria Boots",      price:465, category:"รองเท้า",  tag:"ใหม่",   img:"https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=500&q=80", desc:"บูทหนังแท้ทรง Chelsea ดีไซน์ minimal เหมาะฤดูหนาว" },
  { id:26, name:"Rosa Face Serum",    price:128, category:"บิวตี้",   tag:"ใหม่",   img:"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&q=80", desc:"เซรั่มบำรุงผิวหน้า สูตรกุหลาบและ hyaluronic acid ผิวชุ่มชื้น" },
  { id:27, name:"Petal Body Oil",     price:89,  category:"บิวตี้",   tag:"ขายดี",  img:"https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=500&q=80", desc:"ออยล์บำรุงผิวกาย กลิ่นดอกไม้หอมละมุน ผิวเนียนนุ่ม" },
  { id:28, name:"Velvet Lip Color",   price:65,  category:"บิวตี้",   tag:"",        img:"https://th.bing.com/th/id/OIP.zVs8x9nseIGGv0h_xz61hwHaJ4?w=229&h=211&c=7&r=0&o=7&dpr=1.4&pid=1.7&rm=3", desc:"ลิปสติก velvet finish สีสวย ติดทน 12 ชั่วโมง ไม่แห้งปาก" },
  { id:29, name:"Soleil Fragrance",   price:295, category:"บิวตี้",   tag:"ลิมิเต็ด",img:"https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=500&q=80", desc:"น้ำหอม EDP กลิ่นซัมเมอร์ ส้ม bergamot ผสม white musk" },
  { id:30, name:"Riviera Straw Hat",  price:120, category:"หมวก",     tag:"ใหม่",   img:"https://images.unsplash.com/photo-1521369909029-2afed882baee?w=500&q=80", desc:"หมวกสานฟาง wide-brim สไตล์ French Riviera เที่ยวทะเลชิล" },
  { id:31, name:"Como Beret",         price:95,  category:"หมวก",     tag:"ขายดี",  img:"https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=500&q=80", desc:"หมวก beret ขนแกะ สไตล์ฝรั่งเศส ใส่ได้ทั้งหน้าหนาวและแอร์เย็น" },
  { id:32, name:"Luca Silk Scarf",    price:145, category:"หมวก",     tag:"",        img:"https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=500&q=80", desc:"ผ้าพันคอ silk แท้ ลวดลาย paisley สีสดใส ใส่ได้หลายสไตล์" },
];

const COLLECTIONS = [
  { name:"Ibiza Collection", season:"Summer 2025", count:12, img:"https://images.unsplash.com/photo-1520006403909-838d6b92c22e?w=700&q=80", desc:"แรงบันดาลใจจากหาดทรายขาวและท้องทะเลสีฟ้า" },
  { name:"Milano Edit",      season:"Spring 2025", count:8,  img:"https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=700&q=80", desc:"สไตล์ Italian fashion สุดคลาสสิก" },
  { name:"Night Garden",     season:"ตลอดปี",      count:15, img:"https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=700&q=80", desc:"สีเข้มลึก สำหรับค่ำคืนพิเศษ" },
];

/* ─── HOOKS ──────────────────────────────────────────────────── */
function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const h = () => setY(window.scrollY);
    window.addEventListener("scroll", h, { passive:true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  return y;
}

/* ─── SHARED COMPONENTS ──────────────────────────────────────── */

function Btn({ children, variant="dark", onClick, fullWidth=false, style={} }) {
  const C = useTheme();
  const [hov, setHov] = useState(false);
  const map = {
    dark:    { bg:C.bgDark, color:"#fff",   border:`1.5px solid ${C.bgDark}` },
    outline: { bg:"transparent", color:C.text, border:`1.5px solid ${C.border}` },
    accent:  { bg:C.accent, color:"#fff",   border:`1.5px solid ${C.accent}` },
    ghost:   { bg:"transparent", color:C.muted, border:`1.5px solid transparent` },
  };
  const s = map[variant] || map.dark;
  return (
    <button
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} onClick={onClick}
      style={{ fontFamily:FB, fontSize:14, fontWeight:500,
        background:hov&&variant==="accent"?C.accentHover:s.bg,
        color:s.color, border:s.border, borderRadius:8,
        padding:"13px 28px", cursor:"pointer",
        width: fullWidth ? "100%" : "auto",
        transform:hov?"translateY(-1px)":"none",
        boxShadow:hov?`0 8px 24px ${C.shadowMd}`:"none",
        transition:"all 0.2s", ...style }}>
      {children}
    </button>
  );
}

function Tag({ label }) {
  const C = useTheme();
  if (!label) return null;
  const colors = { "ใหม่":"#4caf81", "ขายดี":C.accent, "ลิมิเต็ด":"#e07070" };
  return (
    <span style={{ fontFamily:FB, fontSize:10, fontWeight:700,
      background:colors[label]||C.accent, color:"#fff",
      padding:"3px 10px", borderRadius:20, letterSpacing:"0.06em" }}>
      {label}
    </span>
  );
}

function Input({ label, type="text", value, onChange, placeholder, required }) {
  const C = useTheme();
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ marginBottom:18 }}>
      {label && <label style={{ fontFamily:FB, fontSize:12, fontWeight:600, color:C.textSub,
        display:"block", marginBottom:6, letterSpacing:"0.04em" }}>{label}</label>}
      <input
        type={type} value={value} onChange={onChange} placeholder={placeholder} required={required}
        onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)}
        style={{ width:"100%", fontFamily:FB, fontSize:14, color:C.text,
          background:C.inputBg, border:`1.5px solid ${focused?C.accent:C.border}`,
          borderRadius:8, padding:"13px 16px", outline:"none",
          transition:"border-color 0.2s",
          boxShadow:focused?`0 0 0 3px ${C.accent}22`:"none" }}
      />
    </div>
  );
}

/* ─── AUTH MODAL ─────────────────────────────────────────────── */
function AuthModal({ onClose, initialMode="login" }) {
  const C = useTheme();
  const { login } = useAuth();
  const [mode, setMode] = useState(initialMode); // "login" | "register"
  const [form, setForm] = useState({ name:"", email:"", password:"", confirm:"" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm(prev=>({...prev,[k]:e.target.value}));

  const handleSubmit = async () => {
    setError("");
    if (!form.email || !form.password) return setError("กรุณากรอกข้อมูลให้ครบ");
    if (mode==="register") {
      if (!form.name) return setError("กรุณากรอกชื่อ");
      if (form.password !== form.confirm) return setError("รหัสผ่านไม่ตรงกัน");
      if (form.password.length < 6) return setError("รหัสผ่านต้องมีอย่างน้อย 6 ตัว");
    }
    setLoading(true);
    await new Promise(r=>setTimeout(r,700));
    login({ name: form.name || form.email.split("@")[0], email: form.email });
    setLoading(false);
    onClose();
  };

  return (
    <>
      <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.55)",
        zIndex:400, backdropFilter:"blur(4px)" }}/>
      <div style={{ position:"fixed", top:"50%", left:"50%",
        transform:"translate(-50%,-50%)", zIndex:500,
        background:C.card, borderRadius:20, padding:"48px 44px",
        width:"min(440px,92vw)", boxShadow:`0 40px 100px ${C.shadowLg}` }}>
        
        {/* Close */}
        <button onClick={onClose} style={{ position:"absolute", top:18, right:18,
          background:"none", border:"none", cursor:"pointer", color:C.muted, fontSize:22, lineHeight:1 }}>×</button>

        {/* Logo */}
        <div style={{ textAlign:"center", marginBottom:32 }}>
          <div style={{ width:48, height:48, borderRadius:"50%", background:C.bgDark,
            display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px" }}>
            <span style={{ color:C.accent, fontFamily:FD, fontSize:22, fontWeight:700 }}>P</span>
          </div>
          <h2 style={{ fontFamily:FD, fontSize:26, fontWeight:700, color:C.text, margin:"0 0 6px" }}>
            {mode==="login" ? "ยินดีต้อนรับกลับ" : "สร้างบัญชีใหม่"}
          </h2>
          <p style={{ fontFamily:FB, fontSize:13, color:C.muted, margin:0 }}>
            {mode==="login" ? "เข้าสู่ระบบเพื่อช้อปปิ้ง" : "เข้าร่วมกับ Vibe Check วันนี้"}
          </p>
        </div>

        {/* Tabs */}
        <div style={{ display:"flex", background:C.bgAlt, borderRadius:10,
          padding:4, marginBottom:28 }}>
          {[["login","เข้าสู่ระบบ"],["register","สมัครสมาชิก"]].map(([m,l])=>(
            <button key={m} onClick={()=>{setMode(m);setError("");}}
              style={{ flex:1, fontFamily:FB, fontSize:13, fontWeight:mode===m?600:400,
                background:mode===m?C.card:"transparent",
                color:mode===m?C.text:C.muted, border:"none", borderRadius:7,
                padding:"9px 0", cursor:"pointer", transition:"all 0.2s",
                boxShadow:mode===m?`0 2px 8px ${C.shadow}`:"none" }}>{l}</button>
          ))}
        </div>

        {mode==="register" && (
          <Input label="ชื่อ-นามสกุล" value={form.name} onChange={set("name")} placeholder="กรอกชื่อของคุณ" required/>
        )}
        <Input label="อีเมล" type="email" value={form.email} onChange={set("email")} placeholder="example@email.com" required/>
        <Input label="รหัสผ่าน" type="password" value={form.password} onChange={set("password")} placeholder="••••••••" required/>
        {mode==="register" && (
          <Input label="ยืนยันรหัสผ่าน" type="password" value={form.confirm} onChange={set("confirm")} placeholder="••••••••" required/>
        )}

        {error && (
          <div style={{ fontFamily:FB, fontSize:13, color:"#e07070", background:"#fef0f0",
            border:"1px solid #fad4d4", borderRadius:8, padding:"10px 14px", marginBottom:16 }}>
            ⚠ {error}
          </div>
        )}

        <button onClick={handleSubmit} disabled={loading}
          style={{ width:"100%", background:loading?C.muted:C.accent, color:"#fff",
            border:"none", borderRadius:10, padding:"15px 0",
            fontFamily:FB, fontSize:15, fontWeight:600, cursor:loading?"not-allowed":"pointer",
            transition:"background 0.2s", marginBottom:16 }}>
          {loading ? "กำลังดำเนินการ..." : mode==="login" ? "เข้าสู่ระบบ →" : "สมัครสมาชิก →"}
        </button>

        <p style={{ textAlign:"center", fontFamily:FB, fontSize:13, color:C.muted, margin:0 }}>
          {mode==="login" ? "ยังไม่มีบัญชี? " : "มีบัญชีแล้ว? "}
          <button onClick={()=>{setMode(mode==="login"?"register":"login");setError("");}}
            style={{ fontFamily:FB, fontSize:13, fontWeight:600, color:C.accent,
              background:"none", border:"none", cursor:"pointer", textDecoration:"underline" }}>
            {mode==="login" ? "สมัครสมาชิก" : "เข้าสู่ระบบ"}
          </button>
        </p>
      </div>
    </>
  );
}

/* ─── USER MENU ──────────────────────────────────────────────── */
function UserMenu({ onOpenAuth, onNavigate }) {
  const C = useTheme();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(()=>{
    if (!open) return;
    const handler = (e)=>{ if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return ()=>document.removeEventListener("mousedown", handler);
  },[open]);

  if (!user) {
    return (
      <button onClick={onOpenAuth}
        style={{ fontFamily:FB, fontSize:13, fontWeight:500, color:C.text,
          background:C.card, border:`1.5px solid ${C.border}`,
          borderRadius:8, padding:"8px 18px", cursor:"pointer",
          display:"flex", alignItems:"center", gap:6,
          transition:"all 0.2s", boxShadow:`0 1px 4px ${C.shadow}` }}>
        <span style={{ fontSize:15 }}>👤</span> เข้าสู่ระบบ
      </button>
    );
  }

  const menuItems = [
    ["👤 โปรไฟล์", "profile"],
    ["📦 คำสั่งซื้อ", "orders"],
    ["❤️ รายการโปรด", "wishlist"],
    ["⚙️ ตั้งค่า", "settings"],
  ];

  return (
    <div ref={ref} style={{ position:"relative" }}>
      <button onClick={()=>setOpen(v=>!v)}
        style={{ display:"flex", alignItems:"center", gap:9,
          background:C.card, border:`1.5px solid ${C.border}`,
          borderRadius:40, padding:"6px 14px 6px 6px", cursor:"pointer",
          boxShadow:`0 2px 8px ${C.shadow}`, transition:"all 0.2s" }}>
        <div style={{ width:30, height:30, borderRadius:"50%", background:C.accent,
          display:"flex", alignItems:"center", justifyContent:"center" }}>
          <span style={{ color:"#fff", fontFamily:FD, fontSize:14, fontWeight:700 }}>
            {user.name.charAt(0).toUpperCase()}
          </span>
        </div>
        <span style={{ fontFamily:FB, fontSize:13, fontWeight:500, color:C.text }}>{user.name}</span>
        <span style={{ fontSize:10, color:C.muted }}>▼</span>
      </button>

      {open && (
        <div style={{ position:"absolute", top:"calc(100% + 8px)", right:0,
          background:C.card, border:`1px solid ${C.border}`, borderRadius:12,
          boxShadow:`0 16px 48px ${C.shadowMd}`, minWidth:200, overflow:"hidden", zIndex:300 }}>
          <div style={{ padding:"16px 18px", borderBottom:`1px solid ${C.border}` }}>
            <div style={{ fontFamily:FB, fontSize:13, fontWeight:600, color:C.text }}>{user.name}</div>
            <div style={{ fontFamily:FB, fontSize:12, color:C.muted, marginTop:2 }}>{user.email}</div>
          </div>
          {menuItems.map(([label, page])=>(
            <button key={label}
              onClick={()=>{ onNavigate(page); setOpen(false); }}
              style={{ display:"block", width:"100%", textAlign:"left",
                fontFamily:FB, fontSize:13, color:C.text, background:"none",
                border:"none", padding:"12px 18px", cursor:"pointer",
                transition:"background 0.15s" }}
              onMouseEnter={e=>e.currentTarget.style.background=C.bgAlt}
              onMouseLeave={e=>e.currentTarget.style.background="none"}>{label}</button>
          ))}
          <div style={{ borderTop:`1px solid ${C.border}` }}>
            <button onClick={()=>{logout();setOpen(false);}}
              style={{ display:"block", width:"100%", textAlign:"left",
                fontFamily:FB, fontSize:13, color:"#e07070", background:"none",
                border:"none", padding:"12px 18px", cursor:"pointer",
                transition:"background 0.15s" }}
              onMouseEnter={e=>e.currentTarget.style.background="#fef5f5"}
              onMouseLeave={e=>e.currentTarget.style.background="none"}>
              🚪 ออกจากระบบ
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── DARK MODE TOGGLE ───────────────────────────────────────── */
function ThemeToggle() {
  const C = useTheme();
  const { isDark, toggleTheme } = useContext(ThemeCtx);
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={toggleTheme}
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      title={isDark?"เปลี่ยนเป็นโหมดสว่าง":"เปลี่ยนเป็นโหมดมืด"}
      style={{ width:38, height:38, borderRadius:"50%",
        background:hov?C.bgAlt:C.card,
        border:`1.5px solid ${C.border}`,
        display:"flex", alignItems:"center", justifyContent:"center",
        cursor:"pointer", fontSize:16, transition:"all 0.2s",
        boxShadow:`0 1px 4px ${C.shadow}` }}>
      {isDark ? "☀️" : "🌙"}
    </button>
  );
}

/* ─── NAVBAR ─────────────────────────────────────────────────── */
function Navbar({ page, setPage, cartCount, openCart, onOpenAuth, onNavigate }) {
  const C = useTheme();
  const y = useScrollY();
  const scrolled = y > 40;
  return (
    <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:100, height:66,
      padding:"0 5%", display:"flex", alignItems:"center", justifyContent:"space-between",
      background:scrolled?C.navBg:"transparent",
      backdropFilter:scrolled?"blur(18px)":"none",
      borderBottom:scrolled?`1px solid ${C.border}`:"none",
      transition:"all 0.35s ease" }}>

      {/* Logo */}
      <button onClick={()=>setPage("home")} style={{ display:"flex", alignItems:"center",
        gap:10, background:"none", border:"none", cursor:"pointer", padding:0 }}>
        <div style={{ width:34, height:34, borderRadius:"50%", background:C.bgDark,
          display:"flex", alignItems:"center", justifyContent:"center",
          boxShadow:`0 4px 12px ${C.shadow}` }}>
          <span style={{ color:C.accent, fontFamily:FD, fontSize:16, fontWeight:700 }}>P</span>
        </div>
        <span style={{ fontFamily:FB, fontWeight:600, fontSize:15,
          letterSpacing:"0.06em", color:C.text }}>Vibe Check</span>
      </button>

      {/* Nav links */}
      <div style={{ display:"flex", gap:4 }}>
        {[["products","สินค้า"],["collections","คอลเลกชัน"],["about","เกี่ยวกับ"]].map(([k,l])=>(
          <button key={k} onClick={()=>setPage(k)}
            style={{ fontFamily:FB, fontSize:14, fontWeight:page===k?600:400,
              color:page===k?C.text:C.muted, background:page===k?C.bgAlt:"none",
              border:"none", borderRadius:8, cursor:"pointer",
              padding:"8px 16px", transition:"all 0.2s" }}>{l}</button>
        ))}
      </div>

      {/* Actions */}
      <div style={{ display:"flex", gap:10, alignItems:"center" }}>
        <ThemeToggle />

        {/* Cart */}
        <button onClick={openCart}
          style={{ position:"relative", background:C.card,
            border:`1.5px solid ${C.border}`, borderRadius:8,
            padding:9, cursor:"pointer", display:"flex",
            boxShadow:`0 1px 4px ${C.shadow}`, transition:"all 0.2s" }}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke={C.text} strokeWidth="1.8">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 01-8 0"/>
          </svg>
          {cartCount > 0 && (
            <span style={{ position:"absolute", top:2, right:2, background:C.accent, color:"#fff",
              borderRadius:"50%", width:17, height:17, fontSize:9,
              display:"flex", alignItems:"center", justifyContent:"center",
              fontFamily:FB, fontWeight:700, border:`2px solid ${C.card}` }}>{cartCount}</span>
          )}
        </button>

        <UserMenu onOpenAuth={onOpenAuth} onNavigate={onNavigate}/>
      </div>
    </nav>
  );
}

/* ─── PRODUCT CARD ───────────────────────────────────────────── */
function ProductCard({ product, onAdd, onView }) {
  const C = useTheme();
  const [hov, setHov] = useState(false);
  const [added, setAdded] = useState(false);
  const handleAdd = (e) => {
    e.stopPropagation();
    onAdd(product);
    setAdded(true);
    setTimeout(()=>setAdded(false), 1400);
  };
  return (
    <div onClick={()=>onView(product)}
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{ background:hov?C.cardHover:C.card, borderRadius:14, overflow:"hidden",
        cursor:"pointer", border:`1px solid ${C.border}`,
        boxShadow:hov?`0 20px 48px ${C.shadowMd}`:`0 2px 8px ${C.shadow}`,
        transform:hov?"translateY(-6px)":"none",
        transition:"all 0.28s cubic-bezier(0.4,0,0.2,1)" }}>
      <div style={{ position:"relative", overflow:"hidden" }}>
        <img src={product.img} alt={product.name} style={{ width:"100%", height:220,
          objectFit:"cover", display:"block",
          transform:hov?"scale(1.05)":"scale(1)", transition:"transform 0.45s ease" }} />
        {product.tag && <div style={{ position:"absolute", top:12, left:12 }}><Tag label={product.tag}/></div>}
        {hov && (
          <div style={{ position:"absolute", inset:0, background:"rgba(0,0,0,0.12)",
            display:"flex", alignItems:"center", justifyContent:"center",
            transition:"opacity 0.2s" }}>
            <div style={{ fontFamily:FB, fontSize:12, color:"#fff", fontWeight:600,
              background:"rgba(0,0,0,0.5)", padding:"8px 18px",
              borderRadius:20, backdropFilter:"blur(4px)" }}>ดูรายละเอียด</div>
          </div>
        )}
      </div>
      <div style={{ padding:"16px 18px 18px" }}>
        <div style={{ fontFamily:FB, fontSize:10, color:C.muted, letterSpacing:"0.12em",
          textTransform:"uppercase", marginBottom:4 }}>{product.category}</div>
        <h3 style={{ margin:"0 0 10px", fontFamily:FD, fontSize:18, fontWeight:700, color:C.text }}>{product.name}</h3>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <span style={{ fontFamily:FB, fontSize:16, fontWeight:700, color:C.accent }}>${product.price}</span>
          <button onClick={handleAdd}
            style={{ background:added?"#4caf81":C.bgDark, color:"#fff", border:"none",
              borderRadius:6, padding:"8px 14px", fontFamily:FB, fontSize:12, fontWeight:600,
              cursor:"pointer", transition:"all 0.25s",
              boxShadow:added?`0 4px 12px #4caf8155`:"none" }}>
            {added ? "✓ เพิ่มแล้ว" : "+ ตะกร้า"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── CART DRAWER ────────────────────────────────────────────── */
function CartDrawer({ open, onClose, cart, onRemove, onCheckout }) {
  const C = useTheme();
  const total = cart.reduce((s,i)=>s+i.price*i.qty, 0);
  return (
    <>
      {open && <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.4)", zIndex:150, backdropFilter:"blur(3px)" }}/>}
      <div style={{ position:"fixed", top:0, right:0, bottom:0, width:380,
        background:C.drawerBg, zIndex:200, borderLeft:`1px solid ${C.border}`,
        transform:open?"translateX(0)":"translateX(100%)",
        transition:"transform 0.38s cubic-bezier(0.4,0,0.2,1)",
        boxShadow:open?`-20px 0 60px ${C.shadowLg}`:"none",
        display:"flex", flexDirection:"column" }}>

        <div style={{ padding:"22px 24px", borderBottom:`1px solid ${C.border}`,
          display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div>
            <h3 style={{ margin:0, fontFamily:FD, fontSize:22, color:C.text }}>ตะกร้าของฉัน</h3>
            <p style={{ margin:"4px 0 0", fontFamily:FB, fontSize:12, color:C.muted }}>{cart.length} รายการ</p>
          </div>
          <button onClick={onClose} style={{ background:C.bgAlt, border:`1px solid ${C.border}`,
            borderRadius:"50%", width:34, height:34, cursor:"pointer", color:C.muted,
            fontSize:18, lineHeight:1, display:"flex", alignItems:"center", justifyContent:"center" }}>×</button>
        </div>

        <div style={{ flex:1, overflowY:"auto", padding:"16px 24px" }}>
          {cart.length===0 ? (
            <div style={{ textAlign:"center", paddingTop:80, color:C.muted, fontFamily:FB, fontSize:14 }}>
              <div style={{ fontSize:48, marginBottom:16 }}>🛍️</div>
              <div style={{ fontFamily:FD, fontSize:18, fontWeight:600, color:C.text, marginBottom:8 }}>ตะกร้าว่างอยู่</div>
              <div style={{ fontSize:13 }}>เริ่มช้อปปิ้งเลยสิ!</div>
            </div>
          ) : cart.map(item=>(
            <div key={item.id} style={{ display:"flex", gap:14, paddingBottom:18,
              borderBottom:`1px solid ${C.border}`, marginBottom:18 }}>
              <img src={item.img} alt={item.name}
                style={{ width:68, height:68, objectFit:"cover", borderRadius:8, border:`1px solid ${C.border}` }}/>
              <div style={{ flex:1 }}>
                <div style={{ fontFamily:FB, fontWeight:600, fontSize:14, color:C.text }}>{item.name}</div>
                <div style={{ fontFamily:FB, fontSize:12, color:C.muted, marginTop:3 }}>จำนวน {item.qty}</div>
                <div style={{ fontFamily:FB, fontWeight:700, fontSize:15, color:C.accent, marginTop:5 }}>${item.price*item.qty}</div>
              </div>
              <button onClick={()=>onRemove(item.id)}
                style={{ background:C.bgAlt, border:`1px solid ${C.border}`, borderRadius:6,
                  cursor:"pointer", color:C.muted, fontSize:16,
                  width:28, height:28, display:"flex", alignItems:"center", justifyContent:"center",
                  alignSelf:"flex-start", transition:"all 0.2s" }}
                onMouseEnter={e=>{e.currentTarget.style.background="#fef0f0";e.currentTarget.style.color="#e07070";}}
                onMouseLeave={e=>{e.currentTarget.style.background=C.bgAlt;e.currentTarget.style.color=C.muted;}}>×</button>
            </div>
          ))}
        </div>

        {cart.length>0 && (
          <div style={{ padding:"16px 24px 24px", borderTop:`1px solid ${C.border}` }}>
            <div style={{ display:"flex", justifyContent:"space-between", fontFamily:FB, fontSize:15,
              fontWeight:700, marginBottom:8, color:C.text }}>
              <span>รวมทั้งสิ้น</span>
              <span style={{ color:C.accent, fontSize:18 }}>${total}</span>
            </div>
            <div style={{ fontFamily:FB, fontSize:12, color:C.muted, marginBottom:16 }}>
              ฟรีค่าจัดส่งทั่วประเทศ 🚚
            </div>
            <button onClick={onCheckout} style={{ width:"100%", background:C.bgDark, color:"#fff", border:"none",
              borderRadius:10, padding:"15px 0", fontFamily:FB, fontSize:15, fontWeight:600,
              cursor:"pointer", transition:"opacity 0.2s", letterSpacing:"0.02em" }}
              onMouseEnter={e=>e.currentTarget.style.opacity=0.85}
              onMouseLeave={e=>e.currentTarget.style.opacity=1}>
              ชำระเงิน →
            </button>
          </div>
        )}
      </div>
    </>
  );
}

/* ─── PRODUCT MODAL ──────────────────────────────────────────── */
function ProductModal({ product, onClose, onAdd }) {
  const C = useTheme();
  const [added, setAdded] = useState(false);
  const [qty, setQty] = useState(1);
  const { user } = useAuth();
  if (!product) return null;
  const handleAdd = () => {
    for(let i=0;i<qty;i++) onAdd(product);
    setAdded(true); setTimeout(()=>setAdded(false),1500);
  };
  return (
    <>
      <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.55)",
        zIndex:250, backdropFilter:"blur(4px)" }}/>
      <div style={{ position:"fixed", top:"50%", left:"50%",
        transform:"translate(-50%,-50%)",
        background:C.card, borderRadius:20, zIndex:260,
        width:"min(760px,94vw)", maxHeight:"90vh",
        overflow:"hidden", display:"flex",
        border:`1px solid ${C.border}`,
        boxShadow:`0 40px 120px ${C.shadowLg}` }}>
        <img src={product.img} alt={product.name} style={{ width:"45%", objectFit:"cover" }}/>
        <div style={{ flex:1, padding:"40px 36px", overflowY:"auto",
          display:"flex", flexDirection:"column" }}>
          <button onClick={onClose} style={{ alignSelf:"flex-end", background:C.bgAlt,
            border:`1px solid ${C.border}`, borderRadius:"50%", width:32, height:32,
            cursor:"pointer", color:C.muted, fontSize:18, marginBottom:16,
            display:"flex", alignItems:"center", justifyContent:"center" }}>×</button>
          <div style={{ fontFamily:FB, fontSize:10, letterSpacing:"0.14em", textTransform:"uppercase",
            color:C.accent, fontWeight:700, marginBottom:8 }}>{product.category}</div>
          <h2 style={{ fontFamily:FD, fontSize:28, fontWeight:700, margin:"0 0 6px", color:C.text }}>{product.name}</h2>
          {product.tag && <div style={{ marginBottom:16 }}><Tag label={product.tag}/></div>}
          <div style={{ fontFamily:FB, fontSize:24, fontWeight:700, color:C.accent, marginBottom:20 }}>${product.price}</div>
          <p style={{ fontFamily:FB, fontSize:14, color:C.muted, lineHeight:1.8,
            margin:"0 0 28px", flex:1 }}>{product.desc}</p>

          <div style={{ background:C.bgAlt, borderRadius:10, padding:"14px 16px", marginBottom:24,
            display:"flex", gap:20 }}>
            {["🚚 จัดส่งฟรี","🔄 คืนภายใน 30 วัน","🔒 ปลอดภัย 100%"].map(t=>(
              <span key={t} style={{ fontFamily:FB, fontSize:11, color:C.textSub }}>{t}</span>
            ))}
          </div>

          <div style={{ display:"flex", gap:12, alignItems:"center", marginBottom:20 }}>
            <span style={{ fontFamily:FB, fontSize:13, color:C.textSub, fontWeight:500 }}>จำนวน:</span>
            <div style={{ display:"flex", border:`1.5px solid ${C.border}`, borderRadius:8, overflow:"hidden" }}>
              <button onClick={()=>setQty(q=>Math.max(1,q-1))}
                style={{ background:C.bgAlt, border:"none", cursor:"pointer",
                  padding:"9px 15px", fontSize:16, color:C.text }}>−</button>
              <span style={{ padding:"9px 18px", fontFamily:FB, fontWeight:700, fontSize:15,
                color:C.text, borderLeft:`1px solid ${C.border}`, borderRight:`1px solid ${C.border}` }}>{qty}</span>
              <button onClick={()=>setQty(q=>q+1)}
                style={{ background:C.bgAlt, border:"none", cursor:"pointer",
                  padding:"9px 15px", fontSize:16, color:C.text }}>+</button>
            </div>
          </div>

          <button onClick={handleAdd}
            style={{ width:"100%", background:added?"#4caf81":C.bgDark,
              color:"#fff", border:"none", borderRadius:10, padding:"15px 0",
              fontFamily:FB, fontSize:15, fontWeight:600, cursor:"pointer",
              transition:"all 0.25s", boxShadow:added?`0 8px 24px #4caf8155`:"none" }}>
            {added ? "✓ เพิ่มลงตะกร้าแล้ว!" : "เพิ่มลงตะกร้า"}
          </button>
        </div>
      </div>
    </>
  );
}

/* ─── FOOTER ─────────────────────────────────────────────────── */
function Footer({ setPage }) {
  const C = useTheme();
  return (
    <footer style={{ background:C.bgDark, padding:"64px 5% 36px" }}>
      <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:40, marginBottom:56 }}>
        <div>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:18 }}>
            <div style={{ width:34, height:34, borderRadius:"50%", background:C.accent,
              display:"flex", alignItems:"center", justifyContent:"center" }}>
              <span style={{ fontFamily:FD, color:"#fff", fontWeight:700, fontSize:16 }}>P</span>
            </div>
            <span style={{ fontFamily:FB, fontWeight:600, fontSize:15, color:"#fff" }}>Vibe Check</span>
          </div>
          <p style={{ fontFamily:FB, fontSize:13, color:"#6b6560", lineHeight:1.8, margin:"0 0 20px", maxWidth:240 }}>
            แบรนด์แฟชั่นที่ผสมผสานความงามของ Mediterranean กับจิตวิญญาณไทย
          </p>
          <div style={{ display:"flex", gap:10 }}>
            {["📸","👥","💬"].map((i,idx)=>(
              <div key={idx} style={{ width:34, height:34, borderRadius:8, background:"#2a2724",
                display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer",
                fontSize:14, transition:"background 0.2s" }}
                onMouseEnter={e=>e.currentTarget.style.background=C.accent}
                onMouseLeave={e=>e.currentTarget.style.background="#2a2724"}>{i}</div>
            ))}
          </div>
        </div>
        {[
          { title:"ลิงก์", links:[["สินค้า","products"],["คอลเลกชัน","collections"],["เกี่ยวกับ","about"]] },
          
          { title:"ติดตาม", links:[["Instagram","#"],["Facebook","#"],["LINE","#"]] },
        ].map(col=>(
          <div key={col.title}>
            <div style={{ fontFamily:FB, fontSize:11, letterSpacing:"0.15em", textTransform:"uppercase",
              color:C.accent, fontWeight:700, marginBottom:20 }}>{col.title}</div>
            {col.links.map(([label,target])=>(
              <div key={label} style={{ marginBottom:12 }}>
                <button onClick={()=>{ if(target!=="#") setPage(target); }}
                  style={{ fontFamily:FB, fontSize:13, color:"#6b6560",
                    background:"none", border:"none", cursor:"pointer", padding:0,
                    transition:"color 0.2s" }}
                  onMouseEnter={e=>e.currentTarget.style.color="#fff"}
                  onMouseLeave={e=>e.currentTarget.style.color="#6b6560"}>{label}</button>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ borderTop:"1px solid rgba(255,255,255,0.07)", paddingTop:28,
        display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:12 }}>
        <span style={{ fontFamily:FB, fontSize:12, color:"#6b6560" }}>© 2025 Vibe Check</span>
        <span style={{ fontFamily:FB, fontSize:12, color:"#6b6560" }}>นโยบายความเป็นส่วนตัว · เงื่อนไขการใช้งาน</span>
      </div>
    </footer>
  );
}

/* ═══════════════ HERO CAROUSEL ═══════════════════════════════ */
const HERO_SLIDES = [
  { id:1, label:"คอลเลกชันใหม่", name:"Ibiza Collection", price:225, tag:"แว่นตา", img:"https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=700&q=80", mini:"https://images.unsplash.com/photo-1508296695146-257a814070b4?w=300&q=80", miniName:"Valentina", miniPrice:189 },
  { id:2, label:"ยอดนิยม",       name:"Riviera Mini Bag", price:265, tag:"กระเป๋า", img:"https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=700&q=80", mini:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&q=80", miniName:"Capri Tote", miniPrice:195 },
  { id:3, label:"ลิมิเต็ด",      name:"Siena Linen Dress",price:320, tag:"เสื้อผ้า", img:"https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=700&q=80", mini:"https://th.bing.com/th/id/OIP.pLS_yDyXih5yvZVzyKNCQgAAAA?w=188&h=290&c=7&r=0&o=7&dpr=1.4&pid=1.7&rm=3", miniName:"Florence Blouse", miniPrice:185 },
  { id:4, label:"ซัมเมอร์",      name:"Santorini Sandals",price:175, tag:"รองเท้า", img:"https://images.unsplash.com/photo-1603487742131-4160ec999306?w=700&q=80", mini:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300&q=80", miniName:"Aix Mules", miniPrice:245 },
  { id:5, label:"บิวตี้",        name:"Soleil Fragrance", price:295, tag:"บิวตี้", img:"https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=700&q=80", mini:"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=300&q=80", miniName:"Rosa Serum", miniPrice:128 },
];

function HeroCarousel() {
  const C = useTheme();
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);
  const [animKey, setAnimKey] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState(0);
  const timerRef = useRef(null);

  const go = (nextIdx, direction=1) => {
    setDir(direction);
    setAnimKey(k=>k+1);
    setIdx((nextIdx+HERO_SLIDES.length)%HERO_SLIDES.length);
  };
  const next = () => go(idx+1, 1);
  const prev_ = () => go(idx-1, -1);

  useEffect(()=>{
    timerRef.current = setInterval(()=>{
      setIdx(cur=>{ setDir(1); setAnimKey(k=>k+1); return (cur+1)%HERO_SLIDES.length; });
    }, 4200);
    return ()=>clearInterval(timerRef.current);
  },[]);

  const onDragStart=(e)=>{ setDragging(true); setDragStart(e.type==="touchstart"?e.touches[0].clientX:e.clientX); clearInterval(timerRef.current); };
  const onDragEnd=(e)=>{ if(!dragging)return; setDragging(false); const x=e.type==="touchend"?e.changedTouches[0].clientX:e.clientX; const delta=x-dragStart; if(Math.abs(delta)>40) delta<0?next():prev_(); };

  const slide = HERO_SLIDES[idx];

  return (
    <div style={{ position:"relative", height:580, userSelect:"none", cursor:dragging?"grabbing":"grab" }}
      onMouseDown={onDragStart} onMouseUp={onDragEnd} onMouseLeave={()=>setDragging(false)}
      onTouchStart={onDragStart} onTouchEnd={onDragEnd}>
      <style>{`
        @keyframes slideInRight { from{opacity:0;transform:translateX(60px) scale(0.96)}to{opacity:1;transform:none} }
        @keyframes slideInLeft  { from{opacity:0;transform:translateX(-60px) scale(0.96)}to{opacity:1;transform:none} }
        @keyframes floatUp      { from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none} }
        @keyframes popIn        { from{opacity:0;transform:scale(0.8)}to{opacity:1;transform:scale(1)} }
        @keyframes pulse        { 0%,100%{transform:scale(1)}50%{transform:scale(1.06)} }
        .hero-main { animation:${dir>0?"slideInRight":"slideInLeft"} 0.5s cubic-bezier(0.4,0,0.2,1) both }
        .hero-mini { animation:floatUp 0.6s 0.14s ease both }
        .hero-badge { animation:popIn 0.4s 0.28s cubic-bezier(0.34,1.56,0.64,1) both }
        .hero-cart  { animation:floatUp 0.5s 0.07s ease both }
        .hdot-act   { animation:pulse 1.8s infinite }
      `}</style>

      {/* Main Card */}
      <div key={`m-${animKey}`} className="hero-main"
        style={{ position:"absolute", right:0, top:"6%", width:310,
          borderRadius:20, overflow:"hidden", background:"#1c1917",
          boxShadow:"0 40px 100px rgba(0,0,0,0.4)", border:"1px solid #2a2724" }}>
        <div style={{ position:"relative" }}>
          <img src={slide.img} alt={slide.name} style={{ width:"100%", height:250, objectFit:"cover", display:"block" }}/>
          <div style={{ position:"absolute", inset:0, background:"linear-gradient(to bottom,transparent 40%,rgba(0,0,0,0.55))" }}/>
          <span style={{ position:"absolute", top:12, left:12,
            fontFamily:FB, fontSize:9, fontWeight:700, background:C.accent,
            color:"#fff", padding:"3px 10px", borderRadius:20,
            letterSpacing:"0.08em", textTransform:"uppercase" }}>{slide.tag}</span>
          <div style={{ position:"absolute", top:12, right:12, display:"flex", gap:5 }}>
            {[["←",prev_],["→",next]].map(([ch,fn])=>(
              <button key={ch} onClick={e=>{e.stopPropagation();fn();}}
                style={{ width:28, height:28, borderRadius:"50%", background:"rgba(255,255,255,0.15)",
                  border:"1px solid rgba(255,255,255,0.25)", color:"#fff", fontSize:13,
                  cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center",
                  backdropFilter:"blur(6px)", transition:"background 0.2s" }}
                onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.3)"}
                onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,0.15)"}>{ch}</button>
            ))}
          </div>
        </div>
        <div style={{ padding:"20px 22px 24px" }}>
          <div style={{ fontFamily:FB, fontSize:10, letterSpacing:"0.16em", textTransform:"uppercase", color:C.accent, marginBottom:6 }}>{slide.label}</div>
          <div style={{ fontFamily:FD, fontSize:20, fontWeight:700, color:"#f0ede8", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{slide.name}</div>
          <div style={{ fontFamily:FB, fontSize:18, fontWeight:700, color:C.accent, marginTop:8 }}>${slide.price}</div>
        </div>
      </div>

      {/* Mini Card */}
      <div key={`mi-${animKey}`} className="hero-mini"
        style={{ position:"absolute", left:"2%", bottom:"14%", width:192,
          background:C.card, borderRadius:14, boxShadow:`0 16px 48px ${C.shadowMd}`,
          overflow:"hidden", border:`1px solid ${C.border}` }}>
        <img src={slide.mini} alt={slide.miniName} style={{ width:"100%", height:130, objectFit:"cover", display:"block" }}/>
        <div style={{ padding:"12px 14px" }}>
          <div style={{ fontFamily:FD, fontSize:15, fontWeight:700, color:C.text }}>{slide.miniName}</div>
          <div style={{ fontFamily:FB, fontSize:14, color:C.accent, fontWeight:700, marginTop:4 }}>${slide.miniPrice}</div>
        </div>
      </div>

      {/* Cart Widget */}
      <div key={`c-${animKey}`} className="hero-cart"
        style={{ position:"absolute", left:"6%", top:"6%",
          background:C.card, borderRadius:14, boxShadow:`0 8px 32px ${C.shadow}`,
          padding:"16px 18px", width:198, fontFamily:FB, fontSize:13,
          border:`1px solid ${C.border}` }}>
        <div style={{ fontWeight:600, marginBottom:10, color:C.text }}>ตะกร้าของฉัน (2)</div>
        <div style={{ display:"flex", justifyContent:"space-between", color:C.muted, marginBottom:4, fontSize:12 }}>
          <span>Francesca × 2</span><span>$320</span>
        </div>
        <div style={{ borderTop:`1px solid ${C.border}`, marginTop:8, paddingTop:8,
          display:"flex", justifyContent:"space-between", fontWeight:700 }}>
          <span style={{ color:C.text }}>รวม</span><span style={{ color:C.accent }}>$320</span>
        </div>
      </div>

      {/* Badge */}
      <div key={`b-${animKey}`} className="hero-badge"
        style={{ position:"absolute", right:"4%", bottom:"22%",
          width:84, height:84, borderRadius:"50%", background:C.accent,
          display:"flex", alignItems:"center", justifyContent:"center",
          boxShadow:`0 8px 28px ${C.accent}77` }}>
        <div style={{ fontFamily:FB, fontSize:9, color:"#fff", textAlign:"center", lineHeight:1.6, padding:6 }}>
          สินค้า<br/>ใหม่ล่าสุด<br/>2025 ✦
        </div>
      </div>

      {/* Dots */}
      <div style={{ position:"absolute", right:0, bottom:-28, display:"flex", gap:7, justifyContent:"center", width:310 }}>
        {HERO_SLIDES.map((_,i)=>(
          <button key={i} onClick={e=>{e.stopPropagation();go(i,i>idx?1:-1);}}
            className={i===idx?"hdot-act":""}
            style={{ width:i===idx?22:7, height:7, borderRadius:20,
              background:i===idx?C.accent:C.border,
              border:"none", cursor:"pointer", padding:0, transition:"all 0.35s" }}/>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════ PAGES ═══════════════════════════════════════ */

function HomePage({ setPage, onAdd, onViewProduct }) {
  const C = useTheme();
  return (
    <div>
      {/* HERO */}
      <section style={{ minHeight:"100vh",
        background:C.mode==="dark"
          ?`linear-gradient(145deg,${C.bg} 55%,${C.bgAlt} 100%)`
          :`linear-gradient(145deg,${C.bg} 55%,${C.warm} 100%)`,
        display:"grid", gridTemplateColumns:"1fr 1fr",
        alignItems:"center", padding:"80px 5% 60px", gap:40,
        position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:"5%", right:"20%", width:560, height:560,
          borderRadius:"50%", background:`radial-gradient(circle,${C.accent}18 0%,transparent 70%)`,
          pointerEvents:"none" }}/>
        <div style={{ position:"relative", zIndex:1 }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:8,
            fontFamily:FB, fontSize:11, fontWeight:600, letterSpacing:"0.18em",
            textTransform:"uppercase", color:C.accent,
            padding:"6px 16px", border:`1px solid ${C.accent}44`,
            borderRadius:20, marginBottom:28, background:`${C.accent}11` }}>
            <span style={{ width:6, height:6, borderRadius:"50%", background:C.accent }}/>
            คอลเลกชันใหม่ 2025
          </div>
          <h1 style={{ fontFamily:FD, fontSize:"clamp(2.6rem,5vw,4.2rem)", fontWeight:700,
            lineHeight:1.1, margin:"0 0 24px", color:C.text }}>
            สร้างร้านค้าออนไลน์<br/>
            <span style={{ color:C.accent }}>และขยายธุรกิจ</span><br/>
            eCommerce ของคุณ
          </h1>
          <p style={{ fontFamily:FB, fontSize:16, lineHeight:1.8, color:C.muted,
            margin:"0 0 40px", maxWidth:440 }}>
            ด้วยฟังก์ชันต่างๆ ในแพลตฟอร์มของเรา คุณสามารถปรับแต่งหน้าร้านออนไลน์
            และสร้างแบรนด์ที่คุณรักได้อย่างง่ายดาย
          </p>
          <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
            <Btn onClick={()=>setPage("products")} variant="dark">เริ่มช้อปเลย →</Btn>
            <Btn onClick={()=>setPage("collections")} variant="outline">ดูคอลเลกชัน</Btn>
          </div>
          <div style={{ display:"flex", gap:40, marginTop:56 }}>
            {[["40+","สกุลเงิน"],["100K+","ร้านค้า"],["24/7","ซัพพอร์ต"]].map(([n,l])=>(
              <div key={l}>
                <div style={{ fontFamily:FD, fontSize:28, fontWeight:700, color:C.text }}>{n}</div>
                <div style={{ fontFamily:FB, fontSize:12, color:C.muted, marginTop:2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        <HeroCarousel />
      </section>

      {/* Features Strip */}
      <section style={{ background:C.bgDark, padding:"26px 5%" }}>
        <div style={{ display:"flex", justifyContent:"center", gap:"5%", flexWrap:"wrap" }}>
          {["🚚 จัดส่งฟรีทั่วประเทศ","🔄 คืนสินค้าภายใน 30 วัน","🔒 ชำระเงินปลอดภัย 100%","💬 ซัพพอร์ต 24/7"].map(t=>(
            <span key={t} style={{ fontFamily:FB, fontSize:13, color:"#c8c2ba", letterSpacing:"0.03em" }}>{t}</span>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section style={{ padding:"90px 5%" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom:48 }}>
          <div>
            <div style={{ fontFamily:FB, fontSize:11, letterSpacing:"0.18em", textTransform:"uppercase",
              color:C.accent, fontWeight:700, marginBottom:10 }}>ยอดนิยม</div>
            <h2 style={{ margin:0, fontFamily:FD, fontSize:"2.2rem", fontWeight:700, color:C.text }}>สินค้าแนะนำ</h2>
          </div>
          <button onClick={()=>setPage("products")}
            style={{ fontFamily:FB, fontSize:14, color:C.accent, background:"none",
              border:`1px solid ${C.accent}`, borderRadius:8,
              padding:"9px 20px", cursor:"pointer", transition:"all 0.2s" }}
            onMouseEnter={e=>{e.currentTarget.style.background=C.accent;e.currentTarget.style.color="#fff";}}
            onMouseLeave={e=>{e.currentTarget.style.background="none";e.currentTarget.style.color=C.accent;}}>
            ดูทั้งหมด →
          </button>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(230px,1fr))", gap:24 }}>
          {PRODUCTS.slice(0,4).map(p=><ProductCard key={p.id} product={p} onAdd={onAdd} onView={onViewProduct}/>)}
        </div>
      </section>

      {/* Collections Preview */}
      <section style={{ padding:"0 5% 90px" }}>
        <div style={{ marginBottom:48 }}>
          <div style={{ fontFamily:FB, fontSize:11, letterSpacing:"0.18em", textTransform:"uppercase",
            color:C.accent, fontWeight:700, marginBottom:10 }}>คอลเลกชัน</div>
          <h2 style={{ margin:0, fontFamily:FD, fontSize:"2.2rem", fontWeight:700, color:C.text }}>คัดสรรเพื่อคุณ</h2>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr", gap:20, height:380 }}>
          {COLLECTIONS.map((c,i)=>(
            <div key={c.name} onClick={()=>setPage("collections")}
              style={{ position:"relative", borderRadius:16, overflow:"hidden", cursor:"pointer" }}>
              <img src={c.img} alt={c.name} style={{ width:"100%", height:"100%", objectFit:"cover",
                display:"block", transition:"transform 0.45s ease" }}
                onMouseEnter={e=>e.target.style.transform="scale(1.06)"}
                onMouseLeave={e=>e.target.style.transform="scale(1)"}/>
              <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top,rgba(0,0,0,0.72) 0%,transparent 55%)" }}/>
              <div style={{ position:"absolute", bottom:20, left:20, right:20 }}>
                <div style={{ fontFamily:FB, fontSize:10, letterSpacing:"0.12em",
                  textTransform:"uppercase", color:C.accent, marginBottom:4 }}>{c.season}</div>
                <div style={{ fontFamily:FD, fontSize:i===0?22:16, fontWeight:700, color:"#fff" }}>{c.name}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section style={{ margin:"0 5% 90px", borderRadius:20, overflow:"hidden",
        position:"relative", background:C.bgDark, padding:"64px 6%",
        display:"flex", alignItems:"center", justifyContent:"space-between", gap:40 }}>
        <div style={{ position:"absolute", right:"-60px", top:"-60px",
          width:380, height:380, borderRadius:"50%", background:`${C.accent}14` }}/>
        <div style={{ position:"relative" }}>
          <div style={{ fontFamily:FB, fontSize:11, letterSpacing:"0.16em", textTransform:"uppercase",
            color:C.accent, fontWeight:700, marginBottom:16 }}>⏰ ออฟเฟอร์พิเศษ</div>
          <h2 style={{ margin:"0 0 10px", color:"#f0ede8", fontFamily:FD, fontSize:"2rem", fontWeight:700 }}>ลด 20% ทุกสินค้า</h2>
          <p style={{ color:"#8a8078", fontFamily:FB, fontSize:14, margin:0 }}>
            ใช้โค้ด <strong style={{ color:C.accent }}>POM2025</strong> ที่หน้าชำระเงิน · หมดเขต 28 ก.พ. 68
          </p>
        </div>
        <div style={{ position:"relative" }}>
          <Btn onClick={()=>setPage("products")} variant="accent">ช้อปเลย</Btn>
        </div>
      </section>
    </div>
  );
}

function ProductsPage({ onAdd, onViewProduct }) {
  const C = useTheme();
  const [cat, setCat] = useState("ทั้งหมด");
  const [sort, setSort] = useState("default");
  const [search, setSearch] = useState("");
  const cats = ["ทั้งหมด", ...Array.from(new Set(PRODUCTS.map(p=>p.category)))];
  let list = cat==="ทั้งหมด" ? PRODUCTS : PRODUCTS.filter(p=>p.category===cat);
  if (search) list=list.filter(p=>p.name.toLowerCase().includes(search.toLowerCase())||p.desc.includes(search));
  if (sort==="low") list=[...list].sort((a,b)=>a.price-b.price);
  if (sort==="high") list=[...list].sort((a,b)=>b.price-a.price);
  return (
    <div style={{ paddingTop:80, minHeight:"100vh", background:C.bg }}>
      <div style={{ padding:"52px 5% 36px", borderBottom:`1px solid ${C.border}` }}>
        <div style={{ fontFamily:FB, fontSize:11, letterSpacing:"0.18em",
          textTransform:"uppercase", color:C.accent, fontWeight:700, marginBottom:10 }}>คาตาล็อก</div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", flexWrap:"wrap", gap:16 }}>
          <div>
            <h1 style={{ margin:"0 0 6px", fontFamily:FD, fontSize:"2.4rem", fontWeight:700, color:C.text }}>สินค้าทั้งหมด</h1>
            <p style={{ fontFamily:FB, fontSize:14, color:C.muted, margin:0 }}>{list.length} รายการ</p>
          </div>
          {/* Search */}
          <div style={{ position:"relative" }}>
            <span style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)",
              fontSize:14, color:C.muted }}>🔍</span>
            <input value={search} onChange={e=>setSearch(e.target.value)}
              placeholder="ค้นหาสินค้า..."
              style={{ fontFamily:FB, fontSize:13, color:C.text, background:C.inputBg,
                border:`1.5px solid ${C.border}`, borderRadius:10, padding:"10px 16px 10px 36px",
                width:220, outline:"none", transition:"border-color 0.2s" }}
              onFocus={e=>e.target.style.borderColor=C.accent}
              onBlur={e=>e.target.style.borderColor=C.border}/>
          </div>
        </div>
      </div>
      <div style={{ padding:"20px 5%", display:"flex", justifyContent:"space-between",
        alignItems:"center", flexWrap:"wrap", gap:12 }}>
        <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
          {cats.map(c=>(
            <button key={c} onClick={()=>setCat(c)}
              style={{ fontFamily:FB, fontSize:13, fontWeight:cat===c?600:400,
                background:cat===c?C.bgDark:"transparent",
                color:cat===c?"#fff":C.muted,
                border:`1.5px solid ${cat===c?C.bgDark:C.border}`,
                borderRadius:20, padding:"7px 18px", cursor:"pointer", transition:"all 0.2s" }}>{c}</button>
          ))}
        </div>
        <select value={sort} onChange={e=>setSort(e.target.value)}
          style={{ fontFamily:FB, fontSize:13, color:C.text, background:C.inputBg,
            border:`1.5px solid ${C.border}`, borderRadius:8, padding:"9px 14px",
            cursor:"pointer", outline:"none" }}>
          <option value="default">เรียงตาม: ค่าเริ่มต้น</option>
          <option value="low">ราคา: ต่ำ → สูง</option>
          <option value="high">ราคา: สูง → ต่ำ</option>
        </select>
      </div>
      <div style={{ padding:"16px 5% 80px" }}>
        {list.length===0 ? (
          <div style={{ textAlign:"center", paddingTop:80, color:C.muted, fontFamily:FB }}>
            <div style={{ fontSize:40, marginBottom:12 }}>🔍</div>
            <div style={{ fontFamily:FD, fontSize:20, color:C.text }}>ไม่พบสินค้าที่ค้นหา</div>
          </div>
        ) : (
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(230px,1fr))", gap:24 }}>
            {list.map(p=><ProductCard key={p.id} product={p} onAdd={onAdd} onView={onViewProduct}/>)}
          </div>
        )}
      </div>
    </div>
  );
}

function CollectionsPage({ setPage }) {
  const C = useTheme();
  return (
    <div style={{ paddingTop:80, minHeight:"100vh", background:C.bg }}>
      <div style={{ padding:"52px 5% 40px" }}>
        <div style={{ fontFamily:FB, fontSize:11, letterSpacing:"0.18em", textTransform:"uppercase",
          color:C.accent, fontWeight:700, marginBottom:10 }}>คัดสรรพิเศษ</div>
        <h1 style={{ margin:"0 0 6px", fontFamily:FD, fontSize:"2.4rem", fontWeight:700, color:C.text }}>คอลเลกชันทั้งหมด</h1>
      </div>
      {COLLECTIONS.map((col,idx)=>(
        <section key={col.name} style={{ display:"grid", gridTemplateColumns:"1fr 1fr",
          margin:"0 5% 56px", borderRadius:20, overflow:"hidden",
          boxShadow:`0 8px 40px ${C.shadowMd}`,
          direction:idx%2!==0?"rtl":"ltr", minHeight:370, border:`1px solid ${C.border}` }}>
          <div style={{ direction:"ltr" }}>
            <img src={col.img} alt={col.name} style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}/>
          </div>
          <div style={{ direction:"ltr",
            background:idx%2===0?C.bgDark:C.warm,
            padding:"56px 48px", display:"flex", flexDirection:"column", justifyContent:"center" }}>
            <div style={{ fontFamily:FB, fontSize:11, letterSpacing:"0.16em", textTransform:"uppercase",
              color:C.accent, fontWeight:700, marginBottom:14 }}>{col.season}</div>
            <h2 style={{ margin:"0 0 16px", fontFamily:FD, fontSize:"2rem", fontWeight:700,
              color:idx%2===0?"#f0ede8":C.text }}>{col.name}</h2>
            <p style={{ fontFamily:FB, fontSize:15, color:idx%2===0?"#8a8078":C.muted,
              lineHeight:1.75, margin:"0 0 32px" }}>{col.desc}</p>
            <div style={{ fontFamily:FB, fontSize:13, color:idx%2===0?"#8a8078":C.muted, marginBottom:28 }}>
              {col.count} รายการ
            </div>
            <Btn variant={idx%2===0?"accent":"dark"} onClick={()=>setPage("products")}>ดูสินค้าในคอลเลกชัน →</Btn>
          </div>
        </section>
      ))}
      <div style={{ padding:"0 5% 80px" }}>
        <h2 style={{ margin:"0 0 36px", fontFamily:FD, fontSize:"2rem", fontWeight:700, color:C.text }}>ไฮไลต์สินค้า</h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:24 }}>
          {PRODUCTS.slice(0,4).map(p=><ProductCard key={p.id} product={p} onAdd={()=>{}} onView={()=>{}}/>)}
        </div>
      </div>
    </div>
  );
}

function AboutPage({ setPage }) {
  const C = useTheme();
  const team = [
    { name:"ปลื้ม", role:"CEO & Founder", img:"/public/imgs/2e4b8931-7fc3-4384-88da-e1488ed1d9ac.jpg" },
    { name:"มิก",  role:"Head of Design",   img:"/public/imgs/c3508fc4-fa94-43ab-b603-2f6a33a60d2f.jpg" },
    { name:"เซน",  role:"Marketing Director",img:"/public/imgs/999cb13d-31c6-4d64-86c4-05004dacdf78.jpg" },
  ];
  return (
    <div style={{ paddingTop:80, minHeight:"100vh", background:C.bg }}>
      <section style={{ background:C.bgDark, padding:"100px 5%", textAlign:"center", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, backgroundImage:`radial-gradient(circle at 50% 50%,${C.accent}15 0%,transparent 65%)` }}/>
        <div style={{ position:"relative" }}>
          <div style={{ fontFamily:FB, fontSize:11, letterSpacing:"0.18em", textTransform:"uppercase",
            color:C.accent, fontWeight:700, marginBottom:18 }}>เรื่องราวของเรา</div>
          <h1 style={{ fontFamily:FD, fontSize:"3rem", fontWeight:700, color:"#f0ede8",
            margin:"0 auto 20px", maxWidth:640, lineHeight:1.2 }}>
            แรงบันดาลใจจากความ<span style={{ color:C.accent }}>งดงาม</span>ของธรรมชาติ
          </h1>
          <p style={{ fontFamily:FB, fontSize:16, color:"#8a8078", maxWidth:540, margin:"0 auto", lineHeight:1.8 }}>
            Vibe Check เกิดขึ้นจากความฝันของคนสามคนที่อยากสร้างแบรนด์แฟชั่นที่ผสมผสาน
            ความงามแบบ Mediterranean กับจิตวิญญาณความเป็นไทย
          </p>
        </div>
      </section>

      <section style={{ padding:"90px 5%" }}>
        <div style={{ textAlign:"center", marginBottom:56 }}>
          <div style={{ fontFamily:FB, fontSize:11, letterSpacing:"0.18em", textTransform:"uppercase",
            color:C.accent, fontWeight:700, marginBottom:10 }}>ค่านิยม</div>
          <h2 style={{ fontFamily:FD, fontSize:"2.2rem", fontWeight:700, margin:0, color:C.text }}>สิ่งที่เราเชื่อ</h2>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:28 }}>
          {[
            { icon:"✦", title:"คุณภาพไม่ประนีประนอม", body:"วัตถุดิบทุกชิ้นถูกคัดสรรมาอย่างพิถีพิถัน ผ่านกระบวนการผลิตที่ใส่ใจในทุกรายละเอียด" },
            { icon:"♻", title:"ยั่งยืนและรับผิดชอบ", body:"เราใช้วัสดุที่เป็นมิตรต่อสิ่งแวดล้อม และสนับสนุนชุมชนช่างฝีมือท้องถิ่น" },
            { icon:"❤", title:"รักในสิ่งที่ทำ", body:"ทีมงานทุกคนทำงานด้วยความรักและหลงใหลในแฟชั่น นั่นคือสิ่งที่ทำให้เราแตกต่าง" },
          ].map(v=>(
            <div key={v.title} style={{ background:C.card, borderRadius:16, padding:"36px 32px",
              boxShadow:`0 4px 24px ${C.shadow}`, border:`1px solid ${C.border}` }}>
              <div style={{ fontSize:28, marginBottom:18, color:C.accent }}>{v.icon}</div>
              <h3 style={{ fontFamily:FD, fontSize:20, fontWeight:700, margin:"0 0 12px", color:C.text }}>{v.title}</h3>
              <p style={{ fontFamily:FB, fontSize:14, color:C.muted, lineHeight:1.8, margin:0 }}>{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding:"0 5% 90px" }}>
        <div style={{ textAlign:"center", marginBottom:52 }}>
          <div style={{ fontFamily:FB, fontSize:11, letterSpacing:"0.18em", textTransform:"uppercase",
            color:C.accent, fontWeight:700, marginBottom:10 }}>ทีมงาน</div>
          <h2 style={{ fontFamily:FD, fontSize:"2.2rem", fontWeight:700, margin:0, color:C.text }}>คนที่อยู่เบื้องหลัง</h2>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:28, maxWidth:740, margin:"0 auto" }}>
          {team.map(m=>(
            <div key={m.name} style={{ textAlign:"center" }}>
              <div style={{ width:120, height:120, borderRadius:"50%", overflow:"hidden",
                margin:"0 auto 16px", border:`3px solid ${C.border}` }}>
                <img src={m.img} alt={m.name} style={{ width:"100%", height:"100%", objectFit:"cover" }}/>
              </div>
              <div style={{ fontFamily:FD, fontSize:17, fontWeight:700, marginBottom:4, color:C.text }}>{m.name}</div>
              <div style={{ fontFamily:FB, fontSize:12, color:C.accent, textTransform:"uppercase", letterSpacing:"0.1em" }}>{m.role}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background:C.bgDark, padding:"80px 5%", textAlign:"center" }}>
        <h2 style={{ fontFamily:FD, fontSize:"2rem", fontWeight:700, color:"#f0ede8", margin:"0 0 16px" }}>พร้อมเริ่มต้นแล้วหรือยัง?</h2>
        <p style={{ fontFamily:FB, fontSize:15, color:"#8a8078", margin:"0 0 36px" }}>
          ค้นพบสินค้าที่ใช่สำหรับคุณในคอลเลกชันล่าสุดของเรา
        </p>
        <Btn variant="accent" onClick={()=>setPage("products")}>ช้อปเลย →</Btn>
      </section>
    </div>
  );
}

/* ─── CHECKOUT FIELD ─────────────────────────────────────────── */
function CheckoutField({ label, fieldKey, placeholder, type="text", maxLen, hint, value, onChange, errors, C }) {
  return (
    <div style={{marginBottom:16}}>
      <label style={{fontFamily:"'DM Sans', Helvetica, sans-serif",fontSize:12,fontWeight:600,color:C.textSub,display:"block",marginBottom:5}}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        maxLength={maxLen}
        style={{width:"100%",fontFamily:"'DM Sans', Helvetica, sans-serif",fontSize:14,color:C.text,background:C.inputBg,
          border:`1.5px solid ${errors[fieldKey]?"#e07070":C.border}`,borderRadius:8,padding:"12px 14px",
          outline:"none",transition:"border-color 0.2s"}}
        onFocus={e=>e.target.style.borderColor=errors[fieldKey]?"#e07070":C.accent}
        onBlur={e=>e.target.style.borderColor=errors[fieldKey]?"#e07070":C.border}
      />
      {errors[fieldKey] && <div style={{fontFamily:"'DM Sans', Helvetica, sans-serif",fontSize:11,color:"#e07070",marginTop:4}}>{errors[fieldKey]}</div>}
      {hint && !errors[fieldKey] && <div style={{fontFamily:"'DM Sans', Helvetica, sans-serif",fontSize:11,color:C.muted,marginTop:4}}>{hint}</div>}
    </div>
  );
}

/* ─── CHECKOUT PAGE ──────────────────────────────────────────── */
const VALID_COUPONS = {
  "VIBE2025": { discount: 0.20, label: "ลด 20%" },
  "POM2025":  { discount: 0.20, label: "ลด 20%" },
};

function CheckoutPage({ cart, onRemove, onComplete, setPage }) {
  const C = useTheme();
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: user?.name || "", email: user?.email || "",
    phone:"", address:"", city:"", zip:"",
    card:"", expiry:"", cvv:"", cardName:""
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState("");
  const set = k => e => setForm(prev=>({...prev,[k]:e.target.value}));
  const subtotal = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const discountAmt = appliedCoupon ? Math.round(subtotal * appliedCoupon.discount) : 0;
  const total = subtotal - discountAmt;

  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) { setCouponError("กรุณากรอกโค้ดส่วนลด"); return; }
    const coupon = VALID_COUPONS[code];
    if (!coupon) { setCouponError("โค้ดไม่ถูกต้องหรือหมดอายุแล้ว ❌"); setAppliedCoupon(null); return; }
    if (appliedCoupon && appliedCoupon.code === code) { setCouponError("ใช้โค้ดนี้ไปแล้ว"); return; }
    setAppliedCoupon({ ...coupon, code });
    setCouponError("");
  };

  const removeCoupon = () => { setAppliedCoupon(null); setCouponInput(""); setCouponError(""); };

  const validateStep1 = () => {
    const e={};
    if(!form.name.trim()) e.name="กรุณากรอกชื่อ";
    if(!form.email.trim()) e.email="กรุณากรอกอีเมล";
    if(!form.phone.trim()) e.phone="กรุณากรอกเบอร์โทร";
    if(!form.address.trim()) e.address="กรุณากรอกที่อยู่";
    if(!form.city.trim()) e.city="กรุณากรอกจังหวัด";
    setErrors(e);
    return Object.keys(e).length===0;
  };

  const validateStep2 = () => {
    const e={};
    if(!form.card.trim()||form.card.replace(/\s/g,"").length<16) e.card="หมายเลขบัตรไม่ถูกต้อง";
    if(!form.expiry.trim()) e.expiry="กรุณากรอกวันหมดอายุ";
    if(!form.cvv.trim()||form.cvv.length<3) e.cvv="CVV ไม่ถูกต้อง";
    if(!form.cardName.trim()) e.cardName="กรุณากรอกชื่อบนบัตร";
    setErrors(e);
    return Object.keys(e).length===0;
  };

  const handleNext = async () => {
    if(step===1 && !validateStep1()) return;
    if(step===2) {
      if(!validateStep2()) return;
      setLoading(true);
      await new Promise(r=>setTimeout(r,1800));
      setLoading(false);
      setStep(3);
      onComplete();
      return;
    }
    setStep(s=>s+1);
  };

  if(step===3) return (
    <div style={{minHeight:"100vh",paddingTop:100,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"100px 5% 80px"}}>
      <div style={{maxWidth:480,width:"100%",textAlign:"center"}}>
        <div style={{width:80,height:80,borderRadius:"50%",background:"#4caf81",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 24px",boxShadow:"0 8px 32px #4caf8155",fontSize:36}}>✓</div>
        <h2 style={{fontFamily:FD,fontSize:32,fontWeight:700,color:C.text,margin:"0 0 12px"}}>ชำระเงินสำเร็จ!</h2>
        <p style={{fontFamily:FB,fontSize:15,color:C.muted,lineHeight:1.7,margin:"0 0 8px"}}>ขอบคุณที่ช้อปกับ Vibe Check 🌿</p>
        <p style={{fontFamily:FB,fontSize:14,color:C.muted,margin:"0 0 36px"}}>เราจะส่งอีเมลยืนยันไปที่ <strong style={{color:C.text}}>{form.email}</strong></p>
        <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:14,padding:"20px 24px",marginBottom:32,textAlign:"left"}}>
          <div style={{fontFamily:FB,fontSize:12,fontWeight:600,color:C.muted,textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:12}}>สรุปคำสั่งซื้อ</div>
          {cart.map(i=>(
            <div key={i.id} style={{display:"flex",justifyContent:"space-between",fontFamily:FB,fontSize:13,color:C.text,marginBottom:8}}>
              <span>{i.name} × {i.qty}</span><span style={{color:C.accent}}>${i.price*i.qty}</span>
            </div>
          ))}
          {appliedCoupon && (
            <div style={{display:"flex",justifyContent:"space-between",fontFamily:FB,fontSize:13,color:"#4caf81",marginBottom:4}}>
              <span>ส่วนลด ({appliedCoupon.code})</span><span>-${discountAmt}</span>
            </div>
          )}
          <div style={{borderTop:`1px solid ${C.border}`,marginTop:12,paddingTop:12,display:"flex",justifyContent:"space-between",fontFamily:FB,fontSize:15,fontWeight:700,color:C.text}}>
            <span>รวมทั้งสิ้น</span><span style={{color:C.accent}}>${total}</span>
          </div>
        </div>
        <button onClick={()=>setPage("products")} style={{background:C.bgDark,color:"#fff",border:"none",borderRadius:10,padding:"14px 32px",fontFamily:FB,fontSize:14,fontWeight:600,cursor:"pointer"}}>
          ช้อปต่อ →
        </button>
      </div>
    </div>
  );

  return (
    <div style={{minHeight:"100vh",paddingTop:90,background:C.bg}}>
      <div style={{maxWidth:940,margin:"0 auto",padding:"40px 5%"}}>

        {/* Header */}
        <div style={{marginBottom:32}}>
          <button onClick={()=>step>1?setStep(s=>s-1):setPage("products")}
            style={{fontFamily:FB,fontSize:13,color:C.muted,background:"none",border:"none",cursor:"pointer",marginBottom:16,display:"flex",alignItems:"center",gap:6}}>
            ← {step>1?"ย้อนกลับ":"กลับไปช้อปปิ้ง"}
          </button>
          <h1 style={{fontFamily:FD,fontSize:"2rem",fontWeight:700,color:C.text,margin:"0 0 6px"}}>ชำระเงิน</h1>
          <div style={{display:"flex",gap:8,alignItems:"center"}}>
            {["ข้อมูลการจัดส่ง","ข้อมูลการชำระ"].map((s,i)=>(
              <div key={s} style={{display:"flex",alignItems:"center",gap:8}}>
                <div style={{width:24,height:24,borderRadius:"50%",background:step>i+1?"#4caf81":step===i+1?C.accent:C.border,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:FB,fontSize:11,fontWeight:700,color:step>=i+1?"#fff":C.muted,transition:"all 0.3s"}}>
                  {step>i+1?"✓":i+1}
                </div>
                <span style={{fontFamily:FB,fontSize:13,color:step===i+1?C.text:C.muted,fontWeight:step===i+1?600:400}}>{s}</span>
                {i<1 && <span style={{color:C.border,margin:"0 4px"}}>→</span>}
              </div>
            ))}
          </div>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"1fr 360px",gap:28,alignItems:"start"}}>

          {/* Form */}
          <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:16,padding:"32px 28px"}}>
            {step===1 && (
              <>
                <h3 style={{fontFamily:FD,fontSize:20,fontWeight:700,color:C.text,margin:"0 0 24px"}}>ข้อมูลผู้รับสินค้า</h3>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 16px"}}>
                  <div style={{gridColumn:"1/-1"}}><CheckoutField label="ชื่อ-นามสกุล" fieldKey="name" placeholder="กรอกชื่อเต็ม" value={form["name"]} onChange={set("name")} errors={errors} C={C}/></div>
                  <CheckoutField label="อีเมล" fieldKey="email" type="email" placeholder="example@email.com" value={form["email"]} onChange={set("email")} errors={errors} C={C}/>
                  <CheckoutField label="เบอร์โทรศัพท์" fieldKey="phone" placeholder="08X-XXX-XXXX" value={form["phone"]} onChange={set("phone")} errors={errors} C={C}/>
                  <div style={{gridColumn:"1/-1"}}><CheckoutField label="ที่อยู่" fieldKey="address" placeholder="บ้านเลขที่ ถนน ซอย" value={form["address"]} onChange={set("address")} errors={errors} C={C}/></div>
                  <CheckoutField label="จังหวัด" fieldKey="city" placeholder="กรุงเทพฯ" value={form["city"]} onChange={set("city")} errors={errors} C={C}/>
                  <CheckoutField label="รหัสไปรษณีย์" fieldKey="zip" placeholder="10XXX" maxLen={5} value={form["zip"]} onChange={set("zip")} errors={errors} C={C}/>
                </div>
              </>
            )}
            {step===2 && (
              <>
                <h3 style={{fontFamily:FD,fontSize:20,fontWeight:700,color:C.text,margin:"0 0 8px"}}>ข้อมูลบัตรเครดิต/เดบิต</h3>
                <div style={{fontFamily:FB,fontSize:12,color:C.muted,marginBottom:24,display:"flex",alignItems:"center",gap:6}}>
                  🔒 ข้อมูลของคุณถูกเข้ารหัสอย่างปลอดภัย
                </div>
                <div style={{display:"flex",gap:10,marginBottom:20}}>
                  {["💳 Visa","💳 Mastercard","💳 JCB"].map(b=>(
                    <div key={b} style={{background:C.bgAlt,border:`1px solid ${C.border}`,borderRadius:8,padding:"6px 12px",fontFamily:FB,fontSize:12,color:C.muted}}>{b}</div>
                  ))}
                </div>
                <CheckoutField label="หมายเลขบัตร" fieldKey="card" placeholder="1234 5678 9012 3456" maxLen={19} hint="กรอกหมายเลข 16 หลัก" value={form["card"]} onChange={set("card")} errors={errors} C={C}/>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 16px"}}>
                  <CheckoutField label="วันหมดอายุ" fieldKey="expiry" placeholder="MM/YY" maxLen={5} value={form["expiry"]} onChange={set("expiry")} errors={errors} C={C}/>
                  <CheckoutField label="CVV" fieldKey="cvv" placeholder="123" maxLen={4} hint="3-4 หลักหลังบัตร" value={form["cvv"]} onChange={set("cvv")} errors={errors} C={C}/>
                </div>
                <CheckoutField label="ชื่อบนบัตร" fieldKey="cardName" placeholder="ชื่อตามที่ระบุบนบัตร" value={form["cardName"]} onChange={set("cardName")} errors={errors} C={C}/>
              </>
            )}

            <button onClick={handleNext} disabled={loading}
              style={{width:"100%",background:loading?"#8a8078":C.bgDark,color:"#fff",border:"none",borderRadius:10,
                padding:"15px 0",fontFamily:FB,fontSize:15,fontWeight:600,cursor:loading?"wait":"pointer",
                transition:"all 0.2s",marginTop:8,display:"flex",alignItems:"center",justifyContent:"center",gap:10}}>
              {loading ? (
                <><span style={{display:"inline-block",width:16,height:16,border:"2px solid rgba(255,255,255,0.3)",borderTopColor:"#fff",borderRadius:"50%",animation:"spin 0.8s linear infinite"}}/>กำลังดำเนินการ...</>
              ) : step===2 ? "ยืนยันการชำระเงิน 🔒" : "ถัดไป →"}
            </button>
            <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
          </div>

          {/* Order Summary */}
          <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:16,padding:"24px",position:"sticky",top:90}}>
            <h3 style={{fontFamily:FD,fontSize:18,fontWeight:700,color:C.text,margin:"0 0 20px"}}>สรุปคำสั่งซื้อ</h3>
            <div style={{maxHeight:240,overflowY:"auto",marginBottom:16}}>
              {cart.map(item=>(
                <div key={item.id} style={{display:"flex",gap:12,marginBottom:14,paddingBottom:14,borderBottom:`1px solid ${C.borderLight}`}}>
                  <img src={item.img} alt={item.name} style={{width:52,height:52,objectFit:"cover",borderRadius:8,border:`1px solid ${C.border}`,flexShrink:0}}/>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontFamily:FB,fontSize:13,fontWeight:600,color:C.text,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{item.name}</div>
                    <div style={{fontFamily:FB,fontSize:12,color:C.muted}}>จำนวน {item.qty}</div>
                    <div style={{fontFamily:FB,fontSize:13,fontWeight:700,color:C.accent}}>${item.price*item.qty}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Coupon Box */}
            <div style={{marginBottom:16}}>
              {appliedCoupon ? (
                <div style={{background:"#f0faf5",border:"1px solid #4caf81",borderRadius:10,padding:"10px 14px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <div>
                    <div style={{fontFamily:FB,fontSize:12,fontWeight:700,color:"#4caf81"}}>✓ ใช้โค้ด {appliedCoupon.code}</div>
                    <div style={{fontFamily:FB,fontSize:11,color:"#4caf81"}}>{appliedCoupon.label} · ประหยัด ${discountAmt}</div>
                  </div>
                  <button onClick={removeCoupon} style={{background:"none",border:"none",cursor:"pointer",color:"#4caf81",fontSize:16,fontWeight:700,lineHeight:1}}>×</button>
                </div>
              ) : (
                <div>
                  <div style={{fontFamily:FB,fontSize:12,fontWeight:600,color:C.textSub,marginBottom:6}}>โค้ดส่วนลด</div>
                  <div style={{display:"flex",gap:8}}>
                    <input
                      value={couponInput}
                      onChange={e=>{ setCouponInput(e.target.value.toUpperCase()); setCouponError(""); }}
                      onKeyDown={e=>e.key==="Enter"&&applyCoupon()}
                      placeholder="กรอกโค้ดที่นี่"
                      style={{flex:1,fontFamily:FB,fontSize:13,color:C.text,background:C.inputBg,
                        border:`1.5px solid ${couponError?"#e07070":C.border}`,borderRadius:8,padding:"9px 12px",outline:"none",letterSpacing:"0.04em"}}/>
                    <button onClick={applyCoupon}
                      style={{background:C.bgDark,color:"#fff",border:"none",borderRadius:8,padding:"9px 14px",fontFamily:FB,fontSize:13,fontWeight:600,cursor:"pointer",whiteSpace:"nowrap"}}>
                      ใช้โค้ด
                    </button>
                  </div>
                  {couponError && <div style={{fontFamily:FB,fontSize:11,color:"#e07070",marginTop:5}}>{couponError}</div>}
                </div>
              )}
            </div>

            <div style={{borderTop:`1px solid ${C.border}`,paddingTop:14}}>
              <div style={{display:"flex",justifyContent:"space-between",fontFamily:FB,fontSize:13,color:C.muted,marginBottom:8}}>
                <span>ราคาสินค้า</span><span>${subtotal}</span>
              </div>
              {appliedCoupon && (
                <div style={{display:"flex",justifyContent:"space-between",fontFamily:FB,fontSize:13,color:"#4caf81",marginBottom:8}}>
                  <span>ส่วนลด ({appliedCoupon.label})</span><span>-${discountAmt}</span>
                </div>
              )}
              <div style={{display:"flex",justifyContent:"space-between",fontFamily:FB,fontSize:13,color:"#4caf81",marginBottom:12}}>
                <span>ค่าจัดส่ง</span><span>ฟรี 🎉</span>
              </div>
              <div style={{display:"flex",justifyContent:"space-between",fontFamily:FB,fontSize:17,fontWeight:700,color:C.text}}>
                <span>รวมทั้งสิ้น</span><span style={{color:C.accent}}>${total}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── USER ACCOUNT PAGES ─────────────────────────────────────── */
function UserAccountPage({ subPage, setPage, onNavigate }) {
  const C = useTheme();
  const { user } = useAuth();

  const tabs = [
    ["profile","👤 โปรไฟล์"],
    ["orders","📦 คำสั่งซื้อ"],
    ["wishlist","❤️ รายการโปรด"],
    ["settings","⚙️ ตั้งค่า"],
  ];

  const mockOrders = [
    { id:"POM-0012", date:"12 ก.พ. 2568", status:"จัดส่งแล้ว", total:460, items:["Amalfi Bangle","Positano Ear"] },
    { id:"POM-0008", date:"3 ม.ค. 2568", status:"สำเร็จ",    total:310, items:["Monaco Bucket"] },
    { id:"POM-0003", date:"18 ธ.ค. 2567", status:"สำเร็จ",   total:185, items:["Florence Blouse"] },
  ];
  const wishlist = PRODUCTS.filter(p=>["Soleil Fragrance","Bellagio Blazer","Napoli Necklace","Milano Heels"].includes(p.name));
  const [profileForm, setProfileForm] = useState({ name:user?.name||"", email:user?.email||"", phone:"", birthday:"" });
  const [saved, setSaved] = useState(false);
  const [isDark, setIsDarkLocal] = useState(false);
  const [notif, setNotif] = useState({ email:true, sms:false, promo:true });

  const handleSave = () => { setSaved(true); setTimeout(()=>setSaved(false),2000); };

  return (
    <div style={{minHeight:"100vh",paddingTop:90,background:C.bg}}>
      <div style={{maxWidth:900,margin:"0 auto",padding:"40px 5%"}}>
        <button onClick={()=>setPage("home")} style={{fontFamily:FB,fontSize:13,color:C.muted,background:"none",border:"none",cursor:"pointer",marginBottom:24,display:"flex",alignItems:"center",gap:6}}>
          ← กลับหน้าหลัก
        </button>
        <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:36}}>
          <div style={{width:60,height:60,borderRadius:"50%",background:C.accent,display:"flex",alignItems:"center",justifyContent:"center"}}>
            <span style={{color:"#fff",fontFamily:FD,fontSize:26,fontWeight:700}}>{user?.name?.charAt(0)?.toUpperCase()}</span>
          </div>
          <div>
            <h1 style={{fontFamily:FD,fontSize:24,fontWeight:700,color:C.text,margin:0}}>{user?.name}</h1>
            <div style={{fontFamily:FB,fontSize:13,color:C.muted}}>{user?.email}</div>
          </div>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"200px 1fr",gap:24,alignItems:"start"}}>
          {/* Sidebar */}
          <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:14,overflow:"hidden"}}>
            {tabs.map(([k,l])=>(
              <button key={k} onClick={()=>onNavigate(k)}
                style={{display:"block",width:"100%",textAlign:"left",fontFamily:FB,fontSize:13,
                  fontWeight:subPage===k?600:400,
                  color:subPage===k?C.accent:C.textSub,
                  background:subPage===k?C.bgAlt:"none",
                  border:"none",borderLeft:subPage===k?`3px solid ${C.accent}`:"3px solid transparent",
                  padding:"14px 18px",cursor:"pointer",transition:"all 0.15s"}}>
                {l}
              </button>
            ))}
          </div>

          {/* Content */}
          <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:14,padding:"28px 24px"}}>

            {subPage==="profile" && (
              <>
                <h3 style={{fontFamily:FD,fontSize:20,fontWeight:700,color:C.text,margin:"0 0 24px"}}>ข้อมูลโปรไฟล์</h3>
                {[["ชื่อ-นามสกุล","name","กรอกชื่อเต็ม"],["อีเมล","email","example@email.com"],["เบอร์โทร","phone","08X-XXX-XXXX"],["วันเกิด","birthday","DD/MM/YYYY"]].map(([l,k,p])=>(
                  <div key={k} style={{marginBottom:16}}>
                    <label style={{fontFamily:FB,fontSize:12,fontWeight:600,color:C.textSub,display:"block",marginBottom:5}}>{l}</label>
                    <input value={profileForm[k]} onChange={e=>setProfileForm(prev=>({...prev,[k]:e.target.value}))} placeholder={p}
                      style={{width:"100%",fontFamily:FB,fontSize:14,color:C.text,background:C.inputBg,border:`1.5px solid ${C.border}`,borderRadius:8,padding:"11px 14px",outline:"none"}}/>
                  </div>
                ))}
                <button onClick={handleSave} style={{background:saved?"#4caf81":C.bgDark,color:"#fff",border:"none",borderRadius:9,padding:"12px 28px",fontFamily:FB,fontSize:14,fontWeight:600,cursor:"pointer",transition:"background 0.3s"}}>
                  {saved?"✓ บันทึกแล้ว!":"บันทึกการเปลี่ยนแปลง"}
                </button>
              </>
            )}

            {subPage==="orders" && (
              <>
                <h3 style={{fontFamily:FD,fontSize:20,fontWeight:700,color:C.text,margin:"0 0 24px"}}>ประวัติคำสั่งซื้อ</h3>
                {mockOrders.length===0 ? (
                  <div style={{textAlign:"center",padding:"40px 0",color:C.muted,fontFamily:FB}}>ยังไม่มีคำสั่งซื้อ</div>
                ) : mockOrders.map(o=>(
                  <div key={o.id} style={{border:`1px solid ${C.border}`,borderRadius:12,padding:"18px 20px",marginBottom:16}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
                      <div>
                        <div style={{fontFamily:FB,fontSize:13,fontWeight:700,color:C.text}}>{o.id}</div>
                        <div style={{fontFamily:FB,fontSize:12,color:C.muted,marginTop:2}}>{o.date}</div>
                      </div>
                      <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:4}}>
                        <span style={{fontFamily:FB,fontSize:11,fontWeight:700,padding:"4px 10px",borderRadius:20,
                          background:o.status==="จัดส่งแล้ว"?"#e8f5e9":o.status==="สำเร็จ"?"#f0f4ff":"#fff8e1",
                          color:o.status==="จัดส่งแล้ว"?"#4caf81":o.status==="สำเร็จ"?"#7c8cff":"#c8a97e"}}>{o.status}</span>
                        <span style={{fontFamily:FB,fontSize:14,fontWeight:700,color:C.accent}}>${o.total}</span>
                      </div>
                    </div>
                    <div style={{fontFamily:FB,fontSize:12,color:C.muted}}>{o.items.join(", ")}</div>
                  </div>
                ))}
              </>
            )}

            {subPage==="wishlist" && (
              <>
                <h3 style={{fontFamily:FD,fontSize:20,fontWeight:700,color:C.text,margin:"0 0 24px"}}>รายการโปรด</h3>
                {wishlist.length===0 ? (
                  <div style={{textAlign:"center",padding:"40px 0",color:C.muted,fontFamily:FB}}>ยังไม่มีรายการโปรด</div>
                ) : (
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
                    {wishlist.map(p=>(
                      <div key={p.id} style={{border:`1px solid ${C.border}`,borderRadius:12,overflow:"hidden"}}>
                        <img src={p.img} alt={p.name} style={{width:"100%",height:140,objectFit:"cover"}}/>
                        <div style={{padding:"12px 14px"}}>
                          <div style={{fontFamily:FB,fontSize:13,fontWeight:600,color:C.text,marginBottom:2}}>{p.name}</div>
                          <div style={{fontFamily:FB,fontSize:13,fontWeight:700,color:C.accent}}>${p.price}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {subPage==="settings" && (
              <>
                <h3 style={{fontFamily:FD,fontSize:20,fontWeight:700,color:C.text,margin:"0 0 24px"}}>ตั้งค่า</h3>
                <div style={{marginBottom:28}}>
                  <div style={{fontFamily:FB,fontSize:13,fontWeight:600,color:C.textSub,marginBottom:14,textTransform:"uppercase",letterSpacing:"0.08em",fontSize:11}}>การแจ้งเตือน</div>
                  {[["notif email","แจ้งเตือนทางอีเมล","email"],["notif sms","แจ้งเตือน SMS","sms"],["notif promo","โปรโมชั่นและส่วนลด","promo"]].map(([id,l,k])=>(
                    <div key={k} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0",borderBottom:`1px solid ${C.borderLight}`}}>
                      <span style={{fontFamily:FB,fontSize:14,color:C.text}}>{l}</span>
                      <div onClick={()=>setNotif(prev=>({...prev,[k]:!prev[k]}))}
                        style={{width:44,height:24,borderRadius:12,background:notif[k]?C.accent:C.border,cursor:"pointer",position:"relative",transition:"background 0.25s"}}>
                        <div style={{position:"absolute",top:3,left:notif[k]?22:3,width:18,height:18,borderRadius:"50%",background:"#fff",transition:"left 0.25s",boxShadow:"0 1px 4px rgba(0,0,0,0.2)"}}/>
                      </div>
                    </div>
                  ))}
                </div>
                <div>
                  <div style={{fontFamily:FB,fontSize:11,fontWeight:600,color:C.textSub,marginBottom:14,textTransform:"uppercase",letterSpacing:"0.08em"}}>บัญชี</div>
                  <button style={{fontFamily:FB,fontSize:13,color:"#e07070",background:"#fef5f5",border:"1px solid #fad4d4",borderRadius:8,padding:"10px 20px",cursor:"pointer"}}>
                    🗑 ลบบัญชี
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── TOAST ──────────────────────────────────────────────────── */
function Toast({ message, visible }) {
  const C = useTheme();
  return (
    <div style={{ position:"fixed", bottom:28, left:"50%", transform:`translateX(-50%) translateY(${visible?0:20}px)`,
      opacity:visible?1:0, transition:"all 0.35s", zIndex:600,
      background:C.bgDark, color:"#f0ede8", fontFamily:FB, fontSize:14, fontWeight:500,
      padding:"14px 28px", borderRadius:12, boxShadow:`0 16px 48px rgba(0,0,0,0.4)`,
      border:`1px solid ${C.border}`, pointerEvents:"none" }}>
      {message}
    </div>
  );
}

/* ─── APP ROOT ───────────────────────────────────────────────── */
export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("home");
  const [accountSubPage, setAccountSubPage] = useState("profile");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [viewProduct, setViewProduct] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [toast, setToast] = useState({ msg:"", visible:false });

  const C = isDark ? DARK : LIGHT;

  const showToast = (msg) => {
    setToast({ msg, visible:true });
    setTimeout(()=>setToast(t=>({...t,visible:false})), 2400);
  };

  const toggleTheme = () => {
    setIsDark(d=>!d);
    showToast(!isDark ? "🌙 โหมดมืด" : "☀️ โหมดสว่าง");
  };

  const login = (u) => { setUser(u); showToast(`👋 ยินดีต้อนรับ, ${u.name}!`); };
  const logout = () => { setUser(null); showToast("ออกจากระบบแล้ว"); };

  const addToCart = (product) => {
    setCart(prev=>{
      const ex=prev.find(i=>i.id===product.id);
      if(ex) return prev.map(i=>i.id===product.id?{...i,qty:i.qty+1}:i);
      return [...prev,{...product,qty:1}];
    });
    showToast(`✓ เพิ่ม "${product.name}" ลงตะกร้าแล้ว`);
  };
  const removeFromCart = (id) => setCart(prev=>prev.filter(i=>i.id!==id));
  const cartCount = cart.reduce((s,i)=>s+i.qty,0);

  const handleNavigateUser = (subPage) => {
    if (!user) { setAuthOpen(true); return; }
    setAccountSubPage(subPage);
    setPage("account");
  };

  const handleCheckout = () => {
    setCartOpen(false);
    setPage("checkout");
  };

  const handleCheckoutComplete = () => {
    setCart([]);
    showToast("🎉 ชำระเงินสำเร็จแล้ว!");
  };

  useEffect(()=>{ window.scrollTo({top:0,behavior:"smooth"}); },[page]);

  const pages = {
    home:        <HomePage setPage={setPage} onAdd={addToCart} onViewProduct={setViewProduct}/>,
    products:    <ProductsPage onAdd={addToCart} onViewProduct={setViewProduct}/>,
    collections: <CollectionsPage setPage={setPage}/>,
    about:       <AboutPage setPage={setPage}/>,
    checkout:    <CheckoutPage cart={cart} onRemove={removeFromCart} onComplete={handleCheckoutComplete} setPage={setPage}/>,
    account:     <UserAccountPage subPage={accountSubPage} setPage={setPage} onNavigate={(sub)=>setAccountSubPage(sub)}/>,
  };

  return (
    <ThemeCtx.Provider value={{ ...C, isDark, toggleTheme }}>
      <AuthCtx.Provider value={{ user, login, logout }}>
        <div style={{ background:C.bg, minHeight:"100vh", transition:"background 0.3s, color 0.3s" }}>
          <style>{FONTS}</style>

          <Navbar page={page} setPage={setPage} cartCount={cartCount}
            openCart={()=>setCartOpen(true)} onOpenAuth={()=>setAuthOpen(true)}
            onNavigate={handleNavigateUser}/>

          {pages[page] ?? pages.home}

          <Footer setPage={setPage}/>

          <CartDrawer open={cartOpen} onClose={()=>setCartOpen(false)}
            cart={cart} onRemove={removeFromCart} onCheckout={handleCheckout}/>

          <ProductModal product={viewProduct} onClose={()=>setViewProduct(null)} onAdd={addToCart}/>

          {authOpen && <AuthModal onClose={()=>setAuthOpen(false)}/>}

          <Toast message={toast.msg} visible={toast.visible}/>
        </div>
      </AuthCtx.Provider>
    </ThemeCtx.Provider>
  );




  
}