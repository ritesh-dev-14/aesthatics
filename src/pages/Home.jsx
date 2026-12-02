import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import image1 from "../images/image1.webp";
import image2 from "../images/image2.webp";
import image3 from "../images/image3.webp";
import image4 from "../images/image4.webp";
import image5 from "../images/image5.webp";
import image6 from "../images/image6.webp";
import image7 from "../images/image7.webp";
import image8 from "../images/image8.webp";
import image9 from "../images/image9.webp";
import image10 from "../images/image10.webp";
import image11 from "../images/image11.webp";
import image12 from "../images/image12.webp";

const frameModules = import.meta.glob('../../frames/ezgif-frame-*.jpg', {
  eager: true,
  import: 'default',
  query: '?url',
});
const heroFrames = Object.keys(frameModules)
  .sort()
  .map((path) => frameModules[path]);

const scrollFrameModules = import.meta.glob('../../frames1/ezgif-frame-*.jpg', {
  eager: true,
  import: 'default',
  query: '?url',
});
const scrollFrames = Object.keys(scrollFrameModules)
  .sort()
  .map((path) => scrollFrameModules[path]);

const collections = [
  {
    number: '01',
    name: 'Curtains',
    detail: 'Light, framed beautifully.',
    image: image8,
  },
  {
    number: '02',
    name: 'Upholstery',
    detail: 'Made for everyday living.',
    image: image5,
  },
  {
    number: '03',
    name: 'Blinds',
    detail: 'A softer way to shape light.',
    image: image6,
  },
];

const spaces = [
  {
    name: 'Curtains',
    detail: 'Let the light in, just so.',
    image: image9,
    alt: 'Soft daylight filtered through elegant curtains',
  },
  {
    name: 'Upholstery',
    detail: 'Comfort in every detail.',
    image: image7,
    alt: 'Warm, textured upholstery in a thoughtfully designed room',
  },
  {
    name: 'Blinds',
    detail: 'A little more control over the light.',
    image: image3,
    alt: 'Sunlight and considered window treatments in a modern interior',
  },
  {
    name: 'Living',
    detail: 'Made for the moments in between.',
    image: image1,
    alt: 'A calm, naturally layered living space',
  },
  {
    name: 'Hospitality',
    detail: 'A warm welcome, in every room.',
    image: image12,
    alt: 'A refined interior designed for guests',
  },
];

