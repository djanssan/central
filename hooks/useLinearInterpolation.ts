// Description: This hook is used to interpolate a value between a start and end value based on a progress value.
// This is useful for animating values between a start and end value.
const useLinearInterpolation = (
  startRange: number,
  endRange: number,
  progress: number,
  startValue: number,
  endValue: number
) => {
  let result = 0
  if (progress <= startRange) {
    result = startValue
  } else if (progress >= endRange) {
    result = endValue
  } else {
    const range = endRange - startRange
    const progressInTransition = (progress - startRange) / range
    result = startValue + progressInTransition * (endValue - startValue)
  }
  return result
}

export default useLinearInterpolation
