import styles from "./ArcMascot.module.css";

export default function ArcMascot() {
  return (
    <span role="img" aria-label="Arc mascot" className={styles.mascot}>
      <span className={styles.halo} />
      <span className={styles.shadow} />
      <span className={styles.sparkles}><i /><i /></span>
      <span className={styles.character}>
        <i className={styles.tuft} />
        <i className={styles.leftPaw} /><i className={styles.rightPaw} />
        <i className={styles.leftFoot} /><i className={styles.rightFoot} />
        <span className={styles.body} />
        <span className={styles.sash}><i className={styles.charm} /></span>
        <span className={styles.face}>
          <i className={styles.leftEye} /><i className={styles.rightEye} />
          <i className={styles.leftCheek} /><i className={styles.rightCheek} />
          <i className={styles.mouth}><i /></i>
        </span>
      </span>
    </span>
  );
}
