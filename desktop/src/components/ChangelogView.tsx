import { Fragment, type ReactNode } from "react";
import { openUrl } from "@tauri-apps/plugin-opener";
import { CHANGELOG } from "../changelog";

const REPO_URL = "https://github.com/nayosis/suivi-cyclisme-app";
const RELEASES_URL = `${REPO_URL}/releases`;

/** Met en forme `**gras**` et `` `code` `` dans un texte du changelog. */
function renderInline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`") && part.endsWith("`")) return <code key={i}>{part.slice(1, -1)}</code>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

/** Lien externe : ouvert dans le navigateur par défaut (la fenêtre de l'app ne navigue pas). */
function ExternalLink({ url, children }: { url: string; children: ReactNode }) {
  return (
    <button type="button" className="link-button" title={url} onClick={() => void openUrl(url).catch(() => {})}>
      {children}
    </button>
  );
}

/** Dépôt GitHub puis historique des versions, de la plus récente à la plus ancienne. */
export function ChangelogView({ currentVersion }: { currentVersion: string | null }) {
  return (
    <>
      <div className="section-title">Projet sur GitHub</div>
      <div className="card options-card">
        <div className="options-row">
          <div>
            <div className="options-row__label">Dépôt du code source</div>
            <div className="options-row__hint">nayosis/suivi-cyclisme-app</div>
          </div>
          <ExternalLink url={REPO_URL}>Ouvrir le dépôt ↗</ExternalLink>
        </div>
        <div className="options-row">
          <div>
            <div className="options-row__label">Toutes les versions</div>
            <div className="options-row__hint">Notes de version et installateurs (.exe, .msi) à télécharger.</div>
          </div>
          <ExternalLink url={RELEASES_URL}>Voir les releases ↗</ExternalLink>
        </div>
      </div>

      <div className="section-title">Historique des versions</div>
      <div className="changelog">
        {CHANGELOG.map((entry) => (
          <section key={entry.version} className="card changelog-entry">
            <header className="changelog-entry__head">
              <h3>Version {entry.version}</h3>
              {entry.version === currentVersion && <span className="changelog-entry__current">Version installée</span>}
              <span className="changelog-entry__date">{formatDate(entry.date)}</span>
              <ExternalLink url={`${RELEASES_URL}/tag/v${entry.version}`}>GitHub ↗</ExternalLink>
            </header>
            {entry.note && <p className="changelog-entry__note">{renderInline(entry.note)}</p>}
            {entry.groups.map((group) => (
              <div key={group.title} className="changelog-group">
                <h4>{group.title}</h4>
                {group.intro && <p>{renderInline(group.intro)}</p>}
                <ul>
                  {group.items.map((item) => (
                    <li key={item.text}>
                      {renderInline(item.text)}
                      {item.sub && (
                        <ul>
                          {item.sub.map((s) => (
                            <li key={s}>{renderInline(s)}</li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        ))}
      </div>
    </>
  );
}
