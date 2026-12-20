import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import CopyQuote from "./CopyQuote";

/** Renders page/blog text written in Markdown. Raw HTML in the text is never
 *  rendered (react-markdown escapes it and drops unsafe link protocols). */

function isInternal(href: string) {
  return (
    href.startsWith("/") ||
    href.startsWith("#") ||
    /^https?:\/\/(www\.)?rachnabuilds\.com(\/|$)/i.test(href)
  );
}

function toPath(href: string) {
  return href.replace(/^https?:\/\/(www\.)?rachnabuilds\.com/i, "") || "/";
}

const components: Components = {
  a({ href = "", children }) {
    if (isInternal(href)) {
      return <Link href={toPath(href)}>{children}</Link>;
    }
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  },
  table({ children }) {
    return (
      <div className="md-table-wrap" role="region" aria-label="Table" tabIndex={0}>
        <table>{children}</table>
      </div>
    );
  },
  blockquote({ children }) {
    return <CopyQuote>{children}</CopyQuote>;
  },
  // ![alt](src "caption") becomes a figure: the picture, then the caption
  // under it. A paragraph holding only a picture is unwrapped so the figure
  // is not put inside a <p> (invalid HTML).
  p({ node, children }) {
    const only = node?.children?.length === 1 ? node.children[0] : null;
    if (only && only.type === "element" && only.tagName === "img") return <>{children}</>;
    return <p>{children}</p>;
  },
  img({ src, alt, title }) {
    if (typeof src !== "string" || !src) return null;
    return (
      <figure className="md-figure">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt || ""} loading="lazy" decoding="async" />
        {title && <figcaption>{title}</figcaption>}
      </figure>
    );
  },
  // A post's visible title is rendered by the page itself; any "# " line in
  // the text becomes a section heading so the page never has two h1s.
  h1({ children }) {
    return <h2>{children}</h2>;
  },
};

export default function Markdown({ text, className = "md" }: { text: string; className?: string }) {
  return (
    <div className={className}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components} skipHtml>
        {text}
      </ReactMarkdown>
    </div>
  );
}

export const markdownStyles = `
.md { color: var(--text-secondary); line-height: 1.75; font-size: 16px; overflow-wrap: break-word; }
.md > *:first-child { margin-top: 0; }
.md p { margin: 0 0 20px; }
.md h2 { font-family: var(--heading); font-size: clamp(20px, 2.5vw, 26px); font-weight: 700; color: var(--text); margin: 40px 0 12px; letter-spacing: -.02em; line-height: 1.2; text-wrap: balance; }
.md h3 { font-family: var(--heading); font-size: 18px; font-weight: 600; color: var(--text); margin: 28px 0 10px; }
.md h4 { font-size: 16px; font-weight: 700; color: var(--text); margin: 24px 0 8px; }
.md strong { color: var(--text); font-weight: 700; }
.md a { color: var(--accent); text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px; }
.md a:hover { text-decoration-thickness: 2px; }
.md ul, .md ol { margin: 0 0 20px; padding-left: 24px; display: flex; flex-direction: column; gap: 8px; }
.md ul { list-style: disc; }
.md ol { list-style: decimal; }
.md li::marker { color: var(--accent); }
.md li > p { margin: 0; }
.md li > ul, .md li > ol { margin: 8px 0 0; }
.md hr { border: 0; height: 1px; background: var(--border); margin: 40px 0; }
.md code { font-family: var(--mono); font-size: .85em; background: var(--bg-elevated); border: 1px solid var(--border); border-radius: 6px; padding: 2px 6px; color: var(--accent); }
.md pre { overflow-x: auto; background: var(--bg-elevated); border: 1px solid var(--border); border-radius: 8px; padding: 16px; margin: 0 0 20px; }
.md pre code { border: 0; padding: 0; background: none; }
.md-table-wrap { overflow-x: auto; -webkit-overflow-scrolling: touch; margin: 0 0 24px; border: 1px solid var(--border); border-radius: 10px; max-width: 100%; }
.md-table-wrap:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.md table { border-collapse: collapse; width: 100%; min-width: 520px; font-size: 14.5px; line-height: 1.5; }
.md th, .md td { text-align: left; vertical-align: top; padding: 10px 14px; border-bottom: 1px solid var(--border); }
.md th { color: var(--text); font-weight: 700; background: var(--bg-elevated); white-space: nowrap; }
.md tr:last-child td { border-bottom: 0; }
.md-figure { margin: 8px 0 28px; }
.md-figure img { display: block; width: 100%; height: auto; border: 1px solid var(--border); border-radius: 10px; background: #fff; }
.md-figure figcaption { margin-top: 10px; font-size: 13.5px; line-height: 1.5; color: var(--text-muted, var(--text-secondary)); }
.md-quote { position: relative; margin: 0 0 24px; padding: 16px 18px 16px; background: var(--bg-elevated); border: 1px solid var(--border); border-left: 3px solid var(--accent); border-radius: 10px; }
.md-quote-body { color: var(--text); font-size: 15px; }
.md-quote-body p { margin: 0 0 10px; white-space: pre-line; }
.md-quote-body li { white-space: pre-line; }
.md-quote-body ol, .md-quote-body ul { margin: 0 0 10px; }
.md-quote-body p:last-child { margin: 0; }
.md-quote-copy { display: inline-flex; margin-top: 12px; font: 600 12px/1 var(--mono); letter-spacing: .04em; padding: 8px 12px; border-radius: 6px; border: 1px solid var(--border); background: var(--bg); color: var(--text-secondary); cursor: pointer; }
.md-quote-copy:hover { color: var(--accent); border-color: var(--accent); }
`;
