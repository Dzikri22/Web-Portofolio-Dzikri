import { useState, useEffect } from 'react'
// Mengambil foto kamu langsung dari folder assets sesuai struktur projek
import fotoSaya from './assets/foto-dzikri.jpeg' 

function App() {
  // State untuk melacak menu aktif
  const [menuAktif, setMenuAktif] = useState('HOME')
  // State untuk mendeteksi ukuran HP
  const [isMobile, setIsMobile] = useState(false)

  // Efek memantau ukuran layar untuk responsivitas HP
  useEffect(() => {
    const cekUkuranLayar = () => setIsMobile(window.innerWidth <= 768)
    cekUkuranLayar()
    window.addEventListener('resize', cekUkuranLayar)
    return () => window.removeEventListener('resize', cekUkuranLayar)
  }, [])

  // Fungsi penampil konten dinamis di sebelah kanan
  const renderKontenKanan = () => {
    const cardStyle = {
      backgroundColor: 'rgba(15, 15, 20, 0.85)', 
      padding: isMobile ? '25px' : '40px',
      borderRadius: '16px',
      width: '100%',
      maxWidth: '500px',
      textAlign: 'left', 
      border: '2px solid #8b0000', 
      boxSizing: 'border-box',
      zIndex: 2,
      backdropFilter: 'blur(8px)',
      animation: 'fadeInUp 0.5s ease-out forwards, cursedPulse 3s infinite ease-in-out'
    }

    switch (menuAktif) {
      case 'HOME':
        return (
          <div style={cardStyle} key="home">
            <span style={{ color: '#ff4500', fontWeight: 'bold', fontSize: '0.85rem', letterSpacing: '2px' }}>SELAMAT DATANG DI PORTOFOLIO SAYA</span>
            <h1 style={{ color: '#ffffff', fontSize: isMobile ? '2.2rem' : '2.8rem', fontFamily: 'Georgia, serif', margin: '10px 0 20px 0', lineHeight: '1.2', textShadow: '0 0 10px #ff0000' }}>
            Perkenalkan Nama Saya Dzikrie Izzy Kurniawan.
            </h1>
            <p style={{ color: '#d3d3d3', fontSize: '1.1rem', lineHeight: '1.7', margin: '0 0 20px 0', fontWeight: '400' }}>
              I'm a <span style={{ color: '#ff4500', fontWeight: 'bold', borderBottom: '2px solid #ff4500' }}>web developer</span><span style={{ color: '#ff4500', fontWeight: 'bold', borderBottom: '2px solid #ff4500' }}></span> based in Bandung. I love bridging the gap between beautiful interfaces and solid network architecture.
            </p>
            <p style={{ color: '#a9a9a9', fontSize: '1rem', lineHeight: '1.6', margin: '0 0 25px 0', fontStyle: 'italic' }}>
              Currently training to master React and Laravel to build high-performance applications.
            </p>
            
            <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', marginBottom: '30px' }}>
              <button 
                onClick={() => setMenuAktif('ABOUT')}
                className="btn-jujutsu"
                style={{ backgroundColor: '#8b0000', color: 'white', border: '1px solid #ff4500', padding: '14px 28px', fontSize: '0.85rem', fontWeight: 'bold', letterSpacing: '1px', borderRadius: '4px', cursor: 'pointer', boxShadow: '0 4px 15px rgba(255, 0, 0, 0.4)' }}
              >
                TELL ME MORE! →
              </button>
            </div>

            {/* SEKSI SOSIAL MEDIA (INSTAGRAM & TIKTOK) */}
            <div style={{ borderTop: '1px solid rgba(255, 69, 0, 0.2)', paddingTop: '20px' }}>
              <span style={{ color: '#a9a9a9', fontSize: '0.8rem', fontWeight: 'bold', letterSpacing: '1px', display: 'block', marginBottom: '15px' }}>LET'S CONNECT!</span>
              <div style={{ display: 'flex', gap: '25px' }}>
                
                {/* Link Instagram (Silakan ganti username belakangnya jika diperlukan) */}
                <a 
                  href="https://instagram.com/dzikri.izzy" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="socmed-link"
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ffffff', textDecoration: 'none', fontSize: '0.95rem', fontWeight: '500', transition: '0.2s' }}
                >
                  <span style={{ fontSize: '1.3rem' }}>📸</span> @dzikri.izzy
                </a>

                {/* Link TikTok (Silakan ganti username belakangnya jika diperlukan) */}
                <a 
                  href="https://tiktok.com/@dzikri.izzy" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="socmed-link"
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ffffff', textDecoration: 'none', fontSize: '0.95rem', fontWeight: '500', transition: '0.2s' }}
                >
                  <span style={{ fontSize: '1.3rem' }}>🎵</span> @dzikri.izzy
                </a>

              </div>
            </div>
          </div>
        )
      
      case 'WORK':
        return (
          <div style={cardStyle} key="work">
            <span style={{ color: '#ff4500', fontWeight: 'bold', fontSize: '0.85rem', letterSpacing: '2px' }}>PORTFOLIO</span>
            <h1 style={{ color: '#ffffff', fontSize: '2.3rem', fontFamily: 'Georgia, serif', margin: '10px 0 15px 0', textShadow: '0 0 10px #ff0000' }}>Featured Projects</h1>
            <p style={{ color: '#d3d3d3', fontSize: '1rem', marginBottom: '25px', lineHeight: '1.5' }}>
              Beberapa proyek pengembangan web dan infrastruktur jaringan yang saya tangani:
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {[
                { title: 'Personal Portfolio Website', desc: 'Built with React.js & Vite with responsive dynamic layout.' },
                { title: 'Backend API Development', desc: 'Simulating robust core data architecture handling using Laravel.' },
                { title: 'Local Area Network Architecture', desc: 'Designing secure and efficient localized network topologies.' }
              ].map((proj, idx) => (
                <div key={idx} style={{ paddingLeft: '15px', borderLeft: '3px solid #ff4500' }}>
                  <h4 style={{ margin: '0 0 4px 0', color: '#ffffff', fontSize: '1.05rem' }}>{proj.title}</h4>
                  <p style={{ margin: 0, color: '#a9a9a9', fontSize: '0.9rem' }}>{proj.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )

      case 'ABOUT':
        return (
          <div style={cardStyle} key="about">
            <span style={{ color: '#ff4500', fontWeight: 'bold', fontSize: '0.85rem', letterSpacing: '2px' }}>MY STORY</span>
            <h1 style={{ color: '#ffffff', fontSize: '2.3rem', fontFamily: 'Georgia, serif', margin: '10px 0 15px 0', textShadow: '0 0 10px #ff0000' }}>About Me</h1>
            <p style={{ color: '#d3d3d3', fontSize: '1rem', lineHeight: '1.7', marginBottom: '15px' }}>
              Halo! Nama saya <strong>Dzikrie Izzy Kurniawan</strong>. Saat ini sedang menempuh kuliah Informatika di <strong>Universitas Pasundan</strong>.
            </p>
            <p style={{ color: '#d3d3d3', fontSize: '1rem', lineHeight: '1.7' }}>
              Fokus utama saya adalah mengeksplorasi bagaimana sebuah visual Frontend yang interaktif dapat terintegrasi sempurna dengan backend Laravel serta disokong oleh manajemen infrastruktur jaringan yang stabil.
            </p>
          </div>
        )

      case 'BLOG':
        return (
          <div style={cardStyle} key="blog">
            <span style={{ color: '#ff4500', fontWeight: 'bold', fontSize: '0.85rem', letterSpacing: '2px' }}>ARTICLES</span>
            <h1 style={{ color: '#ffffff', fontSize: '2.3rem', fontFamily: 'Georgia, serif', margin: '10px 0 20px 0', textShadow: '0 0 10px #ff0000' }}>Tentang Saya</h1>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {[
                { emoji: '⚡', title: 'Menembus Batas Error NPM di Windows', desc: 'Bagaimana cara mengatasi isu eksekusi skrip kebijakan PowerShell saat setup environment Node.' },
                { emoji: '🌐', title: 'Mengapa Developer Harus Paham Localhost?', desc: 'Memahami dasar port komunikasi data internal untuk kenyamanan siklus development.' }
              ].map((post, idx) => (
                <div key={idx} className="blog-item" style={{ backgroundColor: 'rgba(255, 69, 0, 0.03)', padding: '15px', borderRadius: '10px', border: '1px solid rgba(255, 69, 0, 0.15)', transition: '0.2s', cursor: 'pointer' }}>
                  <h3 style={{ color: '#ffffff', margin: '0 0 6px 0', fontSize: '1.1rem' }}>{post.emoji} {post.title}</h3>
                  <p style={{ color: '#a9a9a9', fontSize: '0.88rem', margin: '0 0 8px 0', lineHeight: '1.4' }}>{post.desc}</p>
                  <span className="blog-link" style={{ color: '#ff4500', fontSize: '0.8rem', fontWeight: 'bold', transition: '0.2s' }}>READ ARTICLE →</span>
                </div>
              ))}
            </div>
          </div>
        )

      case 'TOOLBOX':
        return (
          <div style={cardStyle} key="toolbox">
            <span style={{ color: '#ff4500', fontWeight: 'bold', fontSize: '0.85rem', letterSpacing: '2px' }}>SKILLS & TECH</span>
            <h1 style={{ color: '#ffffff', fontSize: '2.3rem', fontFamily: 'Georgia, serif', margin: '10px 0 15px 0', textShadow: '0 0 10px #ff0000' }}>My Toolbox</h1>
            <p style={{ color: '#d3d3d3', fontSize: '1rem', lineHeight: '1.5', marginBottom: '20px' }}>
              Perangkat lunak dan framework yang biasa saya andalkan untuk membangun aplikasi:
            </p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {['React.js', 'Vite', 'Node.js', 'PHP', 'Laravel', 'Laragon', 'MySQL', 'VS Code'].map((tool) => (
                <span 
                  key={tool} 
                  className="tool-badge"
                  style={{ backgroundColor: '#1a0d0d', color: '#ff4500', padding: '8px 14px', borderRadius: '4px', fontSize: '0.85rem', fontWeight: '600', border: '1px solid #8b0000', transition: '0.2s' }}
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', fontFamily: "'Segoe UI', Roboto, sans-serif", margin: 0, padding: 0, backgroundColor: '#0a0a0c' }}>
      
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes cursedPulse {
          0%, 100% { boxShadow: 0 20px 40px rgba(139, 0, 0, 0.3); border-color: #8b0000; }
          50% { boxShadow: 0 20px 55px rgba(255, 69, 0, 0.5); border-color: #ff4500; }
        }
        .nav-item { transition: all 0.3s ease; }
        .nav-item:hover { color: #ff4500 !important; opacity: 1 !important; transform: translateY(-2px); }
        .btn-jujutsu { transition: all 0.3s ease !important; }
        .btn-jujutsu:hover { background-color: #ff4500 !important; transform: scale(1.05); boxShadow: 0 6px 20px rgba(255, 69, 0, 0.6) !important; }
        .blog-item:hover { background-color: rgba(255, 69, 0, 0.08) !important; border-color: #ff4500 !important; }
        .blog-item:hover .blog-link { padding-left: 5px; color: #ffffff !important; }
        .tool-badge:hover { background-color: #ff4500 !important; color: #ffffff !important; transform: translateY(-3px); }
        
        /* Efek Hover Link Sosial Media Baru */
        .socmed-link:hover { color: #ff4500 !important; transform: scale(1.05); text-shadow: 0 0 8px rgba(255, 69, 0, 0.6); }
      `}</style>

      {/* 1. BAGIAN NAVBAR */}
      <header style={{ backgroundColor: '#0f0f12', color: 'white', padding: isMobile ? '15px 20px' : '15px 50px', display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: isMobile ? '15px' : '0', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #8b0000', zIndex: 10 }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', fontFamily: 'Georgia, serif', cursor: 'pointer', color: '#ffffff' }} onClick={() => setMenuAktif('HOME')}>
          Dzikrie <span style={{ color: '#ff4500' }}>Izzy</span>
        </div>
        
        <nav style={{ display: 'flex', gap: '20px', fontSize: '0.85rem', fontWeight: 'bold', letterSpacing: '1px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {['HOME', 'WORK', 'ABOUT', 'BLOG', 'TOOLBOX'].map((menu) => (
            <span 
              key={menu}
              onClick={() => setMenuAktif(menu)} 
              className="nav-item"
              style={{
                cursor: 'pointer',
                opacity: menuAktif === menu ? 1 : 0.6,
                color: menuAktif === menu ? '#ff4500' : '#ffffff',
                borderBottom: menuAktif === menu ? '2px solid #ff4500' : '2px solid transparent',
                paddingBottom: '3px',
                userSelect: 'none'
              }}
            >
              {menu}
            </span>
          ))}
        </nav>
      </header>

      {/* 2. AREA KONTEN UTAMA */}
      <main style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', flex: 1, minHeight: 'calc(100vh - 56px)' }}>
        
        {/* KOLOM KIRI: Foto Profil */}
        <div style={{ 
          width: isMobile ? '100%' : '50%', 
          height: isMobile ? '350px' : 'auto',
          backgroundImage: `url(${fotoSaya})`, 
          backgroundSize: 'cover', 
          backgroundPosition: 'center',
          borderRight: isMobile ? 'none' : '2px solid #8b0000',
          borderBottom: isMobile ? '2px solid #8b0000' : 'none'
        }}>
        </div>

        {/* KOLOM KANAN: BACKGROUND MALEVOLENT DOMAIN */}
        <div style={{ 
          width: isMobile ? '100%' : '50%', 
          position: 'relative',
          backgroundColor: '#0a0a0e',
          backgroundImage: 'radial-gradient(circle at 50% 50%, #200505 0%, #050508 100%), linear-gradient(135deg, rgba(139,0,0,0.15) 0%, transparent 50%), linear-gradient(315deg, rgba(75,0,130,0.15) 0%, transparent 50%)',
          padding: isMobile ? '30px 15px' : '40px', 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'center',
          alignItems: 'center',
          boxSizing: 'border-box',
          overflow: 'hidden'
        }}>
          
          <div style={{ position: 'absolute', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,0,0,0.06) 0%, transparent 70%)', top: '-10%', right: '-10%', pointerEvents: 'none' }}></div>
          <div style={{ position: 'absolute', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(138,43,226,0.05) 0%, transparent 70%)', bottom: '-5%', left: '-10%', pointerEvents: 'none' }}></div>

          {renderKontenKanan()}

        </div>
      </main>

    </div>
  )
}

export default App