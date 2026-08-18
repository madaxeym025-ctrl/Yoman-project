export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span className="footer-brand">Yoman</span>
        <span className="footer-copy">© {new Date().getFullYear()} Yoman. All rights reserved.</span>
      </div>
    </footer>
  )
}