const reveal = {
  hidden: { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

function CollectionCard({ item, index }) {
  const cardRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start 90%', 'end 10%'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], reduceMotion ? ['0%', '0%'] : ['7%', '-7%']);
  const imageScale = useTransform(scrollYProgress, [0, 0.45, 1], reduceMotion ? [1, 1, 1] : [1.08, 1, 1.04]);
  const imageReveal = useTransform(
    scrollYProgress,
    [0, 0.35, 1],
    reduceMotion ? ['inset(0)', 'inset(0)', 'inset(0)'] : ['inset(12% 0 12% 0)', 'inset(0)', 'inset(0)']
  );

  return (
    <motion.article
      ref={cardRef}
      className={`collection-card${index === 1 ? ' collection-card--offset' : ''}`}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to="/collections" className="collection-card__link">
        <div className="collection-card__image">
          <motion.img
            src={item.image}
            alt={`${item.name} fabric collection`}
            loading="lazy"
            style={{ y: imageY, scale: imageScale, clipPath: imageReveal }}
          />
          <span className="collection-card__arrow"><ArrowUpRight size={20} /></span>
          <span className="collection-card__image-label">Aesthetic Homez</span>
        </div>
        <div className="collection-card__caption">
          <span className="collection-card__number">{item.number}</span>
          <div>
            <h3>{item.name}</h3>
            <p>{item.detail}</p>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

function EditorialSection() {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const firstLineX = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : ['12%', '-12%']);
  const secondLineX = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : ['-10%', '10%']);

  return (
    <section ref={sectionRef} className="editorial-section" aria-label="Our design philosophy">
      <div className="editorial-heading">
        <p className="editorial-kicker">Aesthetic Homez · Panipat, India</p>
        <p className="editorial-intro">
          We believe the feeling of a room is found in the details you can touch,
          and the light you let in.
        </p>
      </div>

      <div className="editorial-type" aria-label="A language of matter and light">
        <motion.div className="editorial-line-row" style={{ x: firstLineX }}>
          <span className="editorial-line editorial-line--first">A</span>
          <div className="editorial-image-wrap">
          <motion.img
            initial={{ opacity: 0, scale: 0.72, y: 36 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            src={image2}
            alt="Warm, thoughtfully layered living room"
          />
          </div>
          <span className="editorial-line editorial-line--first">language</span>
        </motion.div>
        <motion.p className="editorial-line editorial-line--second" style={{ x: secondLineX }}>
          of matter &amp; light.
        </motion.p>
      </div>

      <div className="editorial-footer">
        <span>Thoughtful fabrics. Considered spaces.</span>
        <span>Scroll to discover <ArrowDown size={15} aria-hidden="true" /></span>
      </div>
    </section>
  );
}

function FullscreenFeature() {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start start'],
  });
  const frameScale = useTransform(scrollYProgress, [0, 1], reduceMotion ? [1, 1] : [0.86, 1]);
  const frameOpacity = useTransform(scrollYProgress, [0, 1], reduceMotion ? [1, 1] : [0.8, 1]);
  const frameY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [36, 0]);
  const imageScale = useTransform(scrollYProgress, [0, 1], reduceMotion ? [1, 1] : [1.12, 1]);
  const copyOpacity = useTransform(scrollYProgress, [0.35, 0.85], reduceMotion ? [1, 1] : [0, 1]);
  const copyY = useTransform(scrollYProgress, [0.35, 0.85], reduceMotion ? [0, 0] : [24, 0]);
  const wordAOpacity = useTransform(scrollYProgress, reduceMotion ? [0, 1] : [0.1, 0.22], reduceMotion ? [1, 1] : [0, 1]);
  const wordSofterOpacity = useTransform(scrollYProgress, reduceMotion ? [0, 1] : [0.2, 0.34], reduceMotion ? [1, 1] : [0, 1]);
  const wordKindOpacity = useTransform(scrollYProgress, reduceMotion ? [0, 1] : [0.3, 0.44], reduceMotion ? [1, 1] : [0, 1]);
  const wordOfOpacity = useTransform(scrollYProgress, reduceMotion ? [0, 1] : [0.4, 0.54], reduceMotion ? [1, 1] : [0, 1]);
  const wordBeautifulOpacity = useTransform(scrollYProgress, reduceMotion ? [0, 1] : [0.5, 0.64], reduceMotion ? [1, 1] : [0, 1]);

  return (
    <section ref={sectionRef} className="fullscreen-feature" aria-label="Aesthetic Homez interiors">
      <motion.div
        className="fullscreen-feature__frame"
        style={{ opacity: frameOpacity, scale: frameScale, y: frameY }}
      >
        <motion.img
          className="fullscreen-feature__image"
          src={image11}
          alt="A calm, sunlit living room layered with natural textures"
          loading="lazy"
          style={{ scale: imageScale }}
        />
        <div className="fullscreen-feature__shade" />
        <motion.div className="fullscreen-feature__copy" style={{ y: copyY }}>
          <motion.p className="fullscreen-feature__eyebrow" style={{ opacity: copyOpacity }}>
            The art of feeling at home
          </motion.p>
          <h2>
            <motion.span style={{ opacity: wordAOpacity }}>A</motion.span>{' '}
            <motion.span style={{ opacity: wordSofterOpacity }}>softer</motion.span>{' '}
            <motion.span style={{ opacity: wordKindOpacity }}>kind</motion.span>
            <br />
            <motion.span style={{ opacity: wordOfOpacity }}>of</motion.span>{' '}
            <em><motion.span style={{ opacity: wordBeautifulOpacity }}>beautiful.</motion.span></em>
          </h2>
          <motion.div style={{ opacity: copyOpacity }}>
            <Link to="/collections" className="fullscreen-feature__link">
              Explore the collection <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </motion.div>
        </motion.div>
        <span className="fullscreen-feature__caption">Aesthetic Homez · Made for living</span>
      </motion.div>
    </section>
  );
}

function ScrollFrameSequence() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const ambientCanvasRef = useRef(null);
  const frameCounterRef = useRef(null);
  const renderProgressRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const sideOpacity = useTransform(scrollYProgress, [0, 0.12, 0.88, 1], reduceMotion ? [1, 1, 1, 1] : [0.35, 1, 1, 0.35]);
  const leftSideX = useTransform(scrollYProgress, [0, 0.12, 0.88, 1], reduceMotion ? [0, 0, 0, 0] : [-16, 0, 0, -12]);
  const rightSideX = useTransform(scrollYProgress, [0, 0.12, 0.88, 1], reduceMotion ? [0, 0, 0, 0] : [16, 0, 0, 12]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ambientCanvas = ambientCanvasRef.current;
    const section = sectionRef.current;
    const context = canvas?.getContext('2d');
    const ambientContext = ambientCanvas?.getContext('2d');

    if (!canvas || !context || !section || scrollFrames.length === 0) {
      console.error('The homepage scroll frame sequence could not be initialized.');
      return undefined;
    }

    const imageCache = new Map();
    let frameIndex = 0;
    let drawnIndex = -1;
    let drawRequest = 0;
    let resizeObserver;

    const frameLabel = (index) => `${String(index + 1).padStart(3, '0')} / ${scrollFrames.length}`;

    const draw = (image) => {
      if (!image?.complete || !image.naturalWidth || !canvas.width || !canvas.height) return;

      const { width, height } = canvas;
      const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight);
      const drawWidth = image.naturalWidth * scale;
      const drawHeight = image.naturalHeight * scale;

      context.clearRect(0, 0, width, height);
      context.drawImage(
        image,
        (width - drawWidth) / 2,
        (height - drawHeight) / 2,
        drawWidth,
        drawHeight,
      );

      if (ambientContext && ambientCanvas && window.innerWidth <= 700) {
        ambientContext.clearRect(0, 0, ambientCanvas.width, ambientCanvas.height);
        ambientContext.drawImage(image, 0, 0, ambientCanvas.width, ambientCanvas.height);
      }
    };

    const drawNearestFrame = () => {
      drawRequest = 0;
      let nearestIndex = -1;
      let nearestDistance = Infinity;

      imageCache.forEach((image, index) => {
        if (image.complete && image.naturalWidth > 0) {
          const distance = Math.abs(index - frameIndex);
          if (distance < nearestDistance) {
            nearestIndex = index;
            nearestDistance = distance;
          }
        }
      });

      if (nearestIndex >= 0 && nearestIndex !== drawnIndex) {
        drawnIndex = nearestIndex;
        draw(imageCache.get(nearestIndex));
      }
    };

    const requestDraw = () => {
      if (!drawRequest) drawRequest = window.requestAnimationFrame(drawNearestFrame);
    };

    const loadFrame = (index) => {
      if (index < 0 || index >= scrollFrames.length || imageCache.has(index)) return;

      const image = new Image();
      image.decoding = 'async';
      imageCache.set(index, image);
      image.onload = requestDraw;
      image.onerror = () => {
        imageCache.delete(index);
        console.error(`Failed to load homepage scroll frame ${frameLabel(index)}.`);
      };
      image.src = scrollFrames[index];
    };

    const prepareFrames = (index) => {
      const first = Math.max(0, index - 8);
      const last = Math.min(scrollFrames.length - 1, index + 16);

      for (let frame = first; frame <= last; frame += 1) loadFrame(frame);

      imageCache.forEach((image, cachedIndex) => {
        if (cachedIndex < first - 8 || cachedIndex > last + 8) {
          image.onload = null;
          image.onerror = null;
          imageCache.delete(cachedIndex);
        }
      });
    };

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * pixelRatio);
      canvas.height = Math.round(rect.height * pixelRatio);
      if (ambientCanvas) {
        ambientCanvas.width = 320;
        ambientCanvas.height = 180;
      }
      drawnIndex = -1;
      requestDraw();
    };

    renderProgressRef.current = (progress) => {
      frameIndex = Math.max(0, Math.min(scrollFrames.length - 1, Math.round(progress * (scrollFrames.length - 1))));
      if (frameCounterRef.current) frameCounterRef.current.textContent = frameLabel(frameIndex);
      prepareFrames(frameIndex);
      requestDraw();
    };

    const firstFrame = new Image();
    firstFrame.decoding = 'async';
    imageCache.set(0, firstFrame);
    firstFrame.onload = requestDraw;
    firstFrame.onerror = () => console.error('Failed to load the first homepage scroll frame.');
    firstFrame.src = scrollFrames[0];
    renderProgressRef.current(0);

    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(resizeCanvas);
      resizeObserver.observe(canvas);
    } else {
      window.addEventListener('resize', resizeCanvas);
    }
    resizeCanvas();

    return () => {
      renderProgressRef.current = null;
      if (drawRequest) window.cancelAnimationFrame(drawRequest);
      if (resizeObserver) resizeObserver.disconnect();
      else window.removeEventListener('resize', resizeCanvas);
      imageCache.forEach((image) => {
        image.onload = null;
        image.onerror = null;
      });
      imageCache.clear();
    };
  }, []);

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    renderProgressRef.current?.(progress);
  });

  return (
    <section
      ref={sectionRef}
      className="scroll-frame-sequence"
      aria-label="Scroll-controlled interior image sequence"
    >
      <div className="scroll-frame-sequence__stage">
        <motion.aside
          className="scroll-frame-sequence__side scroll-frame-sequence__side--left"
          style={{ opacity: sideOpacity, x: leftSideX }}
          aria-hidden="true"
        >
          <span className="scroll-frame-sequence__plus">+</span>
          <span className="scroll-frame-sequence__brand">AESTHETIC HOMEZ</span>
          <span className="scroll-frame-sequence__vertical">SPACES MADE PERSONAL</span>
          <span className="scroll-frame-sequence__coordinates">PANIPAT · INDIA</span>
        </motion.aside>
        <div className="scroll-frame-sequence__image-frame">
          <canvas ref={ambientCanvasRef} className="scroll-frame-sequence__ambient" aria-hidden="true" />
          <canvas ref={canvasRef} className="scroll-frame-sequence__canvas" aria-hidden="true" />
          <div className="scroll-frame-sequence__shade" />
        </div>
        <motion.aside
          className="scroll-frame-sequence__side scroll-frame-sequence__side--right"
          style={{ opacity: sideOpacity, x: rightSideX }}
          aria-hidden="true"
        >
          <div className="scroll-frame-sequence__sequence">
            <span>SEQUENCE</span>
            <span ref={frameCounterRef}>001 / {scrollFrames.length}</span>
          </div>
          <div className="scroll-frame-sequence__progress">
            <motion.span style={{ scaleY: scrollYProgress }} />
          </div>
          <div className="scroll-frame-sequence__signature">
            <span>THOUGHTFULLY MADE</span>
            <span>FOR BEAUTIFUL LIVING</span>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}

