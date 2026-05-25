import { motion } from 'framer-motion';
import fotoHakim from './assets/hakim.jpg';

function App() {
  return (
    <div className="bg-[#0f0f0f] text-white min-h-screen font-['Inter'] selection:bg-white selection:text-black">

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-8 py-20">
        <motion.header
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-20"
        >
          <h1 className="text-[12vw] font-bold leading-none tracking-tighter uppercase">Lukman<br />Al Hakim</h1>
        </motion.header>

        {/* About Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }}>
            <img src={fotoHakim} alt="Lukman" className="w-full grayscale hover:grayscale-0 transition-all duration-700 rounded-lg" />
          </motion.div>

          <div className="space-y-8">
            <h2 className="text-4xl font-light italic border-b border-gray-800 pb-4">Tentang Diri</h2>
            <p className="text-xl leading-relaxed text-gray-400">
              Perkenalkan, nama saya Lukman Al Hakim dengan NIM 233140701111032.
              Mahasiswa D3 Teknologi Informasi, Universitas Brawijaya. Saya memiliki
              antusiasme tinggi pada pengembangan perangkat lunak modern. Proyek ini
              menjadi ajang saya mengasah kemampuan teknis di ReactJS dan Tailwind CSS,
              serta mendalami alur kerja profesional sebagai Software Engineer.
            </p>
          </div>
        </section>

        {/* New Section: Details (Untuk memberikan panjang scroll) */}
        <section className="py-20 border-t border-gray-800">
          <h3 className="text-6xl font-bold mb-16 tracking-tighter uppercase">Pendidikan & Skill</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: "Pendidikan", desc: "D3 Teknologi Informasi, Fakultas Vokasi, Universitas Brawijaya" },
              { title: "Teknologi", desc: "ReactJS, Tailwind CSS, Git & GitHub, Software Engineering" },
              { title: "Visi", desc: "Menjadi Software Engineer yang solutif dan inovatif di industri IT" }
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="p-8 border border-gray-800 hover:border-white transition-all"
              >
                <h4 className="text-2xl font-bold mb-4">{item.title}</h4>
                <p className="text-gray-500">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="py-20 text-center">
          <a href="https://github.com/MoXueY" className="text-4xl font-bold hover:italic transition-all">
            github.com/MoXueY →
          </a>
        </footer>
      </main>
    </div>
  );
}

export default App;