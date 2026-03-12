import './globals.css'

export const metadata = {
  title: 'Ashish Agrawal – Full-Stack Web Developer',
  description: 'Personal portfolio of Ashish Agrawal – 10+ years of expertise in frontend, WordPress, MySQL, Git, and modern web technologies.',
  keywords: ['Frontend Developer', 'WordPress Developer', 'Full Stack', 'React', 'Next.js', 'Gurugram'],
  authors: [{ name: 'Ashish Agrawal' }],
  openGraph: {
    title: 'Ashish Agrawal – Full-Stack Web Developer',
    description: '10+ years building fast, responsive, SEO-optimised web experiences.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  )
}