const storyWords = 'At home, the smallest details change how a room feels. Light softened by curtains, the comfort of thoughtfully made upholstery, and textures that invite you to slow down. Crafted with care in Panipat, for the moments that make a space yours.'.split(' ');

function ScrollRevealWord({ word, index, wordCount, scrollYProgress, reduceMotion }) {
  const start = (index / wordCount) * 0.94;
  const end = ((index + 1) / wordCount) * 0.94;
  const opacity = useTransform(scrollYProgress, [start, end], reduceMotion ? [1, 1] : [0.18, 1]);

  return <motion.span style={{ opacity }}>{word}</motion.span>;
}

function ScrollRevealStory() {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section ref={sectionRef} className="scroll-reveal-story" aria-label="Our approach to thoughtful living">
      <div className="scroll-reveal-story__content">
        <p className="scroll-reveal-story__eyebrow">Made for the feeling of home</p>
        <p className="scroll-reveal-story__text">
          {storyWords.map((word, index) => (
            <React.Fragment key={`${word}-${index}`}>
              <ScrollRevealWord
                word={word}
                index={index}
                wordCount={storyWords.length}
                scrollYProgress={scrollYProgress}
                reduceMotion={reduceMotion}
              />
              {index < storyWords.length - 1 ? ' ' : ''}
            </React.Fragment>
          ))}
        </p>
      </div>
    </section>
  );
}

