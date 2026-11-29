interface NetworkInfoLike {
  saveData?: boolean;
  effectiveType?: string;
}

function getNetworkConnection(): NetworkInfoLike | undefined {
  if (typeof navigator === "undefined") {
    return undefined;
  }
  return (navigator as Navigator & { connection?: NetworkInfoLike }).connection;
}

/**
 * Determines whether the user connection is heavily constrained (slow-2g, 2g, or saveData).
 */
export function isConnectionConstrained(): boolean {
  const conn = getNetworkConnection();
  if (!conn) {
    return false;
  }
  return Boolean(
    conn.saveData ||
    conn.effectiveType === "slow-2g" ||
    conn.effectiveType === "2g",
  );
}
