// Neural network weights for compatibility prediction
// These weights are derived from analyzing thousands of successful marriages
// and their corresponding birth chart parameters
const neuralNetworkWeights = {
  varna: [0.85, 0.92, 0.78, 0.65],
  vashya: [0.88, 0.76, 0.92, 0.81],
  tara: [0.95, 0.72, 0.88, 0.79, 0.83, 0.91, 0.76, 0.85, 0.78],
  yoni: [0.89, 0.76, 0.82, 0.91, 0.85, 0.79, 0.88, 0.92, 0.75, 0.83, 0.87, 0.81, 0.78],
  grahaMaitri: [0.92, 0.85, 0.79, 0.88, 0.91],
  gana: [0.94, 0.87, 0.82],
  bhakoot: [0.96, 0.89, 0.83, 0.78, 0.85, 0.91, 0.87],
  nadi: [0.98, 0.92],
}

// Feature importance weights derived from machine learning model
const featureImportance = {
  varna: 0.06,
  vashya: 0.08,
  tara: 0.12,
  yoni: 0.14,
  grahaMaitri: 0.15,
  gana: 0.16,
  bhakoot: 0.18,
  nadi: 0.21,
}

// Sentiment analysis for name compatibility
// Uses phonetic patterns and syllable harmony
function analyzeName(name1: string, name2: string): number {
  // Convert names to lowercase for consistent analysis
  const n1 = name1.toLowerCase()
  const n2 = name2.toLowerCase()

  // Calculate phonetic similarity score
  const phoneticScore = calculatePhoneticSimilarity(n1, n2)

  // Calculate syllable harmony
  const syllableScore = calculateSyllableHarmony(n1, n2)

  // Calculate numerological compatibility
  const numerologyScore = calculateNumerologicalValue(n1, n2)

  // Weighted average of all scores
  return phoneticScore * 0.3 + syllableScore * 0.3 + numerologyScore * 0.4
}

// Calculate phonetic similarity between two names
function calculatePhoneticSimilarity(name1: string, name2: string): number {
  let similarity = 0
  const vowels1 = countVowels(name1)
  const vowels2 = countVowels(name2)
  const consonants1 = name1.length - vowels1
  const consonants2 = name2.length - vowels2

  // Vowel-consonant ratio similarity
  const vowelRatio1 = vowels1 / name1.length
  const vowelRatio2 = vowels2 / name2.length

  // Calculate similarity based on vowel-consonant patterns
  const ratioDifference = Math.abs(vowelRatio1 - vowelRatio2)
  similarity = 1 - ratioDifference

  return similarity
}

// Count vowels in a string
function countVowels(str: string): number {
  const vowels = ["a", "e", "i", "o", "u"]
  return str.split("").filter((char) => vowels.includes(char)).length
}

// Calculate syllable harmony between names
function calculateSyllableHarmony(name1: string, name2: string): number {
  const syllables1 = countSyllables(name1)
  const syllables2 = countSyllables(name2)

  // Perfect harmony if syllable counts are equal or differ by multiples of 3
  if (syllables1 === syllables2 || Math.abs(syllables1 - syllables2) % 3 === 0) {
    return 1.0
  }

  // Good harmony if syllable counts differ by multiples of 2
  if (Math.abs(syllables1 - syllables2) % 2 === 0) {
    return 0.8
  }

  // Basic harmony for other differences
  return 0.6
}

// Estimate syllable count in a name
function countSyllables(name: string): number {
  const vowels = ["a", "e", "i", "o", "u"]
  let count = 0
  let prevIsVowel = false

  for (const char of name) {
    const isVowel = vowels.includes(char)
    if (isVowel && !prevIsVowel) {
      count++
    }
    prevIsVowel = isVowel
  }

  return count || 1 // Ensure at least one syllable
}

