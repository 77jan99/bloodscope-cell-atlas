import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  CircleAlert,
  CircleHelp,
  Dna,
  ExternalLink,
  FileImage,
  FlaskConical,
  Layers3,
  Microscope,
  ScanLine,
  ShieldCheck,
  Upload,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type DragEvent } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HemoLens — Blood Cell Intelligence" },
      {
        name: "description",
        content:
          "Explore a public blood-cell detection model in an interactive, image-first microscope workspace.",
      },
      { property: "og:title", content: "HemoLens — Blood Cell Intelligence" },
      {
        property: "og:description",
        content:
          "Explore a public blood-cell detection model in an interactive, image-first microscope workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type SampleCell = {
  x: number;
  y: number;
  r: number;
  kind: "rbc" | "wbc" | "platelet";
};

const sampleCells: SampleCell[] = [
  { x: 82, y: 80, r: 25, kind: "rbc" },
  { x: 190, y: 68, r: 20, kind: "rbc" },
  { x: 289, y: 90, r: 28, kind: "wbc" },
  { x: 392, y: 62, r: 22, kind: "rbc" },
  { x: 492, y: 91, r: 27, kind: "rbc" },
  { x: 576, y: 66, r: 20, kind: "rbc" },
  { x: 142, y: 166, r: 28, kind: "rbc" },
  { x: 241, y: 182, r: 23, kind: "rbc" },
  { x: 367, y: 168, r: 32, kind: "wbc" },
  { x: 476, y: 178, r: 20, kind: "rbc" },
  { x: 556, y: 160, r: 27, kind: "rbc" },
  { x: 68, y: 253, r: 21, kind: "rbc" },
  { x: 186, y: 273, r: 30, kind: "rbc" },
  { x: 295, y: 271, r: 23, kind: "rbc" },
  { x: 433, y: 267, r: 29, kind: "rbc" },
  { x: 541, y: 265, r: 30, kind: "wbc" },
  { x: 122, y: 360, r: 29, kind: "rbc" },
  { x: 260, y: 366, r: 20, kind: "rbc" },
  { x: 379, y: 359, r: 24, kind: "rbc" },
  { x: 490, y: 363, r: 22, kind: "rbc" },
  { x: 567, y: 374, r: 25, kind: "rbc" },
  { x: 97, y: 440, r: 22, kind: "rbc" },
  { x: 216, y: 449, r: 26, kind: "rbc" },
  { x: 329, y: 448, r: 19, kind: "rbc" },
  { x: 444, y: 446, r: 28, kind: "rbc" },
  { x: 562, y: 450, r: 20, kind: "rbc" },
  { x: 195, y: 110, r: 4, kind: "platelet" },
  { x: 517, y: 222, r: 5, kind: "platelet" },
  { x: 275, y: 330, r: 4, kind: "platelet" },
  { x: 583, y: 304, r: 5, kind: "platelet" },
  { x: 54, y: 324, r: 4, kind: "platelet" },
  { x: 340, y: 103, r: 4, kind: "platelet" },
];

