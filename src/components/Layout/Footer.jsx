export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="max-w-screen-xl mx-auto px-6 py-8 text-sm text-cream/80 flex items-center justify-between">
        <div>© {new Date().getFullYear()} KDA. All rights reserved.</div>
        <div className="flex gap-4">
          <a href="#" className="hover:text-cream transition">Privacy</a>
          <a href="#" className="hover:text-cream transition">Terms</a>
          <a href="#" className="hover:text-cream transition">Contact</a>
        </div>
      </div>
    </footer>
  )
}