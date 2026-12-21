/** `sizes`: the frame's width from desk up, and what the phone crop needs. */
export const sz = (desk: string, phone = "100vw") => `(min-width: 1200px) ${desk}, ${phone}`;

/** Spans of the 8-column grid: (100vw - 40px of page margin - 140px of
    gutters) / 8 a column, plus the gutters inside the span. */
export const W = {
  full: "calc(100vw - 40px)",
  five: "calc(62.5vw - 33px)",
  three: "calc(37.5vw - 28px)",
};