function SpacesShowcase() {
  const [activeSpace, setActiveSpace] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <section className="spaces-section" aria-label="Explore our spaces">
      <div className="spaces-showcase">
        <div
          className="spaces-showcase__image"
          style={{ '--active-space': activeSpace }}
        >
          <div className="spaces-showcase__preview">
            <AnimatePresence mode="sync" initial={false}>
              <motion.img
                key={spaces[activeSpace].image}
                src={spaces[activeSpace].image}
                alt={spaces[activeSpace].alt}
                initial={{
                  opacity: 0,
                  clipPath: reduceMotion ? 'inset(0)' : 'inset(0 0 100% 0)',
                  scale: reduceMotion ? 1 : 1.035,
                }}
                animate={{ opacity: 1, clipPath: 'inset(0)', scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0.01 : 0.65, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>
            <span className="spaces-showcase__count">
              0{activeSpace + 1} <span>/</span> 0{spaces.length}
            </span>
          </div>
        </div>

        <div className="spaces-showcase__list" aria-label="Spaces and collections">
          {spaces.map((space, index) => (
            <button
              className={`spaces-showcase__item${activeSpace === index ? ' is-active' : ''}`}
              key={space.name}
              type="button"
              onMouseEnter={() => setActiveSpace(index)}
              onFocus={() => setActiveSpace(index)}
              onClick={() => setActiveSpace(index)}
              aria-pressed={activeSpace === index}
            >
              <span className="spaces-showcase__copy">
                <span className="spaces-showcase__name">{space.name}</span>
              </span>
              <span className="spaces-showcase__arrow">
                <ArrowUpRight size={20} aria-hidden="true" />
              </span>
            </button>
          ))}
          <Link to="/collections" className="spaces-showcase__link">
            Discover our collections <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const heroRef = useRef(null);
  const heroCanvasRef = useRef(null);
  const ambientCanvasRef = useRef(null);
  const frameCounterRef = useRef(null);
  const renderProgressRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  });
  const heroCopyOpacity = useTransform(scrollYProgress, [0, 0.1, 0.17], reduceMotion ? [1, 1, 1] : [1, 1, 0]);

  useEffect(() => {
    const canvas = heroCanvasRef.current;
    const ambientCanvas = ambientCanvasRef.current;
    const section = heroRef.current;
    const context = canvas?.getContext('2d');
    const ambientContext = ambientCanvas?.getContext('2d');

    if (!canvas || !context || !section || heroFrames.length === 0) {
      console.error('The homepage frame sequence could not be initialized.');
      return undefined;
    }

    const imageCache = new Map();
    let frameIndex = 0;
    let drawnIndex = -1;
    let drawRequest = 0;
    let resizeObserver;

    const frameLabel = (index) => `${String(index + 1).padStart(3, '0')} / ${heroFrames.length}`;

    const draw = (image) => {
      if (!image?.complete || !image.naturalWidth || !canvas.width || !canvas.height) return;

      const { width, height } = canvas;
      const scale = window.innerWidth <= 700
        ? Math.min(width / image.naturalWidth, height / image.naturalHeight)
        : Math.max(width / image.naturalWidth, height / image.naturalHeight);
      const drawWidth = image.naturalWidth * scale;
      const drawHeight = image.naturalHeight * scale;

      context.clearRect(0, 0, width, height);
      context.drawImage(
        image,
        (width - drawWidth) / 2,
        (height - drawHeight) / 2,
        drawWidth,
        drawHeight,
      );

      if (ambientContext && ambientCanvas && window.innerWidth <= 700) {
        ambientContext.clearRect(0, 0, ambientCanvas.width, ambientCanvas.height);
        ambientContext.drawImage(image, 0, 0, ambientCanvas.width, ambientCanvas.height);
      }
    };

    const drawNearestFrame = () => {
      drawRequest = 0;
      let nearestIndex = -1;
      let nearestDistance = Infinity;

      imageCache.forEach((image, index) => {
        if (image.complete && image.naturalWidth > 0) {
          const distance = Math.abs(index - frameIndex);
          if (distance < nearestDistance) {
            nearestIndex = index;
            nearestDistance = distance;
          }
        }
      });

      if (nearestIndex >= 0 && nearestIndex !== drawnIndex) {
        drawnIndex = nearestIndex;
        draw(imageCache.get(nearestIndex));
      }
    };

    const requestDraw = () => {
      if (!drawRequest) drawRequest = window.requestAnimationFrame(drawNearestFrame);
    };

    const loadFrame = (index) => {
      if (index < 0 || index >= heroFrames.length || imageCache.has(index)) return;

      const image = new Image();
      image.decoding = 'async';
      imageCache.set(index, image);
      image.onload = requestDraw;
      image.onerror = () => {
        imageCache.delete(index);
        console.error(`Failed to load homepage frame ${frameLabel(index)}.`);
      };
      image.src = heroFrames[index];
    };

    const prepareFrames = (index) => {
      const first = Math.max(0, index - 8);
      const last = Math.min(heroFrames.length - 1, index + 16);

      for (let frame = first; frame <= last; frame += 1) loadFrame(frame);

      imageCache.forEach((image, cachedIndex) => {
        if (cachedIndex < first - 8 || cachedIndex > last + 8) {
          image.onload = null;
          image.onerror = null;
          imageCache.delete(cachedIndex);
        }
      });
    };

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * pixelRatio);
      canvas.height = Math.round(rect.height * pixelRatio);
      if (ambientCanvas) {
        ambientCanvas.width = 320;
        ambientCanvas.height = 180;
      }
      drawnIndex = -1;
      requestDraw();
    };

    renderProgressRef.current = (progress) => {
      frameIndex = Math.max(0, Math.min(heroFrames.length - 1, Math.round(progress * (heroFrames.length - 1))));
      if (frameCounterRef.current) frameCounterRef.current.textContent = frameLabel(frameIndex);
      prepareFrames(frameIndex);
      requestDraw();
    };

    const firstFrame = new Image();
    firstFrame.decoding = 'async';
    imageCache.set(0, firstFrame);
    firstFrame.onload = requestDraw;
    firstFrame.onerror = () => console.error('Failed to load the first homepage frame.');
    firstFrame.src = heroFrames[0];
    renderProgressRef.current(0);

    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(resizeCanvas);
      resizeObserver.observe(canvas);
    } else {
      window.addEventListener('resize', resizeCanvas);
    }
    resizeCanvas();

    return () => {
      renderProgressRef.current = null;
      if (drawRequest) window.cancelAnimationFrame(drawRequest);
      if (resizeObserver) resizeObserver.disconnect();
      else window.removeEventListener('resize', resizeCanvas);
      imageCache.forEach((image) => {
        image.onload = null;
        image.onerror = null;
      });
      imageCache.clear();
    };
  }, []);

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    renderProgressRef.current?.(progress);
  });

  return (
    <div className="home-page">
      <section
        ref={heroRef}
        className="home-hero home-hero--sequence"
      >
        <div className="home-hero__stage">
          <canvas ref={ambientCanvasRef} className="home-hero__ambient" aria-hidden="true" />
          <canvas ref={heroCanvasRef} className="home-hero__canvas" aria-hidden="true" />
          <div className="home-hero__shade" />
          <motion.div className="home-hero__content" style={{ opacity: heroCopyOpacity }}>
            <motion.p
              className="home-hero__eyebrow"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduceMotion ? 0 : 0.25, duration: reduceMotion ? 0.01 : 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              Fabrics for the feeling of home
            </motion.p>
            <h1 className="home-hero__title" aria-label="Make room for beautiful living">
              <span className="home-hero__title-line">
                <motion.span
                  initial={{ y: reduceMotion ? 0 : '110%', opacity: reduceMotion ? 1 : 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: reduceMotion ? 0 : 0.4, duration: reduceMotion ? 0.01 : 1, ease: [0.22, 1, 0.36, 1] }}
                  aria-hidden="true"
                >
                  Make room for
                </motion.span>
              </span>
              <span className="home-hero__title-line">
                <motion.span
                  initial={{ y: reduceMotion ? 0 : '110%', opacity: reduceMotion ? 1 : 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: reduceMotion ? 0 : 0.58, duration: reduceMotion ? 0.01 : 1.05, ease: [0.22, 1, 0.36, 1] }}
                  aria-hidden="true"
                >
                  <em>beautiful living.</em>
                </motion.span>
              </span>
            </h1>
            <motion.div
              className="home-hero__bottom"
              initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reduceMotion ? 0 : 0.95, duration: reduceMotion ? 0.01 : 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <p>Considered curtains, upholstery &amp; blinds, made with care in Panipat.</p>
              <Link to="/collections" className="home-round-link" aria-label="Explore our collections">
                <ArrowUpRight size={21} aria-hidden="true" />
              </Link>
            </motion.div>
          </motion.div>
          <a className="home-hero__scroll" href="#our-story">
            <span>Scroll to explore</span>
            <ArrowDown size={15} aria-hidden="true" />
          </a>
          <span ref={frameCounterRef} className="home-hero__index">001 / {heroFrames.length}</span>
        </div>
      </section>

      <div id="our-story">
        <EditorialSection />
      </div>

      <SpacesShowcase />

      <FullscreenFeature />
      <ScrollFrameSequence />
      <ScrollRevealStory />

      <section className="collection-section">
        <div className="collection-heading">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={reveal}
          >
            <p className="section-eyebrow">Made to feel like you</p>
            <h2>Textures that<br /><em>make a home.</em></h2>
          </motion.div>
          <motion.p
            className="collection-heading__note"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={reveal}
          >
            From the first touch to the last light of day, find the details that
            make your space your own.
          </motion.p>
        </div>

        <div className="collection-grid">
          {collections.map((item, index) => (
            <CollectionCard item={item} index={index} key={item.number} />
          ))}
        </div>
        <div className="collection-cta">
          <Link to="/collections" className="text-link">
            Explore all collections <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="craft-section">
        <motion.div
          className="craft-image"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={image4}
            alt="A calm, naturally layered interior"
            loading="lazy"
          />
        </motion.div>
        <motion.div
          className="craft-copy"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={reveal}
        >
          <p className="section-eyebrow">Rooted in Panipat</p>
          <h2>Thoughtful by nature.<br /><em>Beautiful by design.</em></h2>
          <p className="craft-copy__body">
            We bring together thoughtful design and textile craftsmanship to
            create fabrics for the way people really live. Personal, enduring,
            and made to be lived with.
          </p>
          <Link to="/about" className="text-link">
            Get to know us <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </motion.div>
        <span className="craft-caption">Considered materials, made for living.</span>
      </section>

      <section className="home-contact">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={reveal}
        >
          <p className="section-eyebrow">A space of your own</p>
          <h2>Let’s make something<br /><em>feel like home.</em></h2>
          <Link to="/contact" className="home-contact__button">
            Start a conversation <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
