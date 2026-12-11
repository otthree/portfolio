import Image from "next/image"

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ""

const links = [
  { label: "email", href: "mailto:dlee23@uw.edu" },
  { label: "github", href: "https://github.com/otthree" },
  { label: "linkedin", href: "https://www.linkedin.com/in/dae-hyun-lee-1a9461254/" },
  { label: "resume", href: `${basePath}/resume.pdf` },
]

export function HeroSection() {
  return (
    <header>
      <Image
        src={`${basePath}/images/daehyun.jpg`}
        alt="Dae Hyun Lee"
        width={160}
        height={240}
        className="mb-8"
        priority
      />

      <h1>Dae Hyun Lee</h1>

      <p className="muted mt-3 mb-0">
        UW MSDS &rsquo;27 | Student Fellow @ Databricks
      </p>

      <p className="mt-6 mb-6">
        hi! I&apos;m a data scientist and ML engineer who builds machine learning products
        end-to-end, from raw data to deployment, with hands-on experience in deep learning,
        LLM applications, and data pipelines.
      </p>

      <ul>
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  )
}
