import { profile } from '@/lib/content';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>
          © {new Date().getFullYear()} {profile.name}. Designed &amp; built with care.
        </span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
