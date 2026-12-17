import { Picture } from "@/components/ui/Picture";
import { site } from "@/config/site";
import { EntryLightning } from "./EntryLightning";
import { TallyForm } from "./TallyForm";
import styles from "./Entry.module.css";

export function Entry() {
  const { live, tallyId, deadline } = site.form;

  return (
    <section className={styles.section}>
      <div className={styles.view} data-entry="view">
        <Picture
          name="/assets/eyes"
          widths={[900, 1700]}
          sizes="(max-width:680px) 130vw, min(1240px,100vw)"
          width={1700}
          height={1044}
          loading="lazy"
          data-entry="mask"
          alt="Doctor Doom, hooded and masked, staring straight out"
        />
        <h2>Only five get in</h2>
      </div>

      <EntryLightning />

      <div className={styles.entry} id="enter">
        <div className={styles.rules} data-entry="rules">
          <h3>Enter for a ticket</h3>
          {deadline && <p>{deadline}</p>}
          <p>
            <strong>Open your Drive link.</strong> Set sharing to “Anyone with the link can view”, or we can&apos;t judge your work.
          </p>
          <p>
            <strong>Keep your post up.</strong> It needs to be public and tag ImagineArt while we judge.
          </p>
          <p>
            <strong>Win, and everyone sees it.</strong> We&apos;ll share the five winning entries publicly and email winners at their
            ImagineArt address.
          </p>
        </div>

        <div className={styles.form} id="entry-form">
          {live ? (
            <TallyForm formId={tallyId} />
          ) : (
            <div className={styles.soon}>
              <b>Entries open soon</b>
              <span>Get your best work ready.</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
