import React, { useEffect } from "react";

export default function Lightbox({
  images,
  selectedIndex,
  onClose,
  onPrevious,
  onNext,
}) {
  const selectedImage = images[selectedIndex];

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "ArrowLeft") {
        onPrevious();
      }

      if (event.key === "ArrowRight") {
        onNext();
      }
    }

    document.body.classList.add("lightbox-open");
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.classList.remove("lightbox-open");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, onPrevious, onNext]);

  if (!selectedImage) {
    return null;
  }

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Visualização ampliada da imagem"
      onClick={onClose}
    >
      <button
        className="lightbox-close"
        type="button"
        aria-label="Fechar imagem"
        onClick={onClose}
      >
        ×
      </button>

      {images.length > 1 && (
        <button
          className="lightbox-navigation lightbox-previous"
          type="button"
          aria-label="Imagem anterior"
          onClick={(event) => {
            event.stopPropagation();
            onPrevious();
          }}
        >
          ←
        </button>
      )}

      <figure
        className="lightbox-content"
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={selectedImage.url}
          alt={selectedImage.alt || ""}
        />

        {(selectedImage.caption || selectedImage.credit) && (
          <figcaption>
            {selectedImage.caption && (
              <span>{selectedImage.caption}</span>
            )}

            {selectedImage.credit && (
              <small>{selectedImage.credit}</small>
            )}
          </figcaption>
        )}
      </figure>

      {images.length > 1 && (
        <button
          className="lightbox-navigation lightbox-next"
          type="button"
          aria-label="Próxima imagem"
          onClick={(event) => {
            event.stopPropagation();
            onNext();
          }}
        >
          →
        </button>
      )}

      <div className="lightbox-counter">
        {selectedIndex + 1} / {images.length}
      </div>
    </div>
  );
}