function MicroscopeField({ annotated = false }: { annotated?: boolean }) {
  return (
    <svg
      aria-label={
        annotated
          ? "Illustrative microscope field with sample cell markers"
          : "Illustration of blood cells under a microscope"
      }
      className="field-visual"
      viewBox="0 0 640 500"
      role="img"
    >
      <defs>
        <radialGradient id="slideWash" cx="45%" cy="40%" r="80%">
          <stop offset="0%" stopColor="var(--field-wash)" />
          <stop offset="100%" stopColor="var(--field-deep)" />
        </radialGradient>
        <radialGradient id="rbcFill" cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor="var(--cell-center)" />
          <stop offset="62%" stopColor="var(--cell-light)" />
          <stop offset="100%" stopColor="var(--cell-edge)" />
        </radialGradient>
        <radialGradient id="wbcFill" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="var(--white-cell-light)" />
          <stop offset="100%" stopColor="var(--white-cell-dark)" />
        </radialGradient>
        <filter id="cellSoftGlow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="640" height="500" fill="url(#slideWash)" />
      <path d="M0 126C95 92 155 160 255 125S418 90 640 137M0 342C124 300 225 389 348 345S512 298 640 326" fill="none" stroke="var(--field-ripple)" strokeWidth="1" opacity=".55" />
      {sampleCells.map((cell, index) => {
        const fill =
          cell.kind === "wbc"
            ? "url(#wbcFill)"
            : cell.kind === "platelet"
              ? "var(--platelet-fill)"
              : "url(#rbcFill)";
        const boxColor =
          cell.kind === "wbc"
            ? "var(--marker-wbc)"
            : cell.kind === "platelet"
              ? "var(--marker-platelet)"
              : "var(--marker-rbc)";
        return (
          <g key={`${cell.kind}-${index}`}>
            {cell.kind === "rbc" && (
              <ellipse
                cx={cell.x}
                cy={cell.y}
                rx={cell.r}
                ry={cell.r * 0.86}
                fill={fill}
                opacity=".86"
                transform={`rotate(${(index * 17) % 70 - 35} ${cell.x} ${cell.y})`}
              />
            )}
            {cell.kind === "wbc" && (
              <g filter="url(#cellSoftGlow)">
                <circle cx={cell.x} cy={cell.y} r={cell.r} fill={fill} opacity=".48" />
                <path
                  d={`M${cell.x - cell.r * 0.52} ${cell.y - cell.r * 0.1}c-2-9 7-14 14-9 9-5 18 2 14 10 5 7-1 16-10 15-6 7-17 1-15-7-6-2-7-5-3-9Z`}
                  fill="var(--nucleus-fill)"
                  opacity=".9"
                />
                <circle cx={cell.x} cy={cell.y} r={cell.r} fill="none" stroke="var(--white-cell-stroke)" strokeWidth="1.4" />
              </g>
            )}
            {cell.kind === "platelet" && (
              <g>
                <circle cx={cell.x} cy={cell.y} r={cell.r} fill={fill} />
                <circle cx={cell.x + 5} cy={cell.y - 2} r={cell.r * 0.55} fill="var(--platelet-glint)" />
              </g>
            )}
            {annotated && (
              <rect
                x={cell.x - cell.r - 5}
                y={cell.y - cell.r - 5}
                width={(cell.r + 5) * 2}
                height={(cell.r + 5) * 2}
                rx="5"
                fill="none"
                stroke={boxColor}
                strokeWidth="1.4"
                strokeDasharray={cell.kind === "platelet" ? "2 2" : "none"}
                opacity=".92"
              />
            )}
          </g>
        );
      })}
      <circle cx="320" cy="250" r="236" fill="none" stroke="var(--field-ring)" strokeWidth="1" opacity=".55" />
      <circle cx="320" cy="250" r="242" fill="none" stroke="var(--field-ring)" strokeWidth=".5" opacity=".26" />
    </svg>
  );
}

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span className="brand-mark__core" />
      <span className="brand-mark__satellite" />
    </span>
  );
}

