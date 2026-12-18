
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Scale,
  ArrowRight,
  X,
  ChevronLeft,
  ChevronRight,
  Images,
} from "lucide-react";
import "./OfficeGallery.css";

const galleryImages = [
  {
    src: "/images/office-interior-1.png",
    title: "Office Interior",
    alt: "Neem Legal office interior",
  },
  {
    src: "/images/office-interior-2.png",
    title: "Professional Workspace",
    alt: "Professional legal workspace",
  },
  {
    src: "/images/office-awards.png",
    title: "Awards & Trophies",
    alt: "Awards and trophies of Adv. Shobha H.K.",
  },
  {
    src: "/images/office-certificates.png",
    title: "Certificates",
    alt: "Professional certificates displayed in office",
  },
  {
    src: "/images/office-recognition.png",
    title: "Professional Recognition",
    alt: "Professional appreciation letters",
  },
  {
    src: "/images/office-entrance.png",
    title: "Office Entrance",
    alt: "Neem Legal office entrance",
  },
  {
    src: "/images/office-workspace.png",
    title: "Legal Workspace",
    alt: "Legal office workspace",
  },
  {
    src: "/images/office-library.png",
    title: "Legal Library",
    alt: "Legal books and library",
  },
  {
    src: "/images/office-meeting.png",
    title: "Meeting Space",
    alt: "Office meeting space",
  },
  
];

const OfficeGallery = () => {
  const [activeImage, setActiveImage] = useState(null);

  const openImage = (index) => {
    setActiveImage(index);
  };

  const closeImage = () => {
    setActiveImage(null);
  };

  const showNext = () => {
    setActiveImage((prev) => (prev + 1) % galleryImages.length);
  };

  const showPrevious = () => {
    setActiveImage(
      (prev) => (prev - 1 + galleryImages.length) % galleryImages.length
    );
  };

  useEffect(() => {
    if (activeImage === null) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeImage();
      if (event.key === "ArrowRight") showNext();
      if (event.key === "ArrowLeft") showPrevious();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeImage]);

  return (
    <section className="office-gallery-section" id="office-gallery">
      <div className="office-gallery-container">

        {/* SECTION HEADER */}
        <motion.div
          className="office-gallery-header"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="office-gallery-brand">
            <span />
            <Scale size={27} strokeWidth={1.5} />
            <strong>NEEM LEGAL</strong>
            <span />
          </div>

          <span className="office-gallery-eyebrow">
            A LOOK INSIDE OUR PRACTICE
          </span>

          <h2>
            Our Office <span>Gallery</span>
          </h2>

          <div className="gallery-heading-divider">
            <span />
            <i />
            <span />
          </div>

          <p>
            A glimpse of our office, professional environment and
            workspace at Neem Legal.
          </p>
        </motion.div>

        {/* IMAGE GRID */}
        <motion.div
          className="office-gallery-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.07,
              },
            },
          }}
        >
          {galleryImages.map((image, index) => (
            <motion.button
              type="button"
              className="office-gallery-card"
              key={image.src}
              onClick={() => openImage(index)}
              variants={{
                hidden: { opacity: 0, y: 25 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5 },
                },
              }}
              whileHover={{ y: -5 }}
              aria-label={`View ${image.title}`}
            >
              <div className="office-gallery-image">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                />

                <div className="office-gallery-overlay">
                  <Images size={25} />
                  <span>View Image</span>
                </div>
              </div>

              <div className="office-gallery-caption">
                <span>{image.title}</span>
                <ArrowRight size={16} />
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* VIEW GALLERY BUTTON */}
        <motion.div
          className="office-gallery-action"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <button
            type="button"
            onClick={() => openImage(0)}
            className="office-gallery-button"
          >
            <Images size={19} />
            <span>View Full Gallery</span>
            <ArrowRight size={19} />
          </button>
        </motion.div>
      </div>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {activeImage !== null && (
          <motion.div
            className="office-gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeImage}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={closeImage}
              aria-label="Close gallery"
            >
              <X size={25} />
            </button>

            <button
              type="button"
              className="lightbox-navigation lightbox-prev"
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              aria-label="Previous image"
            >
              <ChevronLeft size={30} />
            </button>

            <motion.div
              className="lightbox-content"
              key={activeImage}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={galleryImages[activeImage].src}
                alt={galleryImages[activeImage].alt}
              />

              <div className="lightbox-caption">
                <span>{galleryImages[activeImage].title}</span>
                <small>
                  {activeImage + 1} / {galleryImages.length}
                </small>
              </div>
            </motion.div>

            <button
              type="button"
              className="lightbox-navigation lightbox-next"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
            >
              <ChevronRight size={30} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default OfficeGallery;
