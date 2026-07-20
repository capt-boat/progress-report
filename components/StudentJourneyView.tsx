"use client";

import { useState } from "react";
import styles from "./JourneyMap.module.css";
import { PATHS, LEVEL_DEFS_BY_KEY, splitSkill, type LevelDef, type LevelKey } from "@/lib/curriculum";
import { PATHWAY_LABELS, UI, type Lang } from "@/lib/i18n";
import type { ProgressRecord } from "@/types/progress";

type NodeState = "done" | "current" | "next";

function levelState(path: LevelKey[], currentLevel: LevelKey, level: LevelKey): NodeState {
  const curIdx = path.indexOf(currentLevel);
  const i = path.indexOf(level);
  if (i < 0 || i < curIdx) return "done";
  if (i === curIdx) return "current";
  return "next";
}

const GROUP_TAG_CLASS: Record<LevelDef["group"], string> = {
  AQT: styles.gtagAqt!,
  BEG: styles.gtagBeg!,
  INT: styles.gtagInt!,
  ADV: styles.gtagAdv!,
  STP: styles.gtagStp!,
};

export default function StudentJourneyView({ record }: { record: ProgressRecord }) {
  const [lang, setLang] = useState<Lang>("en");
  const [openLevel, setOpenLevel] = useState<LevelKey | null>(null);

  const path = PATHS[record.pathwayKey];
  const pct = Math.min(100, Math.round((record.skillsCompleted / (record.totalSkills || 7)) * 100));

  const statusTagClass =
    record.statusKey === "ready" ? styles.tagAdvance : record.statusKey === "needs-attention" ? styles.tagAttention : styles.tagOntrack;
  const statusEmoji = record.statusKey === "ready" ? "✅" : record.statusKey === "needs-attention" ? "⚠️" : "🌊";

  function toggleLevel(level: LevelKey) {
    setOpenLevel((cur) => (cur === level ? null : level));
  }

  const openLevelDef = openLevel ? LEVEL_DEFS_BY_KEY[openLevel] : null;
  const openLevelState = openLevel ? levelState(path, record.currentLevel, openLevel) : null;
  const openLevelDoneCount = openLevelState === "done" ? 7 : openLevelState === "current" ? record.skillsCompleted : 0;

  return (
    <div className={styles.card}>
      <div className={styles.hdr}>
        <div className={styles.hdrEyebrow}>{UI.eyebrow![lang]}</div>
        <div className={styles.hdrName}>{record.studentName}</div>
        <div className={styles.hdrPathway}>{PATHWAY_LABELS[record.pathwayKey][lang]}</div>
      </div>

      <div className={styles.langToggle}>
        <button
          type="button"
          className={`${styles.langBtn} ${lang === "en" ? styles.active : ""}`}
          onClick={() => setLang("en")}
        >
          EN
        </button>
        <button
          type="button"
          className={`${styles.langBtn} ${lang === "th" ? styles.active : ""}`}
          onClick={() => setLang("th")}
        >
          ไทย
        </button>
      </div>

      <div className={styles.pathScroll}>
        <div className={styles.path}>
          {path.map((levelKey, i) => {
            const level = LEVEL_DEFS_BY_KEY[levelKey];
            const state = levelState(path, record.currentLevel, levelKey);
            const stateClass = state === "current" ? styles.sCurrent : state === "done" ? styles.sDone : styles.sNext;

            const connectorState = i > 0 ? levelState(path, record.currentLevel, path[i - 1]!) : null;
            const connClass =
              connectorState === "done" ? styles.cDone : connectorState === "current" ? styles.cCurr : styles.cNext;

            return (
              <div key={levelKey} style={{ display: "flex", alignItems: "center" }}>
                {i > 0 && (
                  <div className={`${styles.conn} ${connClass}`}>
                    <div className={styles.connLine} />
                    <div className={styles.connDot} />
                    <div className={styles.connLine} />
                  </div>
                )}
                <button
                  type="button"
                  className={`${styles.node} ${stateClass} ${openLevel === levelKey ? styles.selected : ""}`}
                  onClick={() => toggleLevel(levelKey)}
                >
                  <div className={`${styles.nodeGroupTag} ${GROUP_TAG_CLASS[level.group]}`}>{level.group}</div>
                  <div className={styles.nodeBubble}>
                    {/* Plain <img>, not next/image: next/image blocks local SVG
                        sources by default (the STP mascot is an SVG), and these
                        sprites are already small and pre-optimized. */}
                    <img src={level.image} alt={level.key} />
                    {state === "done" && <div className={styles.doneCheck}>✓</div>}
                  </div>
                  {state === "current" && <div className={styles.hereLabel}>{UI.hereLabel![lang]}</div>}
                  <div className={styles.nodeLabel}>{level.key}</div>
                  <div className={styles.nodeTapHint}>{UI.tapHint![lang]}</div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className={styles.legend}>
        <div className={styles.legItem}>
          <div className={`${styles.legDot} ${styles.ldDone}`}>✓</div> {UI.legendCompleted![lang]}
        </div>
        <div className={styles.legItem}>
          <div className={`${styles.legDot} ${styles.ldCurrent}`} /> {UI.legendCurrent![lang]}
        </div>
        <div className={styles.legItem}>
          <div className={`${styles.legDot} ${styles.ldNext}`} /> {UI.legendUpcoming![lang]}
        </div>
        <div className={styles.legItem} style={{ color: "rgba(255,255,255,0.25)" }}>
          {UI.legendTap![lang]}
        </div>
      </div>

      {openLevelDef && (
        <div className={`${styles.skillsPanel} ${styles.open}`}>
          <div className={styles.panelInner}>
            <div className={styles.panelHeader}>
              <div className={styles.panelTitleBlock}>
                <div className={styles.panelLevelName}>
                  {(lang === "en" ? openLevelDef.nameEn : openLevelDef.nameTh)} — {openLevelDef.key}
                </div>
                <div className={styles.panelGoal}>
                  {UI.finalGoal![lang]} {lang === "en" ? openLevelDef.goalEn : openLevelDef.goalTh}
                </div>
              </div>
              <div
                className={`${styles.panelProgress} ${
                  openLevelState === "done" ? styles.progDone : openLevelState === "current" ? styles.progCurrent : styles.progNext
                }`}
              >
                {openLevelDoneCount} / 7
              </div>
              <button type="button" className={styles.panelClose} onClick={() => setOpenLevel(null)}>
                ✕
              </button>
            </div>

            <div className={styles.miniBarWrap}>
              <div className={styles.miniBarTrack}>
                <div className={styles.miniBarFill} style={{ width: `${Math.round((openLevelDoneCount / 7) * 100)}%` }} />
              </div>
            </div>

            <div className={styles.skillList}>
              {openLevelDef.skills.map((skill, idx) => {
                const done = idx < openLevelDoneCount;
                const { name, standard } = splitSkill(skill, lang);
                return (
                  <div key={idx} className={`${styles.skillRow} ${done ? styles.skDone : styles.skNext}`}>
                    <div className={styles.skillNum}>{idx + 1}</div>
                    <div className={`${styles.skillIcon} ${done ? styles.siDone : styles.siNext}`}>{done ? "✓" : "○"}</div>
                    <div className={styles.skillText}>
                      <div className={styles.skillName}>{name}</div>
                      <div className={styles.skillDesc}>{standard}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <div className={styles.achieveGrid}>
        <div className={`${styles.achieveCard} ${styles.achievement}`}>
          <div className={styles.achieveLabel}>{UI.keyAchievement![lang]}</div>
          <div className={styles.achieveText}>{record.keyAchievement}</div>
        </div>
        <div className={`${styles.achieveCard} ${styles.focus}`}>
          <div className={styles.achieveLabel}>{UI.nextFocus![lang]}</div>
          <div className={styles.achieveText}>{record.nextFocus}</div>
        </div>
      </div>

      <div className={styles.sbar}>
        <div className={styles.lvlPill}>{record.currentLevel}</div>
        <div className={styles.sbarDetail}>
          <div className={styles.sbarLbl}>
            {record.skillsCompleted} {UI.skillsOf![lang]} · {pct}%
          </div>
          <div className={styles.barTrack}>
            <div className={styles.barFill} style={{ width: `${pct}%` }} />
          </div>
        </div>
        <div className={`${styles.statusTag} ${statusTagClass}`}>
          {statusEmoji} {lang === "en" ? record.statusLabelEn : record.statusLabelTh}
        </div>
      </div>

      <div className={styles.metaRow}>
        <span>
          {UI.coach![lang]}: {record.coach}
        </span>
        <span>
          {UI.lastAssessed![lang]}: {record.lastAssessment}
        </span>
      </div>

      <div className={styles.footer}>{UI.footer![lang]}</div>
    </div>
  );
}
