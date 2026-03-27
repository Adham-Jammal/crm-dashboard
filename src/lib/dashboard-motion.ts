export const DASH_EASE = [0.25, 0.1, 0.25, 1] as const;

export const kpiStagger = {
  container: {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.075,
        delayChildren: 0.1,
      },
    },
  },
  item: {
    hidden: { opacity: 0, y: 8 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.42, ease: DASH_EASE },
    },
  },
};

export const sectionStagger = {
  container: {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.06,
      },
    },
  },
  item: {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.48, ease: DASH_EASE },
    },
  },
};

export const revenueInner = {
  container: {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.055,
        delayChildren: 0.02,
      },
    },
  },
  block: {
    hidden: { opacity: 0, y: 7 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: DASH_EASE },
    },
  },
  chart: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.48, ease: DASH_EASE },
    },
  },
};

export const pipelineInner = {
  rows: {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.045,
        delayChildren: 0.06,
      },
    },
  },
  row: {
    hidden: { opacity: 0, x: -6 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4, ease: DASH_EASE },
    },
  },
};
