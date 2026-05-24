/**
 * Utility functions for Pune Dentaland application
 */

export interface LiveClinicStatus {
  isOpen: boolean;
  message: string;
  badgeColor: string;
}

/**
 * Calculates current India Standard Time (IST - UTC+5:30) and returns
 * the open/closed status based on official clinic times:
 * Daily 10:00 AM - 2:00 PM (10:00 to 14:00)
 * and 5:00 PM - 9:00 PM (17:00 to 21:00)
 */
export function getLiveClinicStatus(): LiveClinicStatus {
  const now = new Date();
  
  // Calculate IST from current system clock
  // system timezone offset is in minutes
  const utcTime = now.getTime() + (now.getTimezoneOffset() * 60000);
  const istOffset = 5.5 * 3600000; // 5.5 hours in ms
  const istDate = new Date(utcTime + istOffset);
  
  const day = istDate.getDay(); // 0 is Sunday, 1 is Monday ...
  const hours = istDate.getHours();
  const minutes = istDate.getMinutes();
  const timeDecimal = hours + (minutes / 60);

  // Clinic timing parameters (24h format)
  const morningStart = 10.0;
  const morningEnd = 14.0;
  const eveningStart = 17.0;
  const eveningEnd = 21.0;

  // Let's check Sunday separately
  if (day === 0) {
    // Sunday might be closed or half day (10 AM to 1 PM)
    const sundayEnd = 13.0;
    if (timeDecimal >= morningStart && timeDecimal < sundayEnd) {
      return {
        isOpen: true,
        message: "Open Now (Sunday Half-Day) · Closes at 1:00 PM",
        badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200"
      };
    }
    return {
      isOpen: false,
      message: "Closed Now (Sunday Hours) · Opens Monday 10:00 AM",
      badgeColor: "bg-amber-50 text-amber-700 border-amber-200"
    };
  }

  // Monday to Saturday
  const isMorningSlot = timeDecimal >= morningStart && timeDecimal < morningEnd;
  const isEveningSlot = timeDecimal >= eveningStart && timeDecimal < eveningEnd;

  if (isMorningSlot) {
    return {
      isOpen: true,
      message: `Open Now · Morning Slot Closes at 2:00 PM`,
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200"
    };
  }

  if (isEveningSlot) {
    return {
      isOpen: true,
      message: `Open Now · Evening Slot Closes at 9:00 PM`,
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200"
    };
  }

  // Clinic is closed. Determine next opening time
  let nextOpeningMessage = "";
  if (timeDecimal < morningStart) {
    nextOpeningMessage = "Closed · Opens Today at 10:00 AM";
  } else if (timeDecimal >= morningEnd && timeDecimal < eveningStart) {
    nextOpeningMessage = "Closed Now · Evening Slot Opens at 5:00 PM";
  } else {
    // past 9 PM
    nextOpeningMessage = "Closed For Today · Opens Tomorrow at 10:00 AM";
  }

  return {
    isOpen: false,
    message: nextOpeningMessage,
    badgeColor: "bg-amber-50 text-amber-700 border-amber-200"
  };
}

/**
 * Formats standard integers to Rupee Currency style (e.g., ₹18,000)
 */
export function formatRupee(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(value);
}
