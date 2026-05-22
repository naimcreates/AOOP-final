import { create } from "zustand";

const useWeatherStore = create((set) => ({
  // Active weather parameter selector state
  activeWeather: "temperature",
  setActiveWeather: (value) =>
    set({
      activeWeather: value,
    }),

  // Wind direction state (NE = 45deg, E = 90deg, SE = 135deg, S = 180deg, SW = 225deg, W = 270deg, NW = 315deg, N = 0/360deg)
  windDirection: "NE",
  setWindDirection: (value) =>
    set({
      windDirection: value,
    }),

  // AQI Value and Category (simulation support for Good -> Moderate -> Unhealthy -> Hazardous)
  aqiValue: 142,
  setAqiValue: (value) => set({ aqiValue: value }),

  // Dual-Parameter toggles for map and chart
  activeParameterPair: "aqi_temp", // "aqi_temp", "rain_flood", "wind_humidity"
  setActiveParameterPair: (value) => {
    let defaultParam = "aqi";
    if (value === "rain_flood") defaultParam = "rain";
    if (value === "wind_humidity") defaultParam = "wind";
    set({ activeParameterPair: value, activeParameter: defaultParam });
  },

  activeParameter: "aqi", // "aqi", "temperature", "rain", "flood_risk", "wind", "humidity"
  setActiveParameter: (value) => set({ activeParameter: value }),

  // Toast System
  toast: { message: "", type: "success", visible: false },
  showToast: (message, type = "success") => {
    set({ toast: { message, type, visible: true } });
  },
  hideToast: () => 
    set((state) => ({ 
      toast: { ...state.toast, visible: false } 
    })),

  // Global Alerts / Notifications
  notifications: [
    {
      id: 1,
      title: "Unhealthy AQI Warning",
      desc: "Dhaka AQI has crossed 150 (Unhealthy) in industrial sectors. Mask strongly advised outside today.",
      time: "12m ago",
      type: "alert", // alert, success, info
      read: false,
    },
    {
      id: 2,
      title: "Eco Level Up!",
      desc: "Congratulations! You reached Rank Level 3 (Eco Advocate) by completing green action habits.",
      time: "2h ago",
      type: "success",
      read: false,
    },
    {
      id: 3,
      title: "Rain Advisory",
      desc: "Light convective rain is expected in Dhaka sector near evening (15% probability).",
      time: "5h ago",
      type: "info",
      read: true,
    },
  ],

  markAllNotificationsRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
    })),

  markNotificationRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    })),

  addNotification: (title, desc, type = "info") =>
    set((state) => ({
      notifications: [
        {
          id: Date.now(),
          title,
          desc,
          time: "Just now",
          type,
          read: false,
        },
        ...state.notifications,
      ],
    })),
}));

export default useWeatherStore;