function Index() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [sampleReady, setSampleReady] = useState(true);
  const [sampleScanned, setSampleScanned] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (previewUrl?.startsWith("blob:")) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const loadFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setNotice("Choose an image file to preview it in this workspace.");
      return;
    }
    const url = URL.createObjectURL(file);
    setSelectedFile(file);
    setPreviewUrl(url);
    setSampleReady(false);
    setSampleScanned(false);
    setNotice("Image preview is local to this page. Live detection is not connected yet.");
  };

  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setIsDragging(false);
    loadFile(event.dataTransfer.files.item(0) ?? undefined);
  };

  const chooseSample = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setSampleReady(true);
    setSampleScanned(false);
    setNotice("Sample field loaded. Its boxes and counts are illustrative demo data.");
  };

  const runAnalysis = () => {
    if (selectedFile) {
      setNotice(
        "Your image is previewed locally. Connect the Roboflow model to run detections on uploaded images.",
      );
      return;
    }
    setSampleScanned(true);
    setNotice("Illustrative sample annotations shown below — not a model response or diagnosis.");
  };

  return (
    <main className="lab-shell">
      <div className="ambient ambient--one" />
      <div className="ambient ambient--two" />
      <header className="topbar">
        <a className="brand-lockup" href="#home" aria-label="HemoLens home">
          <BrandMark />
          <span className="brand-wordmark">hemo<span>lens</span></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#workspace">Workspace</a>
          <a href="#dataset">The dataset</a>
          <a href="#about">How it works</a>
        </nav>
        <a className="topbar-link" href="https://universe.roboflow.com/team-roboflow/blood-cell-detection-1ekwu" target="_blank" rel="noreferrer">
          <span className="topbar-link__dot" />
          <span>Model reference</span>
          <ExternalLink size={14} strokeWidth={1.8} />
        </a>
      </header>

      <section id="home" className="hero section-wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow__line" /> AN OPEN LAB FOR CELL DISCOVERY</div>
          <h1>Small cells.<br /><span>Big picture.</span></h1>
          <p className="hero-description">
            See a blood smear differently. Explore an open detection model, inspect its dataset, and make every cell count.
          </p>
          <div className="hero-actions">
            <a className="button button--primary" href="#workspace">
              <Microscope size={17} />
              Open the lab
              <ArrowRight size={16} />
            </a>
            <a className="text-link" href="#dataset">Meet the model <ArrowUpRight size={16} /></a>
          </div>
          <div className="hero-footnote"><ShieldCheck size={15} /> Research demo · not for clinical use</div>
        </div>

        <div className="hero-stage" aria-label="Animated 3D blood cell illustration">
          <div className="stage-halo" />
          <div className="stage-ring stage-ring--outer" />
          <div className="stage-ring stage-ring--inner" />
          <div className="cell-orb cell-orb--red">
            <div className="cell-orb__rim" />
            <div className="cell-orb__well" />
            <div className="cell-orb__shine" />
          </div>
          <div className="cell-orb cell-orb--white">
            <div className="cell-orb__nucleus" />
            <div className="cell-orb__spark cell-orb__spark--a" />
            <div className="cell-orb__spark cell-orb__spark--b" />
          </div>
          <div className="cell-orb cell-orb--gold">
            <div className="cell-orb__well" />
          </div>
          <div className="stage-callout stage-callout--top"><span>01</span> CELL MORPHOLOGY</div>
          <div className="stage-callout stage-callout--bottom"><span className="stage-callout__signal" /> 3 CLASSES IN FOCUS</div>
          <div className="stage-coordinates">37° 46′ N<br />122° 25′ W</div>
        </div>

        <a className="scroll-hint" href="#workspace" aria-label="Scroll to the analysis workspace">
          <span>SCROLL TO EXPLORE</span><ArrowDown size={14} />
        </a>
      </section>

      <section id="workspace" className="workspace-section section-wrap">
        <div className="section-heading">
          <div>
            <div className="eyebrow eyebrow--dark"><span className="eyebrow__line" /> THE EXPLORATION DESK</div>
            <h2>Bring your own slide.</h2>
            <p className="section-intro">Preview an image or open the annotated sample field. Model-backed analysis needs a Roboflow connection.</p>
          </div>
          <div className="workspace-status"><span className="status-dot" /> SAMPLE MODE <span className="status-divider" /> V3 MODEL REFERENCE</div>
        </div>

        <div className="workspace-grid">
          <div className="scan-card">
            <div className="scan-card__topline">
              <div className="scan-card__title"><span className="scan-icon"><ScanLine size={17} /></span><span>MICROSCOPE VIEW</span></div>
              <span className="scan-card__scale">40× <span>MAGNIFICATION</span></span>
            </div>
            <div className={`viewfinder ${isDragging ? "viewfinder--dragging" : ""}`}>
              {previewUrl ? (
                <div className="uploaded-preview">
                  <img src={previewUrl} alt={`Local preview of ${selectedFile?.name ?? "uploaded microscope image"}`} />
                  <div className="preview-badge"><FileImage size={13} /> LOCAL PREVIEW</div>
                  <button
                    className="remove-image"
                    type="button"
                    onClick={() => {
                      setSelectedFile(null);
                      setPreviewUrl(null);
                      setSampleReady(false);
                      setNotice(null);
                    }}
                    aria-label="Remove uploaded image"
                  ><X size={15} /></button>
                </div>
              ) : sampleReady ? (
                <div className="sample-image-wrap">
                  <MicroscopeField annotated={sampleScanned} />
                  <div className="sample-image-top"><span className="sample-live-dot" /> {sampleScanned ? "DEMO ANNOTATIONS" : "REFERENCE FIELD"}</div>
                  <span className="field-corner field-corner--tl" /><span className="field-corner field-corner--tr" />
                  <span className="field-corner field-corner--bl" /><span className="field-corner field-corner--br" />
                  {sampleScanned && <div className="scale-mark"><span /> 10 μm</div>}
                </div>
              ) : (
                <label
                  className="upload-zone"
                  htmlFor="slide-upload"
                  onDragOver={(event) => { event.preventDefault(); setIsDragging(true); }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                >
                  <span className="upload-icon"><Upload size={19} /></span>
                  <span className="upload-heading">Drop an image to preview</span>
                  <span className="upload-description">Microscope slides, smears, or cell imagery</span>
                  <span className="upload-browse">Choose an image <ChevronRight size={14} /></span>
                  <span className="upload-local-note">Preview stays in this browser</span>
                </label>
              )}
              {selectedFile && (
                <div className="file-caption"><FileImage size={13} /><span>{selectedFile.name}</span></div>
              )}
            </div>
            <input
              ref={fileInputRef}
              className="visually-hidden"
              id="slide-upload"
              type="file"
              accept="image/*"
              onChange={(event) => loadFile(event.currentTarget.files?.item(0) ?? undefined)}
              aria-label="Upload microscope image"
            />
            <div className="scan-actions">
              <button className="button button--scan" type="button" onClick={runAnalysis}>
                <ScanLine size={16} /> {selectedFile ? "Check analysis status" : sampleScanned ? "Refresh sample view" : "Run sample scan"}
              </button>
              <button className="button button--quiet" type="button" onClick={() => fileInputRef.current?.click()}>
                <Upload size={15} /> Upload image
              </button>
              {!selectedFile && <button className="sample-link" type="button" onClick={chooseSample}>Reset sample</button>}
            </div>
            <div className="scan-disclaimer"><CircleAlert size={14} /> Demo annotations are illustrative and are not model output, medical advice, or a diagnosis.</div>
            {notice && <p className="inline-notice" role="status">{notice}</p>}
          </div>

          <aside className="results-card" aria-label="Sample detection summary">
            <div className="results-card__header">
              <div><span className="results-kicker">{sampleScanned ? "ILLUSTRATIVE SAMPLE" : "SAMPLE OVERVIEW"}</span><h3>{sampleScanned ? "Field annotations" : "What you can explore"}</h3></div>
              <span className="results-mark"><Activity size={18} /></span>
            </div>
            <p className="results-note">{sampleScanned ? "Example counts below are static demo content — not detections from the model." : "A visual tour of the three cell classes in this public research dataset."}</p>
            <div className="cell-legend">
              <div className="legend-row"><span className="legend-symbol legend-symbol--rbc"><span /></span><span className="legend-name">Red blood cells<small>ERYTHROCYTES</small></span><strong>{sampleScanned ? "18" : "RBC"}</strong></div>
              <div className="legend-row"><span className="legend-symbol legend-symbol--wbc"><span /></span><span className="legend-name">White blood cells<small>LEUKOCYTES</small></span><strong>{sampleScanned ? "3" : "WBC"}</strong></div>
              <div className="legend-row"><span className="legend-symbol legend-symbol--plt"><span /></span><span className="legend-name">Platelets<small>THROMBOCYTES</small></span><strong>{sampleScanned ? "6" : "PLT"}</strong></div>
            </div>
            <div className="results-footer">
              <div className="results-footer__status"><span className="results-footer__dot" /> {sampleScanned ? "DEMO COMPLETE" : "READY TO EXPLORE"}</div>
              <span>{sampleScanned ? "Sample data" : "Preview only"}</span>
            </div>
            <div className="connection-callout">
              <span className="connection-icon"><FlaskConical size={16} /></span>
              <span><b>Want real detections?</b><small>Connect the Roboflow model to analyze your own images.</small></span>
              <ArrowUpRight size={15} />
            </div>
          </aside>
        </div>
      </section>

      <section id="dataset" className="dataset-section section-wrap">
        <div className="dataset-intro">
          <span className="dataset-icon"><Dna size={20} /></span>
          <div><div className="eyebrow eyebrow--dark"><span className="eyebrow__line" /> UNDER THE COVERS</div><h2>A small dataset,<br />a useful starting point.</h2></div>
        </div>
        <div className="dataset-stats">
          <div className="dataset-stat"><strong>364</strong><span>MICROSCOPE IMAGES</span><small>Public research dataset</small></div>
          <div className="dataset-stat"><strong>03</strong><span>CELL CLASSES</span><small>RBC · WBC · Platelets</small></div>
          <div className="dataset-stat"><strong>v3</strong><span>MODEL VERSION</span><small>Blood Cell Detection</small></div>
          <a className="dataset-stat dataset-stat--source" href="https://universe.roboflow.com/team-roboflow/blood-cell-detection-1ekwu" target="_blank" rel="noreferrer"><span className="source-topline">OPEN DATASET <ArrowUpRight size={15} /></span><span className="source-name">Roboflow Universe</span><small>Public-domain reference · 2024</small></a>
        </div>
      </section>

      <section id="about" className="about-section section-wrap">
        <div className="about-card">
          <div className="about-card__visual"><div className="scan-ring" /><div className="scan-crosshair"><span /><span /></div><div className="about-chip"><Layers3 size={15} /> OBJECT DETECTION</div></div>
          <div className="about-copy">
            <div className="eyebrow eyebrow--light"><span className="eyebrow__line" /> MADE FOR EXPLORATION</div>
            <h2>From pixels<br />to perspective.</h2>
            <p>HemoLens is a hackathon prototype for exploring open computer-vision research. The reference model separates red cells, white cells, and platelets — with room to learn what detection can, and cannot, tell us.</p>
            <a className="about-link" href="https://universe.roboflow.com/team-roboflow/blood-cell-detection-1ekwu" target="_blank" rel="noreferrer">Explore the original model <ArrowRight size={15} /></a>
          </div>
        </div>
        <div className="safety-note"><ShieldCheck size={16} /><span><b>Research & education only.</b> This prototype is not a medical device and must not be used to diagnose or guide treatment.</span><CircleHelp size={16} /></div>
      </section>

      <footer className="footer section-wrap">
        <a className="brand-lockup brand-lockup--footer" href="#home"><BrandMark /><span className="brand-wordmark">hemo<span>lens</span></span></a>
        <span className="footer-note">A clearer lens on open research.</span>
        <a className="footer-top" href="#home">BACK TO TOP <ArrowUpRight size={14} /></a>
      </footer>
    </main>
  );
}