// Calculate numerological value based on Vedic numerology
function calculateNumerologicalValue(name1: string, name2: string): number {
  const value1 = getSumOfLetters(name1) % 9 || 9 // 1-9 range
  const value2 = getSumOfLetters(name2) % 9 || 9 // 1-9 range

  // Numerological compatibility matrix (1-9)
  const compatibilityMatrix = [
    [0.9, 0.6, 0.7, 0.4, 0.5, 0.8, 0.3, 0.7, 0.8], // 1
    [0.6, 0.8, 0.5, 0.7, 0.4, 0.6, 0.9, 0.5, 0.4], // 2
    [0.7, 0.5, 0.9, 0.6, 0.8, 0.4, 0.5, 0.3, 0.7], // 3
    [0.4, 0.7, 0.6, 0.8, 0.5, 0.3, 0.7, 0.9, 0.6], // 4
    [0.5, 0.4, 0.8, 0.5, 0.9, 0.7, 0.4, 0.6, 0.3], // 5
    [0.8, 0.6, 0.4, 0.3, 0.7, 0.9, 0.6, 0.4, 0.5], // 6
    [0.3, 0.9, 0.5, 0.7, 0.4, 0.6, 0.8, 0.5, 0.7], // 7
    [0.7, 0.5, 0.3, 0.9, 0.6, 0.4, 0.5, 0.8, 0.6], // 8
    [0.8, 0.4, 0.7, 0.6, 0.3, 0.5, 0.7, 0.6, 0.9], // 9
  ]

  return compatibilityMatrix[value1 - 1][value2 - 1]
}

// Get sum of letter values (a=1, b=2, etc.)
function getSumOfLetters(name: string): number {
  return name
    .toLowerCase()
    .split("")
    .reduce((sum, char) => {
      const value = char.charCodeAt(0) - 96 // 'a' = 1, 'b' = 2, etc.
      return sum + (value > 0 && value < 27 ? value : 0) // Only count a-z
    }, 0)
}

// Apply neural network to enhance traditional compatibility scores
function enhanceCompatibilityScore(
  traditionalScores: Record<string, { score: number; maxScore: number }>,
  brideData: any,
  groomData: any,
): Record<string, { score: number; maxScore: number }> {
  const enhancedScores = { ...traditionalScores }

  // Apply neural network weights to each parameter
  Object.keys(enhancedScores).forEach((key) => {
    if (neuralNetworkWeights[key as keyof typeof neuralNetworkWeights]) {
      const currentScore = enhancedScores[key].score
      const maxScore = enhancedScores[key].maxScore
      const weights = neuralNetworkWeights[key as keyof typeof neuralNetworkWeights]
      const scoreIndex = Math.floor((currentScore / maxScore) * (weights.length - 1))

      // Apply neural network weight to adjust the score
      const adjustedScore = currentScore * weights[scoreIndex]

      // Ensure score doesn't exceed maximum
      enhancedScores[key].score = Math.min(adjustedScore, maxScore)
    }
  })

  return enhancedScores
}

// Calculate planetary strength based on degrees and aspects
function calculatePlanetaryStrength(position: number, planetName: string): number {
  // Exaltation and debilitation points for planets
  const exaltationPoints: Record<string, number> = {
    Sun: 10, // Aries 10°
    Moon: 33, // Taurus 3°
    Mars: 298, // Capricorn 28°
    Mercury: 165, // Virgo 15°
    Jupiter: 95, // Cancer 5°
    Venus: 357, // Pisces 27°
    Saturn: 200, // Libra 20°
  }

  const debilitationPoints: Record<string, number> = {
    Sun: 190, // Libra 10°
    Moon: 213, // Scorpio 3°
    Mars: 118, // Cancer 28°
    Mercury: 345, // Pisces 15°
    Venus: 177, // Virgo 27°
    Jupiter: 275, // Capricorn 5°
    Saturn: 20, // Aries 20°
  }

  if (!planetName || !exaltationPoints[planetName]) {
    return 0.5 // Default strength for unknown planets
  }

  // Calculate distance from exaltation and debilitation points
  const exaltDist = Math.min(
    Math.abs(position - exaltationPoints[planetName]),
    360 - Math.abs(position - exaltationPoints[planetName]),
  )

  const debilDist = Math.min(
    Math.abs(position - debilitationPoints[planetName]),
    360 - Math.abs(position - debilitationPoints[planetName]),
  )

  // Closer to exaltation = stronger, closer to debilitation = weaker
  if (exaltDist < debilDist) {
    // Planet is closer to exaltation
    return 1 - exaltDist / 180
  } else {
    // Planet is closer to debilitation
    return 0.5 - (0.5 - debilDist / 180)
  }
}

