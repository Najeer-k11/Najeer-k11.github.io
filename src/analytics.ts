import ReactGA from "react-ga4";

export const initGA = (): void => {
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (measurementId) {
    ReactGA.initialize(measurementId);
  } else {
    console.warn("GA4: VITE_GA_MEASUREMENT_ID is not set.");
  }
};

export const trackPageView = (path: string): void => {
  ReactGA.send({ hitType: "pageview", page: path });
};

export const trackEvent = (
  category: string,
  action: string,
  label: string = ""
): void => {
  ReactGA.event({ category, action, label });
};
