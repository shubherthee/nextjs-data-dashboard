import Table1 from "@/components/Table1"
import Table2 from "@/components/Table2"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#020817] py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden flex flex-col items-center font-sans">
      
      {/* Ambient Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-blue-900/10 blur-[140px] rounded-full pointer-events-none"></div>

      <div className="w-full max-w-5xl relative z-10">
        
        {/* Title */}
        <h1 className="text-6xl md:text-8xl font-black text-white mb-20 text-center tracking-tight drop-shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
          Data Explorer<span className="text-blue-600">.</span>
        </h1>

        {/* ================= TABLE 1 ================= */}
        <div className="group relative mb-16">
          
          {/* Glow */}
          <div className="absolute z-0 -inset-1 bg-white/10 rounded-[3rem] blur-xl opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none"></div>

          {/* Card */}
          <div className="relative z-10 bg-[#0f172a]/60 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-10 md:p-14 shadow-[0_10px_40px_rgba(0,0,0,0.6)] transition-all duration-500 hover:bg-[#0f172a]/80 hover:border-white/20 hover:-translate-y-1">
            
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 border-b border-white/10 pb-6">
              <h2 className="text-4xl font-light text-white tracking-wide">Table 1</h2>
              
              <span className="mt-4 sm:mt-0 text-[11px] font-bold tracking-[0.3em] text-white bg-white/5 border border-white/20 px-5 py-2 uppercase rounded-full backdrop-blur-md">
                Raw Data
              </span>
            </div>

            {/* Table Styling */}
            <div className="
              overflow-x-auto

              [&_table]:w-full

              [&_th]:text-[#000080]
              [&_th]:font-semibold
              [&_th]:tracking-wide
              [&_th]:text-left
              [&_th]:pb-4

              [&_td]:text-white/80
              [&_td]:py-3

              [&_tr]:border-b
              [&_tr]:border-white/5
              [&_tr]:transition-all
              [&_tr]:duration-300

              [&_tr:hover]:bg-white/5
              [&_tr:hover_td]:text-white
              [&_tr:hover_th]:text-[#000080]

              [&_td]:transition-colors
              [&_th]:transition-colors
            ">
              <Table1 />
            </div>
          </div>
        </div>

        {/* ================= TABLE 2 ================= */}
        <div className="group relative">
          
          {/* Glow */}
          <div className="absolute z-0 -inset-1 bg-white/10 rounded-[3rem] blur-xl opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none"></div>

          {/* Card */}
          <div className="relative z-10 bg-[#0f172a]/60 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-10 md:p-14 shadow-[0_10px_40px_rgba(0,0,0,0.6)] transition-all duration-500 hover:bg-[#0f172a]/80 hover:border-white/20 hover:-translate-y-1">
            
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 border-b border-white/10 pb-6">
              <h2 className="text-4xl font-light text-white tracking-wide">Table 2</h2>
              
              <span className="mt-4 sm:mt-0 text-[11px] font-bold tracking-[0.3em] text-white bg-white/5 border border-white/20 px-5 py-2 uppercase rounded-full backdrop-blur-md">
                Processed Data
              </span>
            </div>

            {/* Table Styling */}
            <div className="
              overflow-x-auto

              [&_table]:w-full

              [&_th]:text-[#000080]
              [&_th]:font-semibold
              [&_th]:tracking-wide
              [&_th]:text-left
              [&_th]:pb-4

              [&_td]:text-white/80
              [&_td]:py-3

              [&_tr]:border-b
              [&_tr]:border-white/5
              [&_tr]:transition-all
              [&_tr]:duration-300

              [&_tr:hover]:bg-white/5
              [&_tr:hover_td]:text-white
              [&_tr:hover_th]:text-[#000080]

              [&_td]:transition-colors
              [&_th]:transition-colors
            ">
              <Table2 />
            </div>
          </div>
        </div>

      </div>
    </main>
  )
}