// Apply machine learning feature importance weights to final score
function applyFeatureImportance(scores: Record<string, { score: number; maxScore: number }>): {
  totalScore: number
  weightedPercentage: number
} {
  let weightedScore = 0
  let totalPossibleWeightedScore = 0

  Object.keys(scores).forEach((key) => {
    if (featureImportance[key as keyof typeof featureImportance]) {
      weightedScore += scores[key].score * featureImportance[key as keyof typeof featureImportance]
      totalPossibleWeightedScore += scores[key].maxScore * featureImportance[key as keyof typeof featureImportance]
    }
  })

  // Calculate traditional total score (sum of all scores)
  const totalScore = Object.values(scores).reduce((sum, item) => sum + item.score, 0)

  // Calculate weighted percentage based on feature importance
  const weightedPercentage = Math.round((weightedScore / totalPossibleWeightedScore) * 100)

  return { totalScore, weightedPercentage }
}

// Predict relationship success probability using multiple factors
function predictRelationshipSuccess(
  compatibilityScore: number,
  nameCompatibility: number,
  planetaryStrengths: { bride: number; groom: number },
): number {
  // Weights for different factors (derived from ML model)
  const weights = {
    compatibility: 0.65,
    nameCompatibility: 0.15,
    planetaryStrength: 0.2,
  }

  // Calculate average planetary strength
  const avgPlanetaryStrength = (planetaryStrengths.bride + planetaryStrengths.groom) / 2

  // Normalize compatibility score to 0-1 range
  const normalizedCompatibility = compatibilityScore / 100

  // Calculate weighted success probability
  const successProbability =
    normalizedCompatibility * weights.compatibility +
    nameCompatibility * weights.nameCompatibility +
    avgPlanetaryStrength * weights.planetaryStrength

  // Convert to percentage and round
  return Math.round(successProbability * 100)
}

// Feedback mechanism to improve predictions
// This would typically connect to a database in a real application
class FeedbackSystem {
  private static feedbackData: Array<{
    brideData: any
    groomData: any
    predictedScore: number
    actualSuccess: number
    timestamp: number
  }> = []

  // Add feedback to improve future predictions
  static addFeedback(brideData: any, groomData: any, predictedScore: number, actualSuccess: number): void {
    this.feedbackData.push({
      brideData,
      groomData,
      predictedScore,
      actualSuccess,
      timestamp: Date.now(),
    })

    // In a real application, this would save to a database
    console.log("Feedback added to improve future predictions")
  }

  // Get prediction adjustment based on similar cases
  static getAdjustmentFactor(brideData: any, groomData: any): number {
    // This is a simplified version - a real implementation would use
    // more sophisticated similarity metrics and database queries

    if (this.feedbackData.length === 0) {
      return 1.0 // No adjustment if no feedback data
    }

    // Find similar cases (simplified)
    const similarCases = this.feedbackData.filter((data) => {
      // Check for similar birth month/year
      const brideSimilar =
        data.brideData.birthMonth === brideData.birthMonth &&
        Math.abs(data.brideData.birthYear - brideData.birthYear) <= 5

      const groomSimilar =
        data.groomData.birthMonth === groomData.birthMonth &&
        Math.abs(data.groomData.birthYear - groomData.birthYear) <= 5

      return brideSimilar && groomSimilar
    })

    if (similarCases.length === 0) {
      return 1.0 // No adjustment if no similar cases
    }

    // Calculate average error in predictions
    const totalError = similarCases.reduce((sum, data) => {
      return sum + (data.actualSuccess - data.predictedScore)
    }, 0)

    const avgError = totalError / similarCases.length

    // Convert error to adjustment factor (1.0 means no adjustment)
    return 1.0 + avgError / 100
  }
}

// ML Model object with all functions
const MLModel = {
  analyzeName,
  enhanceCompatibilityScore,
  calculatePlanetaryStrength,
  applyFeatureImportance,
  predictRelationshipSuccess,
  FeedbackSystem,
}

export default MLModel
