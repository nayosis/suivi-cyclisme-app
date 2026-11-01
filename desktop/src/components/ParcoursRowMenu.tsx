import { useEffect, useState, type CSSProperties, type MouseEvent } from "react";
import type { ParcoursFolder } from "../types";
import { useFixedMenu } from "../use-fixed-menu";

interface ParcoursRowMenuProps {
  siteUrl: string | null;
  folders: ParcoursFolder[];
  /** Dossier actuel du parcours (`null` = non classé). */
  folderId: number | null;
  onOpenSite: () => void;
  /** Partage par WhatsApp ou copie du message ; désactivés quand le parcours n'a pas de lien. */
  onShareWhatsapp: () => void;
  onCopyMessage: () => void;
  onMove: (folderId: number | null) => void;
}

/** Bouton « ⋯ » d'une ligne de la liste des parcours : lien du site et déplacement vers un dossier. */
export function ParcoursRowMenu({
  siteUrl,
  folders,
  folderId,
  onOpenSite,
  onShareWhatsapp,
  onCopyMessage,
  onMove,
}: ParcoursRowMenuProps) {
  const { open, pos, buttonRef, menuRef, toggle, close } = useFixedMenu(200);
  const [moveOpen, setMoveOpen] = useState(false);
  const [subStyle, setSubStyle] = useState<CSSProperties>({});

  useEffect(() => {
    if (!open) setMoveOpen(false);
  }, [open]);

  /** Place la liste des dossiers dans la fenêtre : défile si elle est trop longue, ne déborde pas en bas. */
  function toggleMove(e: MouseEvent<HTMLButtonElement>) {
    if (moveOpen) return setMoveOpen(false);
    const rect = e.currentTarget.getBoundingClientRect();
    const margin = 8;
    const maxHeight = window.innerHeight - 2 * margin;
    const wanted = Math.min(maxHeight, (folders.length + 1) * 36 + 12);
    const top = Math.max(margin, Math.min(rect.top - 6, window.innerHeight - margin - wanted));
    setSubStyle({ position: "fixed", top, right: window.innerWidth - rect.left + 4, maxHeight, overflowY: "auto" });
    setMoveOpen(true);
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className="btn btn-secondary btn-sm part-actions__button"
        aria-label="Autres actions"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={toggle}
      >
        ⋯
      </button>
      {open && (
        <div ref={menuRef} className="part-actions__menu" role="menu" style={pos}>
          <button
            type="button"
            role="menuitem"
            className="part-actions__item"
            disabled={!siteUrl}
            onClick={() => {
              close();
              onOpenSite();
            }}
          >
            <span>
              Voir le site ↗
              {!siteUrl && <small>Aucun lien renseigné</small>}
            </span>
          </button>
          <button
            type="button"
            role="menuitem"
            className="part-actions__item"
            disabled={!siteUrl}
            onClick={() => {
              close();
              onShareWhatsapp();
            }}
          >
            <span>
              Partager sur WhatsApp
              {!siteUrl && <small>Aucun lien renseigné</small>}
            </span>
          </button>
          <button
            type="button"
            role="menuitem"
            className="part-actions__item"
            disabled={!siteUrl}
            onClick={() => {
              close();
              onCopyMessage();
            }}
          >
            <span>
              Copier le message
              {!siteUrl && <small>Aucun lien renseigné</small>}
            </span>
          </button>
          <div className="part-actions__sep" />
          <div className="part-actions__fly">
            <button
              type="button"
              role="menuitem"
              aria-haspopup="menu"
              aria-expanded={moveOpen}
              className="part-actions__item part-actions__item--sub"
              onClick={toggleMove}
            >
              <span>Déplacer vers un dossier</span>
            </button>
            {moveOpen && (
              <div className="part-actions__menu part-actions__menu--sub" role="menu" style={subStyle}>
                {[{ id: null, name: "Non classé" }, ...folders].map((f) => (
                  <button
                    key={f.id ?? "none"}
                    type="button"
                    role="menuitemradio"
                    aria-checked={f.id === folderId}
                    className="part-actions__tag"
                    onClick={() => {
                      close();
                      if (f.id !== folderId) onMove(f.id);
                    }}
                  >
                    {f.name}
                    <span className={`part-actions__check ${f.id === folderId ? "on" : ""}`} />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
