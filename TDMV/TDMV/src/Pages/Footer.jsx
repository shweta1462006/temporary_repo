import React from 'react'

export default function Footer() {
  return (
        <footer className="border-t border-zinc-800 bg-[#141414] px-6 md:px-20 py-12 text-zinc-500 text-sm">
        <div className="max-w-6xl mx-auto">
          <p className="mb-6 hover:underline cursor-pointer">Questions? Call 000-800-919-1694</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 text-xs">
            <p className="hover:underline cursor-pointer">FAQ</p>
            <p className="hover:underline cursor-pointer">Help Center</p>
            <p className="hover:underline cursor-pointer">Account</p>
            <p className="hover:underline cursor-pointer">Media Center</p>
            <p className="hover:underline cursor-pointer">Investor Relations</p>
            <p className="hover:underline cursor-pointer">Jobs</p>
            <p className="hover:underline cursor-pointer">Ways to Watch</p>
            <p className="hover:underline cursor-pointer">Terms of Use</p>
            <p className="hover:underline cursor-pointer">Privacy</p>
            <p className="hover:underline cursor-pointer">Cookie Preferences</p>
            <p className="hover:underline cursor-pointer">Corporate Information</p>
            <p className="hover:underline cursor-pointer">Contact Us</p>
          </div>

          <p className="mt-8 text-xs text-zinc-600">
            Netflix India Clone © 2026
          </p>
        </div>
      </footer>

  )
}
