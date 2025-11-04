/** 
 * Merges discontinuous time ranges within a given threshold. 
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap) 
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged 
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges 
 */ 

const mergeTimeRanges = (ranges, threshold) => {
  if (!ranges || ranges.length === 0) {
    return [];
  }

  // Sort ranges by start time
  ranges.sort((a, b) => a[0] - b[0]);

  const mergedRanges = [ranges[0]];

  for (let i = 1; i < ranges.length; i++) {
    const currentRange = ranges[i];
    const lastMergedRange = mergedRanges[mergedRanges.length - 1];

    // Check if the current range can be merged with the last one
    if (currentRange[0] <= lastMergedRange[1] + threshold) {
      // Merge the ranges by updating the end time of the last merged range
      lastMergedRange[1] = Math.max(lastMergedRange[1], currentRange[1]);
    } else {
      // Add the current range as a new merged range
      mergedRanges.push(currentRange);
    }
  }

  return mergedRanges;
};

module.exports = {
  mergeTimeRanges,
};